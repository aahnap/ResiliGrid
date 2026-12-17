const express = require('express');

const {
  seedAssets,
  getMonitoring,
  refreshTelemetry
} = require('../controllers/monitoringController');

const router = express.Router();

router.get('/', getMonitoring);
router.post('/seed', seedAssets);
router.post('/refresh', refreshTelemetry);

module.exports = router;