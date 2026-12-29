import { Router } from "express";
import CaseStudy from "../models/CaseStudy.js";

const router = Router();

// GET /api/cases
router.get("/", async (_req, res, next) => {
  try {
    const cases = await CaseStudy.find().sort({ order: 1, createdAt: 1 }).lean();
    res.json({ cases, count: cases.length });
  } catch (err) {
    next(err);
  }
});

// GET /api/cases/:slug
router.get("/:slug", async (req, res, next) => {
  try {
    const caseStudy = await CaseStudy.findOne({ slug: req.params.slug }).lean();
    if (!caseStudy) {
      return res.status(404).json({ error: "Case study not found." });
    }
    res.json({ caseStudy });
  } catch (err) {
    next(err);
  }
});

export default router;
