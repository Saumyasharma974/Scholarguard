"use client";

import { useState, ChangeEvent } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Upload, FileText } from "lucide-react";
import { toast } from "sonner";

export function UploadSection() {
  const [file, setFile] = useState<File | null>(null);
  const [text, setText] = useState("");
  const [mode, setMode] = useState<"pdf" | "text">("pdf");
  const [loading, setLoading] = useState(false);

  const [studentId, setStudentId] = useState("");
  const [studentName, setStudentName] = useState("");
  const [title, setTitle] = useState("");

  // Handle file selection
  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      console.log("Selected file:", e.target.files[0]);
    }
  };

  // Handle submission
  const handleUpload = async () => {
    if (!studentId || !studentName || !title) {
      toast.error("Please fill in student ID, name, and title.");
      return;
    }

    if (mode === "pdf" && !file) {
      toast.error("Please select a PDF file.");
      return;
    }

    if (mode === "text" && !text.trim()) {
      toast.error("Please enter some text.");
      return;
    }

    setLoading(true);
    try {
      let response;

      if (mode === "pdf") {
        const formData = new FormData();
        formData.append("pdfFile", file!);
        formData.append("title", title);
        formData.append("studentId", studentId);
        formData.append("studentName", studentName);

        response = await fetch(
          "http://localhost:4000/api/v1/file/ai-check", // Update port if backend differs
          {
            method: "POST",
            body: formData,
          }
        );
      } else {
        response = await fetch(
          "http://localhost:4000/api/v1/file/ai-check-text",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              title,
              studentId,
              studentName,
              text,
            }),
          }
        );
      }

      console.log("Upload response status:", response.status);
      const data = await response.json();
      console.log("Upload response data:", data);

      if (!response.ok) throw new Error(data.error || "Upload failed");

      toast.success("Submitted successfully!");
      // Reset form
      setFile(null);
      setText("");
      setTitle("");
      setStudentName("");
      setStudentId("");
    } catch (err) {
      console.error("Upload error:", err);
      toast.error("Error submitting assignment. Check console.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="max-w-2xl mx-auto shadow-md">
      <CardHeader>
        <CardTitle>Submit Assignment</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Metadata */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="studentId">Student ID</Label>
            <Input
              id="studentId"
              value={studentId}
              onChange={(e) => setStudentId(e.target.value)}
              placeholder="Enter student ID"
            />
          </div>
          <div>
            <Label htmlFor="studentName">Student Name</Label>
            <Input
              id="studentName"
              value={studentName}
              onChange={(e) => setStudentName(e.target.value)}
              placeholder="Enter student name"
            />
          </div>
        </div>
        <div>
          <Label htmlFor="title">Assignment Title</Label>
          <Input
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter assignment title"
          />
        </div>

        {/* Mode Toggle */}
        <div className="flex gap-4">
          <Button
            variant={mode === "pdf" ? "default" : "outline"}
            onClick={() => setMode("pdf")}
          >
            <Upload className="w-4 h-4 mr-2" /> Upload PDF
          </Button>
          <Button
            variant={mode === "text" ? "default" : "outline"}
            onClick={() => setMode("text")}
          >
            <FileText className="w-4 h-4 mr-2" /> Enter Text
          </Button>
        </div>

        {/* PDF Input */}
        {mode === "pdf" && (
          <div className="space-y-2">
            <Label htmlFor="file">Choose PDF File</Label>
            <Input
              id="file"
              type="file"
              accept="application/pdf"
              onChange={handleFileChange}
            />
            {file && <p className="text-sm text-muted-foreground">Selected: {file.name}</p>}
          </div>
        )}

        {/* Text Input */}
        {mode === "text" && (
          <div className="space-y-2">
            <Label htmlFor="assignmentText">Paste or Type Assignment Text</Label>
            <Textarea
              id="assignmentText"
              rows={10}
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Type or paste the assignment here..."
            />
          </div>
        )}

        {/* Submit Button */}
        <Button
          onClick={handleUpload}
          disabled={loading}
          className="flex items-center gap-2"
        >
          {loading ? "Submitting..." : "Submit for Check"}
        </Button>
      </CardContent>
    </Card>
  );
}
