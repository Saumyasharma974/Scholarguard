import express from "express";
import { upload, handleUploadError } from "../middleware/uploadMiddleware.js";
import { checkTextForAI } from "../services/copyleaksService.js";
import { pdfToText } from "../services/convertServies.js";
import { encrypt, decrypt } from "../utils/encryption.js";
import { cosineSimilarity, jaccardSimilarity } from "../helper/similarity.js";
import AssignmentModel from "../models/AssignmentModel.js";
import { generateAndSaveReport } from "../utils/reportGenerator.js";

const router = express.Router();

// ----------------- Verdict Helper -----------------
function plagiarismVerdict(cosine, jaccard) {
  if (cosine > 0.75 || jaccard > 0.6) return "Highly Plagiarized";
  if (cosine > 0.5 || jaccard > 0.4) return "Partially Plagiarized";
  return "Original";
}

// ----------------- Common Logic -----------------
async function processAssignment({ title, studentName, studentId, text }) {
  // 1️⃣ Encrypt text
  const { encryptedData, iv } = encrypt(text);

  // 2️⃣ AI Detection
  const result = await checkTextForAI(text);

  // 3️⃣ Plagiarism Check
  const allAssignments = await AssignmentModel.find({});
  const plagiarismResults = [];

  for (const assignment of allAssignments) {
    try {
      const { encryptedData: prevEnc, iv: prevIv } = JSON.parse(assignment.encryptedText);
      const prevText = decrypt(prevEnc, prevIv);

      const cosine = cosineSimilarity(text, prevText);
      const jaccard = jaccardSimilarity(text, prevText);

      plagiarismResults.push({
        comparedWith: assignment._id,
        cosine,
        jaccard
      });
    } catch (err) {
      console.error("Plagiarism check failed for assignment:", assignment._id, err);
    }
  }

  const maxCosine = plagiarismResults.length
    ? Math.max(...plagiarismResults.map(r => r.cosine))
    : 0;
  const maxJaccard = plagiarismResults.length
    ? Math.max(...plagiarismResults.map(r => r.jaccard))
    : 0;

  const verdict = plagiarismVerdict(maxCosine, maxJaccard);

  // 4️⃣ Save Assignment
  const assignment = await AssignmentModel.create({
    title,
    studentName,
    studentId,
    encryptedText: JSON.stringify({ encryptedData, iv }),
    aiResult: result.summary,
    plagiarism: {
      maxCosine,
      maxJaccard,
      verdict,
      details: plagiarismResults
    }
  });

  // 5️⃣ Generate & Save Report
  const reportDoc = await generateAndSaveReport({
    assignmentId: assignment._id,
    studentName,
    aiSummary: result.summary,
    maxCosine,
    maxJaccard,
    verdict
  });

  return { assignment, result, maxCosine, maxJaccard, verdict, reportDoc };
}

// ----------------- Routes -----------------

// PDF Upload Route
router.post("/ai-check", upload.single("pdfFile"), async (req, res, next) => {
  try {
    if (!req.file) return res.status(400).json({ error: "No file uploaded" });

    const { title, studentName, studentId } = req.body;
    if (!title || !studentName || !studentId) {
      return res.status(400).json({ error: "Missing metadata fields" });
    }

    const text = await pdfToText(req.file.path);

    const { assignment, result, maxCosine, maxJaccard, verdict, reportDoc } =
      await processAssignment({ title, studentName, studentId, text });

    res.status(200).json({
      message: "AI detection + Plagiarism check completed & report saved",
      summary: result.summary,
      plagiarism: { maxCosine, maxJaccard, verdict },
      assignmentId: assignment._id,
      reportId: reportDoc._id,
      reportUrl: reportDoc.reportFileUrl
    });
  } catch (err) {
    console.error("Error in AI detection:", err);
    next(err);
  }
}, handleUploadError);

// Text Upload Route
router.post("/ai-check-text", async (req, res, next) => {
  try {
    const { title, studentName, studentId, text } = req.body;

    if (!title || !studentName || !studentId || !text) {
      return res.status(400).json({
        error: "Missing required fields (title, studentName, studentId, text)"
      });
    }

    const { assignment, result, maxCosine, maxJaccard, verdict, reportDoc } =
      await processAssignment({ title, studentName, studentId, text });

    res.status(200).json({
      message: "AI detection + Plagiarism check completed & report saved",
      summary: result.summary,
      plagiarism: { maxCosine, maxJaccard, verdict },
      assignmentId: assignment._id,
      reportId: reportDoc._id,
      reportUrl: reportDoc.reportFileUrl
    });
  } catch (err) {
    console.error("Error in AI detection:", err);
    next(err);
  }
});

export default router;
