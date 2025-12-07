import { GoogleGenAI, Type, Schema } from "@google/genai";
import { AnalysisResult, DealStage, SalesFramework } from "../types";

const MODEL_NAME = "gemini-2.5-flash";

// Helper to convert file to base64
const fileToGenerativePart = async (file: File): Promise<{ inlineData: { data: string; mimeType: string } }> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result as string;
      const base64Data = base64String.split(',')[1];
      resolve({
        inlineData: {
          data: base64Data,
          mimeType: file.type,
        },
      });
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};

export const transcribeAudio = async (apiKey: string, audioFile: File): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey });
  const audioPart = await fileToGenerativePart(audioFile);

  const prompt = `
    Transcribe this sales call audio. 
    Identify speakers as "Sales Rep" and "Customer" (or Speaker 1/2 if unclear). 
    Provide a raw transcript in the format:
    [Speaker]: [Text]
  `;

  try {
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: {
        role: 'user',
        parts: [audioPart, { text: prompt }]
      }
    });
    return response.text || "";
  } catch (error) {
    console.error("Transcription error:", error);
    throw new Error("Failed to transcribe audio.");
  }
};

export const analyzeSalesCall = async (
  apiKey: string,
  transcript: string,
  framework: SalesFramework,
  stage: DealStage
): Promise<AnalysisResult> => {
  const ai = new GoogleGenAI({ apiKey });

  const systemInstruction = `
    You are GAIMvantage, an AI Revenue Intelligence & Performance Coach.
    Your goal is to analyze sales call transcripts to provide executive-grade coaching.
    
    Processing Rules:
    1. If input is not a sales call, return a polite refusal in the transcript text (but try to parse if at all possible).
    2. Redact PII.
    3. Use the ${framework} framework for grading.
    4. Context: Deal Stage is "${stage}".
    
    Output JSON ONLY.
  `;

  const schema: Schema = {
    type: Type.OBJECT,
    properties: {
      transcript: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            speaker: { type: Type.STRING },
            timestamp: { type: Type.STRING },
            text: { type: Type.STRING },
          },
          required: ["speaker", "text"]
        }
      },
      sentiment_graph_data: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            time: { type: Type.NUMBER, description: "Time in seconds from start" },
            sentiment_score: { type: Type.NUMBER, description: "Float from -1.0 to 1.0" },
            engagement_score: { type: Type.NUMBER, description: "Integer 0-100" }
          },
          required: ["time", "sentiment_score", "engagement_score"]
        }
      },
      performance_metrics: {
        type: Type.OBJECT,
        properties: {
          overall_score: { type: Type.NUMBER },
          deal_risk_level: { type: Type.STRING, enum: ["Low", "Medium", "High"] },
          talk_ratio_rep: { type: Type.NUMBER, description: "Percentage 0-100" },
          talk_ratio_customer: { type: Type.NUMBER, description: "Percentage 0-100" },
          interruption_count: { type: Type.NUMBER },
          avg_question_depth: { type: Type.NUMBER, description: "Float 1-5" },
          monologue_fatigue_segments: { type: Type.NUMBER },
          deal_momentum_score: { type: Type.NUMBER, description: "0-100" },
          coachability_score: { type: Type.NUMBER, description: "0-100" }
        },
        required: ["overall_score", "deal_risk_level", "talk_ratio_rep", "talk_ratio_customer", "deal_momentum_score"]
      },
      high_value_moments: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            timestamp: { type: Type.STRING },
            summary: { type: Type.STRING }
          },
          required: ["timestamp", "summary"]
        }
      },
      coaching_matrix: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            skill_area: { type: Type.STRING },
            score: { type: Type.NUMBER },
            evidence_quote: { type: Type.STRING },
            timestamp: { type: Type.STRING },
            advice: { type: Type.STRING }
          },
          required: ["skill_area", "score", "advice"]
        }
      },
      coaching_card: {
        type: Type.OBJECT,
        properties: {
          strengths: { type: Type.ARRAY, items: { type: Type.STRING } },
          missed_opportunities: { type: Type.ARRAY, items: { type: Type.STRING } },
          action_steps: { type: Type.ARRAY, items: { type: Type.STRING } }
        },
        required: ["strengths", "missed_opportunities", "action_steps"]
      }
    },
    required: ["transcript", "sentiment_graph_data", "performance_metrics", "high_value_moments", "coaching_matrix", "coaching_card"]
  };

  const prompt = `
    Analyze the following sales call transcript.
    Framework: ${framework}
    Stage: ${stage}

    TRANSCRIPT:
    ${transcript}
  `;

  try {
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt,
      config: {
        systemInstruction: systemInstruction,
        responseMimeType: "application/json",
        responseSchema: schema
      }
    });

    const jsonText = response.text || "{}";
    return JSON.parse(jsonText) as AnalysisResult;
  } catch (error) {
    console.error("Analysis error:", error);
    throw new Error("Failed to analyze sales call.");
  }
};
