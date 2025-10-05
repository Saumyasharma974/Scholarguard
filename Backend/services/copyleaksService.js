import { Copyleaks, CopyleaksNaturalLanguageSubmissionModel } from "plagiarism-checker";
import dotenv from "dotenv";
dotenv.config();

const EMAIL = process.env.COPYLEAKS_EMAIL;
const API_KEY = process.env.COPYLEAKS_API_KEY;

// Login
export async function loginToCopyleaks() {
  const copyleaks = new Copyleaks();
  const loginResult = await copyleaks.loginAsync(EMAIL, API_KEY);
  return { copyleaks, loginResult };
}

// AI Detection (no polling needed)
export async function checkTextForAI(text) {
  const { copyleaks, loginResult } = await loginToCopyleaks();

  const scanId = `ai-text-scan-${Date.now()}`;
  const submission = new CopyleaksNaturalLanguageSubmissionModel(text);
  submission.sandbox = true; // set false for production

  // This call already gives the results back
  const result = await copyleaks.aiDetectionClient.submitNaturalTextAsync(
    loginResult,
    scanId,
    submission
  );
 console.log("AI Detection Result:", result);
  return result; // directly contains AI detection results
}
