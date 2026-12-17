const randomBetween = (min, max, rng) => {
  if (
    !Number.isFinite(min) ||
    !Number.isFinite(max) ||
    min > max
  ) {
    throw new RangeError('Invalid simulation boundaries');
  }

  const randomValue = rng();

  if (
    !Number.isFinite(randomValue) ||
    randomValue < 0 ||
    randomValue >= 1
  ) {
    throw new RangeError('Invalid random number');
  }

  return Number(
    (min + randomValue * (max - min)).toFixed(2)
  );
};

const clamp = (value, min, max) =>
  Math.min(max, Math.max(min, value));

const simulateTelemetry = (asset, rng = Math.random) => {
  if (!asset || typeof asset !== 'object') {
    throw new TypeError('A valid asset is required');
  }

  const validTypes = [
    'solar',
    'battery',
    'transformer',
    'substation',
    'distribution'
  ];

  const validStatuses = [
    'operational',
    'maintenance',
    'fault',
    'offline'
  ];

  if (!validTypes.includes(asset.assetType)) {
    throw new Error('Unknown asset type');
  }

  if (!validStatuses.includes(asset.status)) {
    throw new Error('Unknown asset status');
  }

  if (
    ['solar', 'substation', 'distribution']
      .includes(asset.assetType) &&
    (
      !Number.isFinite(asset.capacityKW) ||
      asset.capacityKW < 0
    )
  ) {
    throw new RangeError('Invalid asset capacity');
  }

  const reading = {
    generationKW: 0,
    consumptionKW: 0,
    batteryPercentage:
      asset.assetType === 'battery'
        ? asset.batteryPercentage ?? null
        : null,
    temperature: null,
    lastReading: new Date()
  };

  if (asset.status !== 'operational') {
    return reading;
  }

  switch (asset.assetType) {
    case 'solar':
      reading.generationKW = randomBetween(
        asset.capacityKW * 0.35,
        asset.capacityKW * 0.95,
        rng
      );

      reading.temperature = randomBetween(
        30, 48, rng
      );
      break;

    case 'battery': {
      const batteryPercentage =
        asset.batteryPercentage ?? 75;

      if (
        !Number.isFinite(batteryPercentage) ||
        batteryPercentage < 0 ||
        batteryPercentage > 100
      ) {
        throw new RangeError('Invalid battery percentage');
      }

      reading.batteryPercentage = Number(
        clamp(
          batteryPercentage +
          randomBetween(-2, 2, rng),
          0,
          100
        ).toFixed(2)
      );

      reading.temperature = randomBetween(
        25, 38, rng
      );
      break;
    }

    case 'transformer':
      reading.temperature = randomBetween(
        45, 75, rng
      );
      break;

    case 'substation':
    case 'distribution':
      reading.consumptionKW = randomBetween(
        asset.capacityKW * 0.4,
        asset.capacityKW * 0.85,
        rng
      );

      reading.temperature = randomBetween(
        30, 50, rng
      );
      break;
  }

  return reading;
};

module.exports = { simulateTelemetry };