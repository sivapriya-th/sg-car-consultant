import { GoogleGenAI, Type, Schema } from "@google/genai";
import { WizardData, RecommendationResponse } from "../types";

const apiKey = process.env.API_KEY || "";
const ai = new GoogleGenAI({ apiKey });

const MODEL_ID = "gemini-2.5-flash";

const recommendationSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    summary: {
      type: Type.STRING,
      description: "A brief, helpful summary of the recommendations based on the user's specific needs.",
    },
    recommendations: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          modelName: { type: Type.STRING, description: "Full Make and Model Name" },
          reason: { type: Type.STRING, description: "Why it fits the specific user profile" },
          estimatedDepreciation: { type: Type.STRING, description: "Estimated annual depreciation in SGD" },
          fuelAndTax: { type: Type.STRING, description: "Fuel efficiency (km/l) and Road Tax estimates" },
          pros: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "Pros specifically for Singapore context"
          },
          cons: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "Cons specifically for Singapore context"
          },
        },
        required: ["modelName", "reason", "estimatedDepreciation", "fuelAndTax", "pros", "cons"],
      },
    },
  },
  required: ["summary", "recommendations"],
};

export const getCarRecommendations = async (data: WizardData): Promise<RecommendationResponse> => {
  try {
    const prompt = `
      Act as an expert Singapore Car Consultant. Based on the following user requirements, recommend 3 specific car models.
      
      USER REQUIREMENTS:
      1. Budget: Approx SGD $${data.monthlyBudget}/month (depreciation/installment mix).
      2. Preferred Age: ${data.carAge}.
      3. Propulsion: ${data.fuelType}.
      4. Usage: ${data.usageFrequency} driving, mainly ${data.drivingEnvironment}.
      5. Purpose: ${data.primaryPurpose.join(', ')}.
      6. Passengers: ${data.adults} Adults, ${data.children} Children.
      7. Stroller Required: ${data.needsStroller ? "Yes" : "No"}.
      8. Key Features/Priorities: ${data.priorities.join(', ')}.
      9. Parking Location: ${data.parkingType}.
      10. COE Category Preference: ${data.coeCategory}.
      11. Open to Used Cars: ${data.considerUsed ? "Yes" : "No"}.

      Constraints:
      - Ensure recommendations strictly fit the budget and passenger requirements.
      - If "Need Stroller" is checked, ensure boot space is sufficient.
      - Consider Singapore specific costs (COE, ARF, PARF) when estimating depreciation.
      - For "Parking", if Landed, EV charging is easier. If HDB, maybe Hybrid is better if no charger.
    `;

    const response = await ai.models.generateContent({
      model: MODEL_ID,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: recommendationSchema,
        temperature: 0.4,
      },
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    
    return JSON.parse(text) as RecommendationResponse;
  } catch (error) {
    console.error("Error fetching recommendations:", error);
    throw error;
  }
};
