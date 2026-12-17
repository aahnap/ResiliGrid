const Asset = require('../models/Asset');
const {
  simulateTelemetry
} = require('../utils/telemetrySimulator');

const demoAssets = [
  {
    name: 'Solar Power Plant A',
    location: 'Bangalore',
    assetType: 'solar',
    status: 'operational',
    capacityKW: 350
  },
  {
    name: 'Battery Storage Unit B-01',
    location: 'Bangalore',
    assetType: 'battery',
    status: 'operational',
    capacityKW: 200,
    batteryPercentage: 78
  },
  {
    name: 'Transformer T-01',
    location: 'Bangalore',
    assetType: 'transformer',
    status: 'operational',
    capacityKW: 500
  },
  {
    name: 'Transformer T-02',
    location: 'Mumbai',
    assetType: 'transformer',
    status: 'maintenance',
    capacityKW: 400
  },
  {
    name: 'Distribution Substation S-01',
    location: 'Pune',
    assetType: 'substation',
    status: 'operational',
    capacityKW: 300
  }
];

const seedAssets = async (req, res) => {
  try {
    for (const asset of demoAssets) {
      await Asset.updateOne(
        { name: asset.name },
        { $setOnInsert: asset },
        { upsert: true, runValidators: true }
      );
    }

    res.json({
      message: 'Demonstration assets initialized successfully',
      assets: await Asset.find()
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: 'Unable to initialize assets'
    });
  }
};

const getMonitoring = async (req, res) => {
  try {
    const assets = await Asset.find().sort({ name: 1 });

    const alerts = [];

    const summary = {
      totalAssets: assets.length,
      operationalAssets: 0,
      unavailableAssets: 0,
      totalGenerationKW: 0,
      totalConsumptionKW: 0,
      averageBatteryPercentage: null
    };

    const batteryReadings = [];

    for (const asset of assets) {
      if (asset.status === 'operational') {
        summary.operationalAssets++;

        summary.totalGenerationKW += asset.generationKW;
        summary.totalConsumptionKW += asset.consumptionKW;
      } else {
        summary.unavailableAssets++;

        alerts.push({
          assetName: asset.name,
          severity: asset.status === 'fault'
            ? 'critical'
            : 'high',
          message: `Asset is currently ${asset.status}`
        });
      }

      if (
        asset.assetType === 'battery' &&
        asset.status === 'operational' &&
        asset.batteryPercentage !== null
      ) {
        batteryReadings.push(asset.batteryPercentage);

        if (asset.batteryPercentage <= 20) {
          alerts.push({
            assetName: asset.name,
            severity: 'critical',
            message: 'Battery charge is critically low'
          });
        }
      }

      if (
        asset.assetType === 'transformer' &&
        asset.status === 'operational' &&
        asset.temperature > 70
      ) {
        alerts.push({
          assetName: asset.name,
          severity: 'high',
          message: 'Transformer temperature exceeds demo threshold'
        });
      }
    }

    if (batteryReadings.length > 0) {
      summary.averageBatteryPercentage = Number(
        (
          batteryReadings.reduce((a, b) => a + b, 0) /
          batteryReadings.length
        ).toFixed(2)
      );
    }

    summary.totalGenerationKW = Number(
      summary.totalGenerationKW.toFixed(2)
    );

    summary.totalConsumptionKW = Number(
      summary.totalConsumptionKW.toFixed(2)
    );

    if (
      summary.totalConsumptionKW >
      summary.totalGenerationKW
    ) {
      alerts.push({
        assetName: 'Monitored infrastructure',
        severity: 'medium',
        message: 'Demand exceeds monitored solar generation'
      });
    }

    res.json({
      simulated: true,
      summary,
      assets,
      alerts,
      timestamp: new Date()
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: 'Unable to retrieve monitoring data'
    });
  }
};

const refreshTelemetry = async (req, res) => {
  try {
    const assets = await Asset.find({ simulated: true });

    await Promise.all(
      assets.map(async (asset) => {
        const reading = simulateTelemetry(asset);

        Object.assign(asset, reading);

        await asset.save();
      })
    );

    return getMonitoring(req, res);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: 'Unable to refresh telemetry'
    });
  }
};

module.exports = {
  seedAssets,
  getMonitoring,
  refreshTelemetry
};