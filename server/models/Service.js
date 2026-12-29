import mongoose from "mongoose";

const serviceSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, trim: true },
    category: {
      type: String,
      required: true,
      enum: [
        "Bugs & Crashes",
        "AI & LLM Issues",
        "Performance",
        "Cloud & DevOps",
        "Security",
        "Legacy Rescue",
        "API & Data",
      ],
    },
    sla: { type: String, required: true },
    title: { type: String, required: true, trim: true },
    summary: { type: String, required: true },
    price: { type: String, required: true },
    unit: { type: String, required: true },
    bullets: [{ type: String, required: true }],
    timeline: { type: String, required: true },
    deliverables: [{ type: String, required: true }],
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

serviceSchema.index({ title: "text", summary: "text", category: "text" });

export default mongoose.model("Service", serviceSchema);
