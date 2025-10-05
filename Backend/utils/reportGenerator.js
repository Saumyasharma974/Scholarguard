import fs from "fs";
import path from "path";
import crypto from "crypto";
import ReportModel from "../models/ReportsModel.js";

// Paths to store generated reports
const REPORTS_DIR = path.join(process.cwd(), "storage", "reports");
if (!fs.existsSync(REPORTS_DIR)) fs.mkdirSync(REPORTS_DIR, { recursive: true });

// Load RSA private key (PEM format)
const PRIVATE_KEY_PATH = path.join(process.cwd(), "keys", "private.pem");
const privateKey = fs.readFileSync(PRIVATE_KEY_PATH, "utf-8");

/**
 * Generate a report file and save it to disk
 * @param {Object} reportData - Data containing student and plagiarism info
 * @returns {string} - Path to saved report file
 */
export async function generateAndSaveReport(reportData) {
  const {
    assignmentId,
    studentName,
    aiSummary,
    maxCosine,
    maxJaccard,
    verdict,
  } = reportData;

  // 1️⃣ Generate report content
  const reportContent = `
    Assignment ID: ${assignmentId}
    Student Name: ${studentName}

    AI Detection:
    Human Score: ${aiSummary?.human ?? 0}
    AI Score: ${aiSummary?.ai ?? 0}

    Plagiarism Check:
    Max Cosine Similarity: ${maxCosine}
    Max Jaccard Similarity: ${maxJaccard}
    Verdict: ${verdict}
  `;

  // 2️⃣ Save report file
  const fileName = `report_${assignmentId}.txt`;
  const filePath = path.join(REPORTS_DIR, fileName);
  fs.writeFileSync(filePath, reportContent);

  // 3️⃣ Compute SHA-256 hash
  const fileBuffer = fs.readFileSync(filePath);
  const hash = crypto.createHash("sha256").update(fileBuffer).digest("hex");

  // 4️⃣ Sign file buffer using RSA private key
  const signer = crypto.createSign("RSA-SHA256");
  signer.update(fileBuffer);
  signer.end();
  const signatureBase64 = signer.sign(privateKey, "base64");

  // 5️⃣ Save report in MongoDB
  const reportDoc = await ReportModel.create({
    assignment: assignmentId,
    studentName,
    reportFileUrl: `/storage/reports/${fileName}`,
    encryptedReport: null, // optional AES encryption
    hash,
    digitalSignature: signatureBase64,
    aiDetectionScore: (aiSummary?.ai ?? 0) * 100,
    plagiarismScore: Math.round(maxCosine * 100),
  });

  return reportDoc;
}
