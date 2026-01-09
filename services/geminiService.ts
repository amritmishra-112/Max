import { GoogleGenAI, Type, Schema } from "@google/genai";
import { GenerationParams, CarouselOutput } from "../types";

const processFileContent = (fileName: string, content: string) => {
    return `filename: ${fileName}\ncontent: ${content}`;
};

export const generateCarouselContent = async (params: GenerationParams): Promise<CarouselOutput> => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API Key is missing. Please check your environment variables.");
  }

  const ai = new GoogleGenAI({ apiKey });

  // Define the strict output schema
  const requiredSlideFields = ["slide_number", "headline", "body_text"];
  if (params.settings.generateImagePrompts) {
      requiredSlideFields.push("visual_description");
  }

  const slideSchema: Schema = {
    type: Type.OBJECT,
    properties: {
      slide_number: { type: Type.INTEGER },
      headline: { type: Type.STRING, description: "Short hook or bold statement. For Slide 1, this is the main title." },
      body_text: { type: Type.STRING, description: "Concise supporting content (max 30 words). Leave empty for Slide 1." },
      cta: { type: Type.STRING, description: "Optional call to action for this slide" },
      visual_description: { type: Type.STRING, description: "A detailed image generation prompt. Describe subject, lighting, style, and composition." }
    },
    required: requiredSlideFields
  };

  const outputSchema: Schema = {
    type: Type.OBJECT,
    properties: {
      title: { type: Type.STRING },
      slides: {
        type: Type.ARRAY,
        items: slideSchema
      },
      caption: { type: Type.STRING, description: "Engaging Instagram caption with line breaks" },
      hashtags: { type: Type.ARRAY, items: { type: Type.STRING } },
      alt_text: { type: Type.STRING, description: "Accessibility description for the entire carousel" }
    },
    required: ["title", "slides", "caption", "hashtags", "alt_text"]
  };

  // Construct the prompt based on inputs
  let sourcePrompt = "";
  switch (params.sourceType) {
    case 'url':
      sourcePrompt = `Source URL: ${params.content}. (Please use your knowledge base to extract relevant insights from this entity or topic if you cannot access the live URL directly).`;
      break;
    case 'file':
      sourcePrompt = `Source File Content:\n${params.content}`;
      break;
    case 'text':
    default:
      sourcePrompt = `Source Text:\n${params.content}`;
      break;
  }

  const systemInstruction = `
    You are an expert Social Media Strategist and Copywriter specialized in Instagram Carousels.
    Your goal is to transform the provided input into a high-performing, viral-worthy carousel.
    
    Adhere to these rules:
    1.  **Structure**: Create exactly ${params.settings.slideCount} slides.
    2.  **Mood**: The tone must be "${params.settings.mood}".
        - Rant: Provocative, bold, opinionated, punchy short sentences.
        - Emotional: Relatable, human, story-driven, empathetic.
        - Educational: Clear, structured, informative, step-by-step.
        - Eye-opening: Contrarian, shocking facts, pattern-breaking.
    3.  **Intensity**: Level ${params.settings.intensity} out of 5.
    4.  **Constraints**:
        - Max 30 words per slide body (except Slide 1).
        - No redundancy.
        - Optimized for mobile reading (skimmable).
        - **Slide 1 is the Title Slide**: The headline must be a SUPER ENGAGING, VIRAL title (can be up to 15 words). The **body_text MUST be an empty string** for Slide 1.
        - ${params.settings.includeCta ? `Last slide must be a strong CTA (Call to Action).${params.settings.ctaText ? ` MUST USE this specific CTA text: "${params.settings.ctaText}"` : ""}` : "Last slide should NOT be a dedicated CTA, but a conclusion to the narrative."}
    5.  **Subject**: ${params.settings.autoSubject ? "Automatically detect the main subject." : `Focus specifically on: ${params.settings.manualSubject}`}.
    ${params.settings.generateImagePrompts ? 
    `6. **Visuals (IMPORTANT)**: For each slide, you MUST generate a 'visual_description' that acts as a detailed image generation prompt (suitable for Midjourney v6/DALL-E 3).
        - Describe the subject, lighting, camera angle, and art style.
        - Ensure the style matches the "${params.settings.mood}" mood (e.g., Gritty/Dark for Rant, Soft/Warm for Emotional).
        - Example: "A cinematic eye-level shot of a stressed office worker, dramatic noir lighting, high contrast, 8k resolution."` 
    : ""}
    
    Generate the output strictly in JSON format matching the schema.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: {
        parts: [
            { text: sourcePrompt }
        ]
      },
      config: {
        systemInstruction: systemInstruction,
        responseMimeType: "application/json",
        responseSchema: outputSchema,
        thinkingConfig: { thinkingBudget: 0 } // Speed over deep reasoning for copy
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response text generated");
    
    return JSON.parse(text) as CarouselOutput;

  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};