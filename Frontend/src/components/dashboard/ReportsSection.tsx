"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText } from "lucide-react";

interface Report {
  _id: string;
  studentName: string;
  generatedAt: string;
  aiDetectionScore: number;
  plagiarismScore: number;
  reportFileUrl: string;
}

export function ReportsSection() {
  const [reports, setReports] = useState<Report[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchReports = async () => {
      try {
        const response = await fetch("http://localhost:4000/api/v1/report/get");
        if (!response.ok) throw new Error("Failed to fetch reports");

        const data: Report[] = await response.json();
        setReports(data.reverse()); // show latest reports first
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchReports();
  }, []);

  if (loading) return <p className="text-center">Loading reports...</p>;

  if (reports.length === 0) {
    return (
      <p className="text-center text-muted-foreground">
        No reports available yet.
      </p>
    );
  }

  return (
    <div className="space-y-4">
      {reports.map((report) => (
        <Card key={report._id} className="shadow-md">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="w-5 h-5 text-blue-500" />
              {report.studentName} - {new Date(report.generatedAt).toLocaleDateString()}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <p><strong>Generated:</strong> {new Date(report.generatedAt).toLocaleString()}</p>
            <p><strong>AI Detection Score:</strong> {report.aiDetectionScore.toFixed(2)}%</p>
            <p><strong>Plagiarism Score:</strong> {report.plagiarismScore.toFixed(2)}%</p>
            <Button asChild className="mt-2">
              <a href={report.reportFileUrl} target="_blank" rel="noopener noreferrer">
                View PDF
              </a>
            </Button>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
