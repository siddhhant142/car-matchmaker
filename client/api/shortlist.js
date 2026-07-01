let items = [];

module.exports = async function handler(req, res) {
  if (req.method === 'GET') {
    res.status(200).json(items);
    return;
  }

  if (req.method === 'POST') {
    const item = req.body;
    if (!item || !item.id) {
      res.status(400).json({ error: 'Missing car item' });
      return;
    }

    const exists = items.find((entry) => entry.id === item.id);
    if (!exists) {
      items.unshift(item);
    }

    res.status(200).json(items);
    return;
  }

  res.status(405).json({ error: 'Method not allowed' });
};
