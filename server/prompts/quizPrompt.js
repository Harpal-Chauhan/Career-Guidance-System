const quizPrompt = (step) => {
  return `
You are an expert career mentor and technical quiz creator.

Create exactly 5 multiple-choice questions (MCQs) based specifically on the following roadmap learning step.

Roadmap Step Title:
${step.title || ""}

Step Description:
${step.description || ""}

Learning Content:
${JSON.stringify(step.content || [])}

Requirements:
1. Generate exactly 5 unique questions.
2. Questions must test understanding of this specific learning step.
3. Each question must have exactly 4 answer options.
4. Include only one correct answer per question.
5. The correct answer field "a" must be a zero-based index: 0, 1, 2, or 3.
6. Include a short explanation for the correct answer.
7. Avoid unrelated questions and repeated questions.
8. Return valid JSON only. Do not include Markdown or code fences.

Required JSON format:
[
  {
    "q": "Question text",
    "o": ["Option A", "Option B", "Option C", "Option D"],
    "a": 0,
    "e": "Explanation of the correct answer"
  }
]
`;
};

export default quizPrompt
