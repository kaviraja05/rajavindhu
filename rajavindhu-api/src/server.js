require('dotenv').config();
const express = require('express');
const cors = require('cors');
const retailRoutes = require('./routes/retailRoutes');
const valuesRoutes = require('./routes/valuesRoutes');
const { retailMap } = require('./models/retailModel');

const app = express();
const PORT = Number(process.env.PORT || 5000);

app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

app.get('/', (req, res) => {
  res.json({
    status: 'ok',
    service: 'rajavindhu-api',
    frontend: 'http://localhost:3000',
    health: '/health',
    endpointsCount: retailMap.length
  });
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'rajavindhu-api', endpoints: retailMap.length });
});

app.use('/api/Retail', retailRoutes);
app.use('/api/Values', valuesRoutes);

app.listen(PORT, () => {
  console.log(`rajavindhu-api listening on http://localhost:${PORT}`);
});
