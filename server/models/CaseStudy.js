import mongoose from "mongoose";

const caseStudySchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, trim: true },
    category: { type: String, required: true },
    metric: { type: String, required: true },
    title: { type: String, required: true, trim: true },
    summary: { type: String, required: true },
    tags: [{ type: String }],
    symptom: { type: String, required: true },
    rootCause: { type: String, required: true },
    fix: { type: String, required: true },
    outcome: { type: String, required: true },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.model("CaseStudy", caseStudySchema);
