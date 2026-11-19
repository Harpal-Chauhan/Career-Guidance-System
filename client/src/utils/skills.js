/**
 * Assessment skills are the single source of truth for Profile and Dashboard.
 * The "Other" checkbox is a marker; its custom value may contain multiple skills.
 */
export const normalizeAssessmentSkills = (assessment) => {
  if (!assessment || typeof assessment !== "object") return [];

  const values = [
    ...(Array.isArray(assessment.skills) ? assessment.skills : []),
    assessment.otherSkill,
  ];
  const skills = [];

  for (const value of values) {
    if (typeof value !== "string" || !value.trim()) continue;

    for (const part of value.split(/[,;\n]+/)) {
      const skill = part.trim();
      if (!skill || skill.toLowerCase() === "other") continue;
      if (!skills.some((item) => item.toLowerCase() === skill.toLowerCase())) {
        skills.push(skill);
      }
    }
  }

  return skills;
};
