import mongoose from "mongoose";

const commentSchema = new mongoose.Schema(
  {
    author: { type: String, required: true, trim: true, maxlength: 100 },
    role: {
      type: String,
      enum: ["client", "engineer", "system"],
      default: "client",
    },
    text: { type: String, required: true, trim: true, maxlength: 2000 },
  },
  { timestamps: true }
);

const ticketSchema = new mongoose.Schema(
  {
    ticketId: { type: String, required: true, unique: true, index: true },
    name: { type: String, required: true, trim: true, maxlength: 120 },
    email: { type: String, required: true, trim: true, lowercase: true, index: true },
    company: { type: String, trim: true, maxlength: 140, default: "" },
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
    severity: {
      type: String,
      enum: [
        "P4 - Low",
        "P3 - Normal",
        "P2 - High",
        "P1 - Critical Outage",
      ],
      default: "P3 - Normal",
    },
    plan: { type: String, trim: true, maxlength: 180, default: "Standard Triage" },
    details: { type: String, required: true, trim: true, maxlength: 5000 },
    status: {
      type: String,
      enum: ["Open", "In Progress", "Resolved"],
      default: "Open",
      index: true,
    },
    attachment: {
      originalName: { type: String, default: "" },
      storedName: { type: String, default: "" },
      sizeBytes: { type: Number, default: 0 },
      mimeType: { type: String, default: "" },
    },
    isDemo: { type: Boolean, default: false },
    comments: [commentSchema],
  },
  { timestamps: true }
);

export default mongoose.model("Ticket", ticketSchema);
