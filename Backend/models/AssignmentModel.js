// models/Assignment.js
import mongoose from "mongoose";

const assignmentSchema = new mongoose.Schema({
  title: { type: String, required: true },
  studentName: { type: String, required: true },
  studentId: { type: String, required: true },

  encryptedText: { type: String, required: true },

  aiResult: { type: Object, required: true }, // summary from AI detection

  // ✅ New fields for plagiarism detection
  plagiarism: {
    maxCosine: { type: Number, default: 0 },    // highest cosine similarity found
    maxJaccard: { type: Number, default: 0 },   // highest jaccard similarity found
    verdict: { type: String, default: "Original" }, // "Original", "Partially Plagiarized", "Highly Plagiarized"
    details: [
      {
        comparedWith: { type: mongoose.Schema.Types.ObjectId, ref: "Assignment" },
        cosine: Number,
        jaccard: Number,
      }
    ]
  }

}, { timestamps: true });

export default mongoose.model("Assignment", assignmentSchema);
