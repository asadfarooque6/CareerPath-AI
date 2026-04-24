const { db } = require("../config/firebase");

function normalizeSkill(text) {
  return text.trim().toLowerCase();
}

function parseInputSkills(input = "") {
  return input
    .split(",")
    .map(normalizeSkill)
    .filter(Boolean);
}

function extractQueryTokens(queryText = "") {
  return queryText
    .toLowerCase()
    .split(/[^a-z0-9+.#]+/i)
    .map((token) => token.trim())
    .filter((token) => token.length >= 3);
}

function calculateMatch(requiredSkills = [], inputSkills = []) {
  const normalizedRequired = requiredSkills.map(normalizeSkill);
  const inputSet = new Set(inputSkills.map(normalizeSkill));
  const matchedSkills = normalizedRequired.filter((skill) => inputSet.has(skill));
  const matchScore =
    normalizedRequired.length > 0
      ? matchedSkills.length / normalizedRequired.length
      : 0;

  return {
    matchedSkills,
    matchScore,
    matchPercentage: Math.round(matchScore * 100)
  };
}

function getSearchBoost(title, description, queryText) {
  if (!queryText) {
    return 0;
  }

  const normalizedQuery = queryText.toLowerCase().trim();
  const titleText = title.toLowerCase();
  const descriptionText = description.toLowerCase();
  const tokens = extractQueryTokens(normalizedQuery);
  const expandedTokens = new Set(tokens);

  // Treat "project" and "product" as close intent for manager roles.
  if (expandedTokens.has("project")) {
    expandedTokens.add("product");
  }

  let boost = 0;
  if (titleText.includes(normalizedQuery)) {
    boost += 0.25;
  }
  if (descriptionText.includes(normalizedQuery)) {
    boost += 0.15;
  }

  for (const token of expandedTokens) {
    if (titleText.includes(token)) {
      boost += 0.08;
    }
    if (descriptionText.includes(token)) {
      boost += 0.04;
    }
  }

  if (
    expandedTokens.has("project") &&
    titleText.includes("product manager")
  ) {
    boost += 0.2;
  }
  return Math.min(boost, 0.5);
}

async function getCareerRecommendations(userInput = "") {
  const queryText = userInput.trim().toLowerCase();
  const inputSkills = parseInputSkills(userInput);

  const snapshot = await db.collection("careers").get();
  const careers = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));

  const ranked = careers
    .map((career) => {
      const match = calculateMatch(career.requiredSkills, inputSkills);
      const searchBoost = getSearchBoost(career.title, career.description, queryText);
      const finalScore = Math.min(1, match.matchScore + searchBoost);
      return {
        ...career,
        matchedSkills: match.matchedSkills,
        matchScore: finalScore,
        matchPercentage: Math.round(finalScore * 100)
      };
    })
    .filter((career) => career.matchPercentage > 0)
    .sort((a, b) => b.matchScore - a.matchScore);

  return ranked;
}

async function getCareerCount() {
  const snapshot = await db.collection("careers").count().get();
  return snapshot.data().count || 0;
}

module.exports = { getCareerRecommendations, getCareerCount };
