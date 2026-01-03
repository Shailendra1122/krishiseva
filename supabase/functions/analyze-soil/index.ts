import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const body = await req.json();
    const { imageBase64, nutrients } = body;
    const LOVABLE_API_KEY = Deno.env.get('LOVABLE_API_KEY');

    if (!LOVABLE_API_KEY) {
      throw new Error('LOVABLE_API_KEY is not configured');
    }

    if (!imageBase64 && !nutrients) {
      throw new Error('No image or nutrient data provided');
    }

    console.log('Analyzing soil with AI...', nutrients ? 'Using nutrient data' : 'Using image');

    const systemPrompt = `You are an expert agricultural AI assistant specialized in soil analysis for Indian farming conditions. You provide detailed soil analysis with fertilizer recommendations, suitable crops, and improvement tips.

You MUST respond ONLY with valid JSON in this exact format:
{
  "moisture": number between 0-100 (estimated percentage based on input),
  "ph": number between 0-14 (use provided pH or estimate),
  "fertility": "Low" or "Medium" or "High" (based on NPK levels),
  "efficiency": number between 0-100 (nutrient use efficiency),
  "soilType": "Type of soil detected or inferred",
  "color": "Soil color description",
  "texture": "Soil texture description",
  "recommendedCrops": [
    {"name": "Crop name", "suitability": number 0-100, "icon": "emoji"}
  ],
  "plantingSeasons": [
    {"crop": "Crop name", "season": "Month range for Indian climate", "icon": "emoji"}
  ],
  "tips": ["specific soil improvement tip 1", "tip 2", "tip 3", "tip 4"],
  "medicines": [
    {"name": "Fertilizer/Amendment name", "purpose": "What deficiency it addresses", "dosage": "Amount per acre"}
  ]
}

IMPORTANT Guidelines:
- For medicines/fertilizers, recommend based on deficiencies in the NPK values or observed soil conditions
- Include organic alternatives when possible (vermicompost, neem cake, etc.)
- Planting seasons should be specific to Indian agricultural calendar (Kharif, Rabi, Zaid)
- Tips should be actionable and specific to the soil condition
- Recommend at least 4 crops and 3-4 fertilizers

Do not include any text outside the JSON object.`;

    let userContent;
    
    if (nutrients) {
      userContent = [
        {
          type: 'text',
          text: `Analyze the following soil test report data and provide comprehensive recommendations:
          
Nitrogen (N): ${nutrients.nitrogen} kg/ha
Phosphorus (P): ${nutrients.phosphorus} kg/ha  
Potassium (K): ${nutrients.potassium} kg/ha
pH Level: ${nutrients.ph}

Based on these NPK values and pH, determine:
1. Soil fertility status (Low/Medium/High)
2. Which crops are most suitable
3. What fertilizers/amendments are needed to improve the soil
4. Best planting seasons for recommended crops
5. Specific tips to improve soil health

Consider Indian farming conditions and local crop varieties.`
        }
      ];
    } else {
      userContent = [
        {
          type: 'text',
          text: 'Analyze this soil image. Identify the soil type, estimate moisture and pH levels, fertility, and recommend suitable crops for Indian farming conditions. Also suggest fertilizers and soil amendments based on the visual characteristics.'
        },
        {
          type: 'image_url',
          image_url: {
            url: imageBase64
          }
        }
      ];
    }

    const response = await fetch('https://ai.gateway.lovable.dev/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${LOVABLE_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'google/gemini-2.5-flash',
        messages: [
          {
            role: 'system',
            content: systemPrompt
          },
          {
            role: 'user',
            content: userContent
          }
        ],
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('AI Gateway error:', response.status, errorText);
      
      if (response.status === 429) {
        return new Response(JSON.stringify({ error: 'Rate limit exceeded. Please try again later.' }), {
          status: 429,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }
      if (response.status === 402) {
        return new Response(JSON.stringify({ error: 'AI credits exhausted. Please add more credits.' }), {
          status: 402,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }
      throw new Error(`AI Gateway error: ${response.status}`);
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content;

    console.log('AI Response:', content);

    // Parse the JSON response
    let result;
    try {
      // Clean up the response - remove markdown code blocks if present
      let cleanContent = content.trim();
      if (cleanContent.startsWith('```json')) {
        cleanContent = cleanContent.slice(7);
      }
      if (cleanContent.startsWith('```')) {
        cleanContent = cleanContent.slice(3);
      }
      if (cleanContent.endsWith('```')) {
        cleanContent = cleanContent.slice(0, -3);
      }
      result = JSON.parse(cleanContent.trim());
    } catch (parseError) {
      console.error('Failed to parse AI response:', parseError);
      // Return a fallback response
      result = {
        moisture: 55,
        ph: nutrients?.ph || 6.5,
        fertility: "Medium",
        efficiency: 70,
        soilType: "Loamy Soil",
        color: "Dark brown",
        texture: "Medium texture with good drainage",
        recommendedCrops: [
          { name: "Wheat", suitability: 85, icon: "🌾" },
          { name: "Rice", suitability: 80, icon: "🌾" },
          { name: "Potato", suitability: 75, icon: "🥔" },
          { name: "Onion", suitability: 70, icon: "🧅" }
        ],
        plantingSeasons: [
          { crop: "Wheat", season: "Oct - Nov (Rabi)", icon: "🌾" },
          { crop: "Rice", season: "Jun - Jul (Kharif)", icon: "🌾" },
          { crop: "Potato", season: "Oct - Dec", icon: "🥔" }
        ],
        tips: [
          "Add organic compost to improve fertility",
          "Maintain proper drainage",
          "Test pH periodically",
          "Use mulching for moisture retention"
        ],
        medicines: [
          { name: "Urea", purpose: "Nitrogen supplement", dosage: "50 kg/acre" },
          { name: "DAP", purpose: "Phosphorus & Nitrogen", dosage: "30 kg/acre" },
          { name: "MOP", purpose: "Potassium supplement", dosage: "25 kg/acre" },
          { name: "Vermicompost", purpose: "Organic matter improvement", dosage: "2 tons/acre" }
        ]
      };
    }

    return new Response(JSON.stringify(result), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('Error in analyze-soil function:', error);
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    return new Response(JSON.stringify({ error: errorMessage }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
