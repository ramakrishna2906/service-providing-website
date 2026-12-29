import { Router } from "express";
import path from "path";
import fs from "fs";
import crypto from "crypto";
import multer from "multer";
import { fileURLToPath } from "url";
import Ticket from "../models/Ticket.js";
import { getDBStatus } from "../config/db.js";
import { optionalAuth, requireAdmin } from "../middleware/auth.js";
import { sendNewTicketEmail, sendTicketCommentEmail } from "../services/mailer.js";
import {
  memAddComment,
  memCreateTicket,
  memDeleteTicket,
  memFindOne,
  memFindTickets,
  memUpdateStatus,
} from "../services/ticketStore.js";

const router = Router();
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const uploadDir = path.resolve(__dirname, "../uploads");

if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const ALLOWED_EXTS = new Set([".log", ".txt", ".json", ".png", ".jpg", ".jpeg", ".pdf"]);

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, uploadDir),
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    const safeBase = crypto.randomBytes(12).toString("hex");
    cb(null, `${Date.now()}-${safeBase}${ALLOWED_EXTS.has(ext) ? ext : ".bin"}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    if (!ALLOWED_EXTS.has(ext)) {
      const err = new Error("Unsupported file type. Allowed: .log, .txt, .json, .png, .jpg, .pdf");
      err.statusCode = 400;
      return cb(err);
    }
    cb(null, true);
  },
});

function generateTicketId() {
  const num = crypto.randomInt(1000, 9999);
  return `ARF-2026-${num}`;
}

// POST /api/tickets — saves ticket (MongoDB or dev fallback) & emails Gmail notification
router.post("/", upload.single("attachment"), async (req, res, next) => {
  try {
    const { name, email, company, category, severity, plan, details } = req.body;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name || !String(name).trim()) {
      return res.status(400).json({ error: "Full name is required." });
    }
    if (!email || !emailRegex.test(String(email).trim())) {
      return res.status(400).json({ error: "A valid work email is required." });
    }
    if (!category || !String(category).trim()) {
      return res.status(400).json({ error: "Problem category is required." });
    }
    if (!details || !String(details).trim()) {
      return res.status(400).json({ error: "Please describe your software problem." });
    }

    const attachment = req.file
      ? {
          originalName: req.file.originalname,
          storedName: req.file.filename,
          sizeBytes: req.file.size,
          mimeType: req.file.mimetype,
        }
      : { originalName: "", storedName: "", sizeBytes: 0, mimeType: "" };

    const useMongo = getDBStatus() === "connected";
    let ticketId = generateTicketId();

    if (useMongo) {
      for (let i = 0; i < 5; i += 1) {
        // eslint-disable-next-line no-await-in-loop
        const exists = await Ticket.exists({ ticketId });
        if (!exists) break;
        ticketId = generateTicketId();
      }
    }

    const ticketPayload = {
      ticketId,
      name: String(name).trim(),
      email: String(email).trim().toLowerCase(),
      company: String(company || "").trim(),
      category: String(category).trim(),
      severity: String(severity || "P3 - Normal"),
      plan: String(plan || "").trim() || "Standard Triage",
      details: String(details).trim(),
      attachment,
      status: "Open",
      comments: [
        {
          author: "Arohaforever Triage",
          role: "system",
          text: `Ticket received and routed to our ${category} squad. Initial response follows your ${severity || "P3 - Normal"} SLA.`,
        },
      ],
    };

    const ticket = useMongo
      ? (await Ticket.create(ticketPayload)).toObject()
      : memCreateTicket(ticketPayload);

    // Send Gmail alert with the full ticket & exact typed message
    const emailNotification = await sendNewTicketEmail(ticket);

    res.status(201).json({
      ticket,
      storage: useMongo ? "mongodb" : "memory",
      emailNotification,
    });
  } catch (err) {
    next(err);
  }
});

// GET /api/tickets — admin sees all; clients query by ?ids=ARF-1,ARF-2 or ?email=
router.get("/", optionalAuth, async (req, res, next) => {
  try {
    const { status, ids, email } = req.query;
    const idList = ids
      ? String(ids)
          .split(",")
          .map((id) => id.trim().toUpperCase())
          .filter(Boolean)
      : [];
    const cleanEmail = email ? String(email).trim().toLowerCase() : "";

    if (getDBStatus() !== "connected") {
      const tickets = memFindTickets({
        status,
        ids: idList,
        email: cleanEmail,
        isAdmin: Boolean(req.user),
      });
      return res.json({
        tickets,
        count: tickets.length,
        scope: req.user ? "all" : "client",
        storage: "memory",
      });
    }

    const filter = {};
    if (status && status !== "All") filter.status = String(status);

    if (!req.user) {
      if (cleanEmail && idList.length) {
        filter.$or = [{ email: cleanEmail }, { ticketId: { $in: idList } }];
      } else if (cleanEmail) {
        filter.email = cleanEmail;
      } else if (idList.length) {
        filter.$or = [{ ticketId: { $in: idList } }, { isDemo: true }];
      } else {
        filter.isDemo = true;
      }
    }

    const tickets = await Ticket.find(filter)
      .sort({ createdAt: -1 })
      .limit(100)
      .lean();

    res.json({
      tickets,
      count: tickets.length,
      scope: req.user ? "all" : "client",
      storage: "mongodb",
    });
  } catch (err) {
    next(err);
  }
});

// GET /api/tickets/:ticketId
router.get("/:ticketId", async (req, res, next) => {
  try {
    const ticket =
      getDBStatus() === "connected"
        ? await Ticket.findOne({ ticketId: req.params.ticketId.toUpperCase() }).lean()
        : memFindOne(req.params.ticketId);

    if (!ticket) {
      return res.status(404).json({ error: "Ticket not found." });
    }
    res.json({ ticket });
  } catch (err) {
    next(err);
  }
});

// POST /api/tickets/:ticketId/comments — notifies Gmail on client follow-ups
router.post("/:ticketId/comments", optionalAuth, async (req, res, next) => {
  try {
    const text = String(req.body.text || "").trim();
    if (!text) {
      return res.status(400).json({ error: "Comment text is required." });
    }

    const commentDoc = {
      author: req.user ? `${req.user.name} (Engineer)` : String(req.body.author || "Client").trim(),
      role: req.user ? "engineer" : "client",
      text,
    };

    let ticket;
    if (getDBStatus() === "connected") {
      ticket = await Ticket.findOne({ ticketId: req.params.ticketId.toUpperCase() });
      if (!ticket) return res.status(404).json({ error: "Ticket not found." });
      ticket.comments.push(commentDoc);
      await ticket.save();
      ticket = ticket.toObject();
    } else {
      const updated = memAddComment(req.params.ticketId, commentDoc);
      if (!updated) return res.status(404).json({ error: "Ticket not found." });
      ticket = updated.ticket;
    }

    let emailNotification = { sent: false, reason: "engineer_note" };
    if (!req.user) {
      emailNotification = await sendTicketCommentEmail(ticket, commentDoc);
    }

    res.status(201).json({ ticket, emailNotification });
  } catch (err) {
    next(err);
  }
});

// PATCH /api/tickets/:ticketId/status — Admin / Engineer JWT protected
router.patch("/:ticketId/status", requireAdmin, async (req, res, next) => {
  try {
    const { status } = req.body;
    if (!["Open", "In Progress", "Resolved"].includes(status)) {
      return res.status(400).json({ error: "Status must be Open, In Progress, or Resolved." });
    }

    const author = `${req.user.name} (Engineer)`;
    const ticket =
      getDBStatus() === "connected"
        ? await Ticket.findOneAndUpdate(
            { ticketId: req.params.ticketId.toUpperCase() },
            {
              $set: { status },
              $push: {
                comments: {
                  author,
                  role: "system",
                  text: `Ticket status updated to ${status}.`,
                },
              },
            },
            { new: true }
          )
        : memUpdateStatus(req.params.ticketId, status, author);

    if (!ticket) {
      return res.status(404).json({ error: "Ticket not found." });
    }
    res.json({ ticket });
  } catch (err) {
    next(err);
  }
});

// DELETE /api/tickets/:ticketId — Admin / Engineer JWT protected
router.delete("/:ticketId", requireAdmin, async (req, res, next) => {
  try {
    const ticket =
      getDBStatus() === "connected"
        ? await Ticket.findOneAndDelete({ ticketId: req.params.ticketId.toUpperCase() })
        : memDeleteTicket(req.params.ticketId);

    if (!ticket) {
      return res.status(404).json({ error: "Ticket not found." });
    }

    if (ticket.attachment?.storedName) {
      const target = path.join(uploadDir, path.basename(ticket.attachment.storedName));
      fs.unlink(target, () => {});
    }

    res.json({ deleted: true, ticketId: ticket.ticketId });
  } catch (err) {
    next(err);
  }
});

export default router;
