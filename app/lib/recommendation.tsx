export type Recommendation =
  | "Independent Living"
  | "Assisted Living"
  | "Memory Care"
  | "In-Home Care";

type Answers = Record<string, string>;

type RecommendationResult = {
  recommendation: Recommendation;
  scores: Record<Recommendation, number>;
  reasons: string[];
};

export function getRecommendation(
  answers: Answers
): RecommendationResult {
  const scores: Record<Recommendation, number> = {
    "Independent Living": 0,
    "Assisted Living": 0,
    "Memory Care": 0,
    "In-Home Care": 0,
  };

  const reasons: string[] = [];

  // Question 3 — Daily assistance
  switch (answers["2"]) {
    case "Mostly independent":
      scores["Independent Living"] += 3;
      break;

    case "Occasional help":
      scores["Assisted Living"] += 3;
      reasons.push("Some help with everyday activities may be useful.");
      break;

    case "Regular help throughout the day":
      scores["Assisted Living"] += 4;
      scores["In-Home Care"] += 2;
      reasons.push("Regular daily support may be helpful.");
      break;

    case "A lot of hands-on help":
      scores["Assisted Living"] += 3;
      scores["In-Home Care"] += 3;
      reasons.push("A higher level of hands-on support may be needed.");
      break;
  }

  // Question 4 — Memory / cognition
  switch (answers["3"]) {
    case "Some memory concerns":
      scores["Assisted Living"] += 2;
      scores["Memory Care"] += 2;
      reasons.push("Memory support may be worth exploring.");
      break;

    case "A diagnosed memory condition":
      scores["Memory Care"] += 5;
      reasons.push("Specialized memory support may be worth exploring.");
      break;

    case "Significant cognitive challenges":
      scores["Memory Care"] += 6;
      reasons.push("A specialized memory care environment may be worth exploring.");
      break;
  }

  // Question 5 — Medical needs
  switch (answers["4"]) {
    case "Minimal ongoing medical needs":
      scores["Independent Living"] += 1;
      break;

    case "Some ongoing medical needs":
      scores["Assisted Living"] += 2;
      break;

    case "Several ongoing health needs":
      scores["Assisted Living"] += 3;
      scores["In-Home Care"] += 2;
      reasons.push("Ongoing health needs may make additional support valuable.");
      break;

    case "Significant medical support is needed":
      scores["Assisted Living"] += 3;
      scores["In-Home Care"] += 4;
      reasons.push("More significant medical needs may require additional care support.");
      break;
  }

  // Question 6 — Family priority
  switch (answers["5"]) {
    case "Maintaining independence":
      scores["Independent Living"] += 3;
      break;

    case "Safety and peace of mind":
      scores["Assisted Living"] += 3;
      break;

    case "Social connection and activities":
      scores["Independent Living"] += 2;
      scores["Assisted Living"] += 1;
      break;

    case "More consistent care and support":
      scores["Assisted Living"] += 3;
      scores["In-Home Care"] += 2;
      break;

    case "A combination of these":
      scores["Assisted Living"] += 2;
      break;
  }

  // Question 8 — Timeline
  switch (answers["7"]) {
    case "Within the next few weeks":
      scores["Assisted Living"] += 1;
      scores["In-Home Care"] += 1;
      break;

    case "We need to make a decision soon":
      scores["Assisted Living"] += 1;
      scores["In-Home Care"] += 1;
      break;
  }

  const recommendation = (
    Object.entries(scores) as [Recommendation, number][]
  ).sort((a, b) => b[1] - a[1])[0][0];

  return {
    recommendation,
    scores,
    reasons,
  };
}