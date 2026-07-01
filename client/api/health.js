const { cars } = require('../../server/cars');

module.exports = async function handler(_req, res) {
  res.status(200).json({ status: 'ok', count: cars.length });
};
