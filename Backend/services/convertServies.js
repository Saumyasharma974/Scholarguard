// services/convertService.js
import { createRequire } from "module";
const require = createRequire(import.meta.url);
import dotenv from "dotenv";
dotenv.config();

const convertapi = require("convertapi")(process.env.CONVERTAPI_KEY);

// Convert PDF → TXT (returns text only, no saving)
export async function pdfToText(filePath) {
  
  const result = await convertapi.convert(
    "txt",
    {
      File: filePath,
      OcrEngine: "native",
      OcrLanguage: "en",
      IncludeFormatting: "true",
    },
    "pdf"
  );

  // Get URL of converted TXT
console.log(result.response.Files[0].FileExt);
  const fileUrl = result.response.Files[0].Url;
  console.log("Converted file URL:", fileUrl);
  // Fetch and return plain text
  const response = await fetch(fileUrl);
  const text = await response.text();
  console.log("Extracted text:", text);
  return text;
}
