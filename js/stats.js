export function
categoriesOf(question){
  if (!Array.isArray(questions)) return [];
  return [...new Set(questions.map((q) => q?.category).filter(Boolean))];
}

export function countByCategory(questions) {
  if (!Array.isArray(questions)) return {};
  return questions.reduce((acc, q) => {
    const category = q?.category;
    if (!category) return acc;
    acc[category] = (acc[category] || 0) + 1;
    return acc;
  }, {});
}

export function filterByCategory(questions, category) {
  if (!Array.isArray(questions)) return [];
  if (!category || category === "all") return [...questions];
  return questions.filter((q) => q?.category === category);
}

export function topScores(results, n = 5) {
  if (!Array.isArray(results)) return [];
  const limit = Math.max(0, Number(n) || 0);
  return [...results]
    .sort((a, b) => (b?.score ?? 0) - (a?.score ?? 0))
    .slice(0, limit);
}