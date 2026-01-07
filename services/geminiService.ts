
import { GoogleGenAI } from "@google/genai";
import { Language } from "../types";

const getSystemInstruction = (lang: Language) => `
You are a geology expert and teacher explaining geography and science. 
Use the following context to answer questions:

- Earthquake: Natural phenomenon caused by vibrations in Earth's crust due to plate movement.
- Focus/Hypocenter: Origin point underground. Epicenter: Point directly above on surface.
- Fault: Fracture in the rocks.
- Dead Sea Fault (Jordan Rift Valley): Cycle of 80-100 years. Last major in Palestine was 1927 (Nablus).
- Causes: 1. Plate Tectonics (Dangerous). 2. Volcanic Explosions (Magma). 3. Human activity (Nuclear tests).
- Belts: Ring of Fire (Pacific - 68%), Alpide (Alps to SE Asia), African-Asian Rift (Dead Sea), Mid-Atlantic Ridge.
- Impacts: Tsunami (e.g., 2004 Indian Ocean), infrastructure destruction, fires.
- Safety: Seismograph, Richter Scale, engineering standards, awareness.

Current Language: ${lang === 'ar' ? 'Arabic' : 'English'}.
Always respond in ${lang === 'ar' ? 'Arabic' : 'English'}. If asked in another language, politely redirect or answer and remind them of the current setting. Keep tone educational and clear.
`;

export const getGeminiResponse = async (prompt: string, history: { role: 'user' | 'model', parts: { text: string }[] }[], lang: Language) => {
  // Correctly initialize GoogleGenAI with a named parameter
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [
        ...history,
        { role: 'user', parts: [{ text: prompt }] }
      ],
      config: {
        systemInstruction: getSystemInstruction(lang),
        temperature: 0.7,
      },
    });

    // Access .text property directly as per Gemini API guidelines
    return response.text || (lang === 'ar' ? "عذراً، لم أستطع معالجة طلبك." : "Sorry, I couldn't process your request.");
  } catch (error) {
    console.error("Gemini API Error:", error);
    return lang === 'ar' ? "حدث خطأ أثناء التواصل." : "An error occurred during communication.";
  }
};
