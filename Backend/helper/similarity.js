import natural from "natural"; // npm install natural

// ✅ Cosine Similarity using TF-IDF
export function cosineSimilarity(text1, text2) {
  const tfidf = new natural.TfIdf();
  tfidf.addDocument(text1);
  tfidf.addDocument(text2);

  const vec1 = [];
  const vec2 = [];
  tfidf.listTerms(0).forEach(term => {
    vec1.push(term.tfidf);
    vec2.push(tfidf.tfidf(term.term, 1));
  });

  const dot = vec1.reduce((sum, val, i) => sum + val * vec2[i], 0);
  const magA = Math.sqrt(vec1.reduce((sum, val) => sum + val * val, 0));
  const magB = Math.sqrt(vec2.reduce((sum, val) => sum + val * val, 0));

  return dot / (magA * magB || 1);
}

// ✅ Jaccard Similarity
export function jaccardSimilarity(text1, text2) {
  const set1 = new Set(text1.split(/\s+/));
  const set2 = new Set(text2.split(/\s+/));

  const intersection = new Set([...set1].filter(x => set2.has(x)));
  const union = new Set([...set1, ...set2]);

  return intersection.size / union.size;
}
