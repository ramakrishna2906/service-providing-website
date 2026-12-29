import { Router } from "express";
import Subscriber from "../models/Subscriber.js";

const router = Router();
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// POST /api/newsletter
router.post("/", async (req, res, next) => {
  try {
    const email = String(req.body.email || "").trim().toLowerCase();
    if (!emailRegex.test(email)) {
      return res.status(400).json({ error: "Please provide a valid email address." });
    }

    const existing = await Subscriber.findOne({ email });
    if (existing) {
      return res.status(200).json({
        subscribed: true,
        alreadySubscribed: true,
        message: `${email} is already subscribed to Engineering Notes.`,
      });
    }

    await Subscriber.create({ email, source: req.body.source || "footer" });
    res.status(201).json({
      subscribed: true,
      alreadySubscribed: false,
      message: `Subscribed ${email} — welcome aboard!`,
    });
  } catch (err) {
    next(err);
  }
});

export default router;
