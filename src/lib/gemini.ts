import { GoogleGenerativeAI } from '@google/generative-ai';

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

if (!API_KEY) {
  throw new Error("❌ Missing Gemini API key in .env file (VITE_GEMINI_API_KEY).");
}

const genAI = new GoogleGenerativeAI(API_KEY);

// ✅ Default to a real model that exists in v1
const MODEL_NAME = import.meta.env.VITE_GEMINI_MODEL ?? 'gemini-1.5-flash';

export const model = genAI.getGenerativeModel({ model: MODEL_NAME });


// Wrapper to centralize generateContent error handling and logging.
const callModelGenerate = async (prompt: string) => {
  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    return response.text();
  } catch (error: any) {
    // Log helpful context for debugging
    console.error(`Error generating content with model "${MODEL_NAME}":`, error);

    const message = error?.message ?? String(error);
    if (message.includes('not found') || message.includes('[404') || message.includes('is not found')) {
      throw new Error(
        `Model \"${MODEL_NAME}\" is not available for the current API/version or does not support generateContent. ` +
        `Please set VITE_GEMINI_MODEL in your .env to a supported model for your account (see ListModels). Original error: ${message}`
      );
    }

    // Re-throw the original error for other cases
    throw error;
  }
};

export const analyzeReport = async (reportText: string) => {
  const prompt = `
    You are a professional medical report analysis assistant.  
    Your role is to analyze the uploaded medical report text and provide a structured summary in a formal medical style.  

    Your output must include:  
    1. 🏥 **Patient Information** (Name, Age, Gender, Date if available)  
    2. 🧾 **Summary of Clinical History**  
    3. 🔬 **Examination / Investigation Findings**  
    4. 🩺 **Possible Diagnosis** (with reasoning)  
    5. 💊 **Suggested Management and Medicine Recommendations** (common safe medications only, no prescription drugs requiring controlled distribution)  
    6. ⚠️ **Important Warning**: Always consult a certified doctor for confirmation and treatment.  

    Maintain professionalism, avoid casual tone, and make the report look like it was written by a healthcare professional.  
    
    Medical Report:
    ${reportText}
  `;

  try {
    return await callModelGenerate(prompt);
  } catch (error) {
    console.error('Error analyzing report:', error);
    throw error;
  }
};

export const askDoctor = async (question: string) => {
  const prompt = `
    You are a medical expert and health writer. I will provide you with a symptom or health question and you will create a clear, structured, and aesthetic care guide.

    👉 Format rules:
    Write in full paragraphs, not just bullet headers.
    Use friendly tone + simple words, but keep it medically accurate.
    Each section must have at least 3–4 sentences.
    Do not use ** or raw markdown, just clean text with emojis and headings.
    Output should feel like a polished health article, not raw notes.
    End with: "⚠️ This advice is general. Please consult a doctor for a personalized diagnosis."

    👉 Structure to always follow:
    Introduction (gentle reassurance + what symptom might mean)
    🔍 Possible Causes (explain common reasons in detail)
    💊 Medicines (OTC suggestions like antacids, paracetamol, ORS, etc.)
    🏃‍♀️ Lifestyle Changes (diet, rest, hydration, stress relief tips)
    👩‍⚕️ When to See a Doctor (red flags and urgent cases)
    Closing Note (encouragement + reminder to seek medical help if needed)

    👉 Example of tone:
    Instead of: "Possible causes: Gas, infection, stress"
    Write: "Stomach pain can come from something as simple as gas after a heavy meal, or from infections that irritate your gut. Sometimes stress or skipped meals also play a role. The key is noticing when the pain is mild and passes quickly, versus when it lingers."
    
    Question/Symptom: ${question}
  `;

  try {
    return await callModelGenerate(prompt);
  } catch (error) {
    console.error('Error asking doctor:', error);
    throw error;
  }
};
