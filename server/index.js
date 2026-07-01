const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const { cars } = require('./cars');

const app = express();
const PORT = process.env.PORT || 3000;
const shortlistPath = path.join(__dirname, 'shortlists.json');

app.use(cors());
app.use(express.json());

function readShortlists() {
  if (!fs.existsSync(shortlistPath)) {
    return [];
  }

  const raw = fs.readFileSync(shortlistPath, 'utf8');
  return JSON.parse(raw);
}

function writeShortlists(items) {
  fs.writeFileSync(shortlistPath, JSON.stringify(items, null, 2));
}

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.get('/api/cars', (_req, res) => {
  res.json(cars);
});

app.post('/api/recommend', (req, res) => {
  const preferences = req.body || {};
  const budget = Number(preferences.budget || 0);
  const bodyType = preferences.bodyType || 'any';
  const usage = preferences.usage || 'city';
  const priority = preferences.priority || 'value';
  const wantsHybrid = Boolean(preferences.hybrid);

  const scoredCars = cars
    .map((car) => {
      let score = 0;
      const reasons = [];

      if (budget > 0 && car.price <= budget) {
        score += 40;
        reasons.push('fits your budget');
      } else if (budget > 0) {
        score -= Math.max(0, Math.round((car.price - budget) / 100000));
        reasons.push('slightly above budget');
      }

      if (bodyType !== 'any' && car.bodyType === bodyType) {
        score += 20;
        reasons.push(`matches ${bodyType} preference`);
      }

      if (usage === 'city' && car.mileage >= 17) {
        score += 18;
        reasons.push('excellent city efficiency');
      }

      if (usage === 'family' && car.seats >= 5) {
        score += 16;
        reasons.push('family-friendly space');
      }

      if (usage === 'road-trip' && car.boot >= 350) {
        score += 12;
        reasons.push('good luggage space');
      }

      if (priority === 'safety' && car.safety >= 4.4) {
        score += 20;
        reasons.push('strong safety score');
      }

      if (priority === 'efficiency' && car.mileage >= 18) {
        score += 16;
        reasons.push('fuel-efficient');
      }

      if (priority === 'value' && car.price <= budget * 0.9) {
        score += 10;
        reasons.push('great value');
      }

      if (wantsHybrid && car.powertrain === 'Hybrid') {
        score += 12;
        reasons.push('hybrid option');
      }

      score += car.reviewScore * 3;
      score += car.safety * 4;

      return { ...car, score, reasons: reasons.slice(0, 3) };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 5);

  res.json({ results: scoredCars });
});

app.get('/api/shortlist', (_req, res) => {
  res.json(readShortlists());
});

app.post('/api/shortlist', (req, res) => {
  const item = req.body;
  const items = readShortlists();
  const exists = items.find((entry) => entry.id === item.id);

  if (!exists) {
    items.unshift(item);
    writeShortlists(items);
  }

  res.json(items);
});

app.listen(PORT, () => {
  console.log(`Car matcher API listening on port ${PORT}`);
});
