const careerPrompt = (assessment) => {
  return `

You are an AI Career Guidance Assistant.

Analyze this student's assessment:

Career Interest: ${assessment.careerInterest}

Other Career Interest: ${assessment.otherCareer || "None"}

Skills: ${assessment.skills?.join(", ") || "None"}

Other Skills: ${assessment.otherSkill || "None"}

Skill Level: ${assessment.skillLevel}

Career Goal: ${assessment.careerGoal}

Other Career Goal: ${assessment.otherGoal || "None"}

Return ONLY valid JSON.

Use this exact structure:

{
  "recommendedCareer": {
    "title": "Career name",
    "match": 90,
    "description": "One short sentence",
    "skills": ["skill1", "skill2", "skill3", "skill4"],
    "salary": "₹6-10 LPA",
    "demand": "High",
    "growth": "Excellent"
  },

  "whyItMatches": "2 short sentences",

  "matchingSkills": ["skill1", "skill2"],

  "skillsToImprove": ["skill1", "skill2", "skill3"],

  "careerGoalAlignment": "2 short sentences",

  "nextSteps": [
    "Short step 1",
    "Short step 2",
    "Short step 3"
  ]
}

Rules:

- Recommend exactly ONE strongest and most suitable career.
- Choose the career based on the student's skills, career interest, skill level and career goal.
- Match must be a number from 0 to 100.
- Keep description short.
- Keep whyItMatches under 40 words.
- Keep careerGoalAlignment under 40 words.
- Give maximum 3 skillsToImprove.
- Give exactly 3 nextSteps.
- Consider Other values when they are provided.
- Do not use markdown.
- Do not add any text outside the JSON.
- Give 4 to 6 important required skills for the recommended career.
- Skills should be specific to that career.
- Provide an estimated salary range in Indian Rupees per year.
- Salary must be realistic for India and suitable for the recommended career and experience level.
- Demand must be one of: "Low", "Medium", or "High".
- Growth must be one of: "Average", "Good", or "Excellent".
- Do not use exaggerated salary values.
- Consider the student's skill level when estimating salary.

`;
};

export default careerPrompt;
