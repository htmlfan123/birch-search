const DDG = require('duck-duck-scrape');

module.exports = async (req, res) => {
  const query = req.query.q;
  if (!query) {
    return res.status(400).json({ error: 'Missing search query' });
  }

  try {
    const searchResults = await DDG.search(query, {
      safeSearch: DDG.SafeSearchType.MODERATE
    });

    const cleanResults = searchResults.results.map(item => ({
      title: item.title,
      url: item.url,
      description: item.description
    }));

    res.status(200).json({ results: cleanResults });
  } catch (error) {
    res.status(500).json({ error: 'Search failed or rate-limited. Try again.' });
  }
};
