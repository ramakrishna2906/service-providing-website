import { Router } from "express";
import Service from "../models/Service.js";

const router = Router();

// GET /api/services?category=Performance&q=redis
router.get("/", async (req, res, next) => {
  try {
    const { category, q } = req.query;
    const filter = {};

    if (category && category !== "All") {
      filter.category = String(category);
    }

    if (q && String(q).trim()) {
      const escaped = String(q)
        .trim()
        .replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const rx = new RegExp(escaped, "i");
      filter.$or = [
        { title: rx },
        { summary: rx },
        { category: rx },
        { bullets: rx },
      ];
    }

    const services = await Service.find(filter).sort({ order: 1, createdAt: 1 }).lean();
    res.json({ services, count: services.length });
  } catch (err) {
    next(err);
  }
});

// GET /api/services/:slug
router.get("/:slug", async (req, res, next) => {
  try {
    const service = await Service.findOne({ slug: req.params.slug }).lean();
    if (!service) {
      return res.status(404).json({ error: "Service not found." });
    }
    res.json({ service });
  } catch (err) {
    next(err);
  }
});

export default router;
