import * as FileSystem from 'expo-file-system/legacy';
import { GROQ_API_KEY } from '../config/groq';

type DefectType =
  | 'Structural Crack'
  | 'Settlement Crack'
  | 'Water Seepage'
  | 'Roof Leakage'
  | 'Dampness'
  | 'Mold Growth'
  | 'Paint Peeling'
  | 'Tile Damage'
  | 'Electrical Hazard'
  | 'Exposed Wiring'
  | 'Pipe Leakage'
  | 'Drainage Issue'
  | 'HVAC Defect'
  | 'Window Frame Damage'
  | 'Door Frame Damage'
  | 'Insulation Deficiency'
  | 'No Major Visible Defect';

const getReportLogic = (severity: string, defectType: string) => {
  const isSevere = severity === 'Severe';
  const isModerate = severity === 'Moderate';

  const estimatedCost = isSevere
    ? 'PKR 45,000 - 120,000'
    : isModerate
    ? 'PKR 18,000 - 55,000'
    : 'PKR 5,000 - 18,000';

  const structuralCondition = isSevere ? 45 : isModerate ? 68 : 88;
  const safetyCondition =
    defectType.includes('Electrical') || defectType.includes('Wiring')
      ? isSevere
        ? 40
        : 60
      : isSevere
      ? 55
      : isModerate
      ? 75
      : 90;

  const maintenanceUrgencyScore = isSevere ? 90 : isModerate ? 65 : 35;
  const repairUrgency = isSevere ? 'High' : isModerate ? 'Medium' : 'Low';
  const riskLevel = isSevere ? 'High' : isModerate ? 'Medium' : 'Low';
  const overallScore = isSevere ? 52 : isModerate ? 72 : 88;

  const contractor =
    defectType.includes('Electrical') || defectType.includes('Wiring')
      ? 'Licensed Electrician'
      : defectType.includes('Pipe') || defectType.includes('Drainage') || defectType.includes('Leakage')
      ? 'Plumber / Waterproofing Specialist'
      : defectType.includes('Roof')
      ? 'Roof Repair Contractor'
      : defectType.includes('Crack') || defectType.includes('Settlement')
      ? 'Mason / Structural Inspector'
      : defectType.includes('Paint') || defectType.includes('Dampness') || defectType.includes('Mold')
      ? 'Painter / Waterproofing Specialist'
      : 'Home Repair Contractor';

  return {
    estimatedCost,
    structuralCondition,
    safetyCondition,
    maintenanceUrgencyScore,
    repairUrgency,
    riskLevel,
    overallScore,
    contractor,
  };
};

export const analyzeHomeImageWithGroq = async (imageUri: string) => {
  const base64Image = await FileSystem.readAsStringAsync(imageUri, {
    encoding: 'base64',
  });

  const prompt = `
You are a strict residential property visual classifier.

Your job is ONLY to identify visible property defects from the uploaded image.

Return ONLY valid JSON in this exact format:

{
  "isProperty": true,
  "propertyType": "House, Apartment, Room, Kitchen, Bathroom, Roof, Exterior, or Unknown",
  "inspectionArea": "Wall, Ceiling, Roof, Floor, Bathroom, Kitchen, Electrical Area, Plumbing Area, Exterior, or Unknown",
  "defectType": "one selected defect category only",
  "severity": "Minor, Moderate, or Severe",
  "rootCause": "short probable cause",
  "visibleFindings": ["finding 1", "finding 2"],
  "affectedComponents": ["component 1", "component 2"],
  "energyEfficiencyImpact": "Low, Medium, or High"
}

Allowed defectType values:
- Structural Crack
- Settlement Crack
- Water Seepage
- Roof Leakage
- Dampness
- Mold Growth
- Paint Peeling
- Tile Damage
- Electrical Hazard
- Exposed Wiring
- Pipe Leakage
- Drainage Issue
- HVAC Defect
- Window Frame Damage
- Door Frame Damage
- Insulation Deficiency
- No Major Visible Defect

Important rules:
- If the image is not a building, room, wall, ceiling, floor, roof, bathroom, kitchen, pipe, wiring, door, window, or property component, return "isProperty": false.
- Do NOT estimate cost.
- Do NOT calculate scores.
- Do NOT write long paragraphs.
- Choose only one defectType from the allowed list.
- visibleFindings must be 2 to 4 short inspection-style findings.
- If no clear defect is visible, use "No Major Visible Defect".
- Return JSON only.
`;

  const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${GROQ_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: 'meta-llama/llama-4-scout-17b-16e-instruct',
      messages: [
        {
          role: 'user',
          content: [
            { type: 'text', text: prompt },
            {
              type: 'image_url',
              image_url: {
                url: `data:image/jpeg;base64,${base64Image}`,
              },
            },
          ],
        },
      ],
      temperature: 0,
      max_tokens: 600,
    }),
  });

  const data = await response.json();

  console.log('GROQ RAW RESPONSE:', JSON.stringify(data, null, 2));

  if (!response.ok) {
    throw new Error(data.error?.message || 'Groq API request failed');
  }

  const text = data.choices?.[0]?.message?.content;

  if (!text) {
    throw new Error('No response from Groq AI');
  }

  const cleanedText = text.replace(/```json/g, '').replace(/```/g, '').trim();
  const parsed = JSON.parse(cleanedText);

  const severity = parsed.severity || 'Moderate';
  const defectType: DefectType = parsed.defectType || 'No Major Visible Defect';
  const logic = getReportLogic(severity, defectType);

  const defects = parsed.visibleFindings || ['Visible property condition reviewed'];

  return {
    isProperty: parsed.isProperty ?? true,
    propertyType: parsed.propertyType || 'Residential Property',
    inspectionArea: parsed.inspectionArea || 'Unknown Area',
    defectType,
    rootCause: parsed.rootCause || 'Further inspection required',
    riskLevel: logic.riskLevel,
    affectedComponents: parsed.affectedComponents || ['Building Surface'],
    severity,
    defects,
    estimatedCost: logic.estimatedCost,
    repairSuggestion: `Recommended service: ${logic.contractor}. A professional site inspection should confirm the issue before repair. Repair should include defect correction, surface preparation, material replacement if required, and final finishing.`,
    structuralCondition: logic.structuralCondition,
    safetyCondition: logic.safetyCondition,
    maintenanceUrgencyScore: logic.maintenanceUrgencyScore,
    energyEfficiencyImpact: parsed.energyEfficiencyImpact || 'Medium',
    repairUrgency: logic.repairUrgency,
    overallScore: logic.overallScore,
  };
};