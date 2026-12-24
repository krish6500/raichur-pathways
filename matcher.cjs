function createEngine({catalog, themes, cohorts}) {
  const stop = new Set('a an and are for i in is it me my of or the to want would learn need find am work with about start ಮತ್ತು ಅಥವಾ ನಾನು ನನಗೆ ನನ್ನ ಒಂದು ಅಥವಾ ಬೇಕು ಬಗ್ಗೆ ಕಲಿಯಲು'.split(' '));
  const tokens = text => (text.normalize('NFKC').toLowerCase().match(/[\p{L}\p{M}\p{N}]+/gu) ?? [])
    .filter(term => !stop.has(term));
  const entries = Object.entries(themes).map(([key, [en, kn, words]]) => [
    key, new Set(tokens(words + ' ' + en + ' ' + kn))
  ]);
  function vector(text) {
    const terms = tokens(text);
    const result = new Map();
    for (const term of terms) result.set(term, (result.get(term) ?? 0) + 1);
    for (const [key, keywords] of entries) {
      const hits = new Set(terms.filter(term => keywords.has(term))).size;
      if (hits) result.set('@' + key, Math.min(hits, 3));
    }
    return result;
  }
  const corpus = catalog.map(item => vector([item.en, item.kn, item.keywords, themes[item.theme][0],
    themes[item.theme][1], '@' + item.theme].join(' ')));
  corpus.forEach((doc, index) => doc.set('@' + catalog[index].theme, 4));
  const documentFrequency = new Map();
  for (const doc of corpus) {
    for (const term of doc.keys()) documentFrequency.set(term, (documentFrequency.get(term) ?? 0) + 1);
  }
  function weight(doc) {
    return new Map([...doc].filter(([term]) => documentFrequency.has(term)).map(([term, count]) => [
      term, (1 + Math.log(count)) * (1 + Math.log((1 + corpus.length) / (1 + documentFrequency.get(term))))
    ]));
  }
  const norm = weights => Math.hypot(...weights.values());
  const indexed = corpus.map(weight).map(weights => ({weights,norm:norm(weights)}));
  const exactWords = catalog.map(item => new Set(tokens(item.en + ' ' + item.kn + ' ' + item.keywords)));
  const threshold = 0.20;
  const limit = 3;

  function match({query='', place, preference='any', travel='open', education='unknown'}) {
    const rawQuery = vector(query);
    const intentStrength = Math.max(0,...entries.map(([key]) => rawQuery.get('@'+key) ?? 0));
    const q = weight(rawQuery);
    const qNorm = norm(q);
    if (!qNorm) return [];
    const queryTerms = tokens(query);
    const matches = catalog.flatMap((item,index) => {
      if (preference !== 'any' && preference !== item.type) return [];
      if (intentStrength && (rawQuery.get('@'+item.theme) ?? 0) < intentStrength) return [];
      if (travel === 'local' && item.place && item.place !== place) return [];
      const doc = indexed[index];
      let product = 0;
      for (const [term, value] of q) product += value * (doc.weights.get(term) ?? 0);
      const relevance = product / (qNorm * doc.norm);
      if (relevance < threshold) return [];
      const samePlace = item.place === place;
      const appearsBelowItiLevel = item.listed[0] === 'iti' && education === 'below10';
      const score = relevance + (samePlace ? 0.10 : 0) - (appearsBelowItiLevel ? 0.08 : 0);
      return [{item,relevance,score,samePlace,appearsBelowItiLevel,
        words:[...new Set(queryTerms.filter(term => exactWords[index].has(term)))].slice(0, 4)}];
    });
    return matches.sort((a,b) => b.score-a.score || b.relevance-a.relevance || a.item.id.localeCompare(b.item.id)).slice(0,limit);
  }

  function district(place='all') {
    const groups = new Map();
    for (const [area,theme,query,preference,barrier,count] of cohorts) {
      if (place !== 'all' && area !== place) continue;
      const key = area + '|' + theme;
      const group = groups.get(key) ?? {area,theme,count:0,review:0,barriers:{}};
      group.count += count;
      const hasPlaceSpecificMatch = match({query,place:area,preference,travel:'local'}).some(result => result.samePlace);
      if (!hasPlaceSpecificMatch) group.review += count;
      group.barriers[barrier] = (group.barriers[barrier] ?? 0) + count;
      groups.set(key,group);
    }
    // Entire low-count cells are withheld. Totals use only the visible rows.
    const rows = [...groups.values()].filter(row => row.count >= 5).sort((a,b) =>
      b.review-a.review || b.count-a.count || a.area.localeCompare(b.area));
    return {
      rows,
      modeled: rows.reduce((sum,row) => sum + row.count,0),
      review: rows.reduce((sum,row) => sum + row.review,0)
    };
  }
  return {match,district};
}
module.exports = {createEngine};
