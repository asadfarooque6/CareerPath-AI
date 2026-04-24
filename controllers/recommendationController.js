const {
  getCareerRecommendations,
  getCareerCount
} = require("../services/careerService");
const { getAiCareerRecommendations } = require("../services/openaiService");

const AI_FALLBACK_THRESHOLD = 0.4;

function tokenizeInput(text = "") {
  return text
    .toLowerCase()
    .split(/[^a-z0-9+.#]+/i)
    .map((token) => token.trim())
    .filter((token) => token.length >= 3);
}

function formatDatabaseCareer(career) {
  return {
    id: career.id,
    title: career.title,
    description: career.description,
    skills: career.requiredSkills || [],
    requiredSkills: career.requiredSkills || [],
    salary: career.salary || "Not specified",
    matchScore: career.matchScore || 0,
    matchPercentage:
      typeof career.matchPercentage === "number"
        ? career.matchPercentage
        : Math.round((career.matchScore || 0) * 100),
    matchedSkills: career.matchedSkills || [],
    roadmap: career.roadmap || [],
    source: "database"
  };
}

function formatAiCareer(career, userSkills) {
  const normalizedSkills = Array.isArray(career.requiredSkills)
    ? career.requiredSkills
    : [];
  const normalizedInput = userSkills.map((skill) => skill.toLowerCase());
  const matchedSkills = normalizedSkills.filter((skill) =>
    normalizedInput.includes(String(skill).toLowerCase())
  );

  return {
    id: `ai-${career.title.toLowerCase().replace(/\s+/g, "-")}`,
    title: career.title,
    description: career.description,
    skills: normalizedSkills,
    requiredSkills: normalizedSkills,
    salary: career.salary || "₹6,00,000 - ₹12,00,000",
    matchScore: 0,
    matchPercentage: 0,
    matchedSkills,
    roadmap: Array.isArray(career.roadmap) ? career.roadmap : [],
    source: "ai"
  };
}

function dedupeByTitle(careers) {
  const seenTitles = new Set();
  return careers.filter((career) => {
    const normalizedTitle = (career.title || "").trim().toLowerCase();
    if (!normalizedTitle || seenTitles.has(normalizedTitle)) {
      return false;
    }
    seenTitles.add(normalizedTitle);
    return true;
  });
}

function filterAiCareersByQuery(aiCareers, rawInput) {
  const queryTokens = tokenizeInput(rawInput);
  if (queryTokens.length === 0) {
    return aiCareers;
  }

  const filtered = aiCareers.filter((career) => {
    const searchableText = [
      career.title,
      career.description,
      ...(Array.isArray(career.requiredSkills) ? career.requiredSkills : [])
    ]
      .join(" ")
      .toLowerCase();

    return queryTokens.some((token) => searchableText.includes(token));
  });

  return filtered.length > 0 ? filtered : aiCareers;
}

async function recommendCareers(req, res) {
  try {
    const { skills } = req.body;

    if (!skills || typeof skills !== "string" || !skills.trim()) {
      return res.status(400).json({
        success: false,
        message: "Please provide skills or a job search text."
      });
    }

    const recommendations = await getCareerRecommendations(skills);
    const dbResults = recommendations.map(formatDatabaseCareer);

    const topMatchScore = dbResults.length > 0 ? dbResults[0].matchScore : 0;
    const shouldUseAiFallback =
      dbResults.length === 0 || topMatchScore < AI_FALLBACK_THRESHOLD;

    let aiResults = [];
    if (shouldUseAiFallback) {
      const parsedInputSkills = skills
        .split(",")
        .map((skill) => skill.trim())
        .filter(Boolean);
      try {
        const aiCareers = await getAiCareerRecommendations(skills);
        aiResults = filterAiCareersByQuery(aiCareers, skills).map((career) =>
          formatAiCareer(career, parsedInputSkills)
        );
      } catch (aiError) {
        if (dbResults.length === 0) {
          throw aiError;
        }
      }
    }

    const mergedResults = dedupeByTitle([...dbResults, ...aiResults]);

    return res.status(200).json({
      success: true,
      count: mergedResults.length,
      data: mergedResults
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch recommendations.",
      error: error.message
    });
  }
}

async function getStats(req, res) {
  try {
    const careerCount = await getCareerCount();
    return res.status(200).json({
      success: true,
      data: {
        careerCount
      }
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch stats.",
      error: error.message
    });
  }
}

module.exports = { recommendCareers, getStats };
