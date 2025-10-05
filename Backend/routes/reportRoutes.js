// routes/reportsRoutes.js
import express from "express";
import ReportModel from "../models/ReportsModel.js";

const router = express.Router();

// GET /reports — return all reports
router.get("/get", async (req, res, next) => {
  try {
    const reports = await ReportModel.find({})
      .sort({ generatedAt: -1 }) // latest reports first
      .select("_id studentName generatedAt aiDetectionScore plagiarismScore reportFileUrl");

    res.json(reports);
  } catch (err) {
    console.error("Error fetching reports:", err);
    next(err);
  }
});

export default router;
