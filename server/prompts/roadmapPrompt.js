const roadmapPrompt = (assessment, selectedCareer) => {
  return `
You are an AI Learning Roadmap Assistant.

Create a personalized learning roadmap for this student based on their assessment.

Career Interest: ${assessment.careerInterest}
Other Career Interest: ${assessment.otherCareer || "None"}
Current Skills: ${assessment.skills?.join(", ") || "None"}
Other Skills: ${assessment.otherSkill || "None"}
Current Skill Level: ${assessment.skillLevel}
Career Goal: ${selectedCareer}
Other Career Goal: ${assessment.otherGoal || "None"}

Return ONLY valid JSON.

Use this exact structure:

{
  "careerGoal": "Student career goal",
  "overallProgress": 0,
  "roadmap": [
    {
      "title": "Learning topic",
      "description": "Short practical learning description",
      "content": [
  "Learn the main concepts",
  "Practice the concepts with examples",
  "Build a small practical task"
],
      "duration": "2 Weeks",
      "status": "current"
    }
  ]
}

Rules:
- Create exactly 5 roadmap steps.
- Make the roadmap specific to the student's career goal.
- Consider the student's current skills and skill level.
- Start from the skills the student needs to strengthen.
- Progress must be a number from 0 to 100.
- For a new roadmap, overallProgress should normally be 0.
- Status must be one of: "completed", "current", or "upcoming".
- Only one step can have "current" status.
- Put all steps after the current step as "upcoming".
- If the student already has strong knowledge of a topic, you may mark that step as "completed".
- Duration should be realistic, such as "1 Week", "2 Weeks", "3 Weeks", or "4 Weeks".
- Keep each description very short, clear, and practical.
- Description must be maximum 10-12 words.
- Describe exactly what the student will learn in that step.
- Do not add examples, explanations, or extra details in the description.
- Consider Other values when they are provided.
- Do not use markdown.
- Content must contain exactly 3 short learning points.
- Each learning point must be clear and practical.
- Each learning point should be maximum 8-10 words.
- Content must be specific to the roadmap step.
- Do not add any text outside the JSON.
`;
};

export default roadmapPrompt;
