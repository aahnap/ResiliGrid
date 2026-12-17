const test = require('node:test');
const assert = require('node:assert/strict');

const {
  simulateTelemetry
} = require('../utils/telemetrySimulator');

test('Offline solar asset produces no power', () => {
  const result = simulateTelemetry({
    status: 'offline',
    assetType: 'solar',
    capacityKW: 100
  });

  assert.equal(result.generationKW, 0);
  assert.equal(result.consumptionKW, 0);
  assert.equal(result.temperature, null);
  assert.ok(result.lastReading instanceof Date);
});

test('Solar generation remains within valid boundaries', () => {
  for (let i = 0; i < 100; i++) {
    const result = simulateTelemetry({
      status: 'operational',
      assetType: 'solar',
      capacityKW: 100
    });

    assert.ok(result.generationKW >= 35);
    assert.ok(result.generationKW <= 95);
    assert.ok(result.temperature >= 30);
    assert.ok(result.temperature <= 48);
  }
});

test('Battery percentage cannot exceed 100', () => {
  const result = simulateTelemetry(
    {
      status: 'operational',
      assetType: 'battery',
      batteryPercentage: 99
    },
    () => 0.9999
  );

  assert.equal(result.batteryPercentage, 100);
});

test('Battery percentage cannot fall below zero', () => {
  const result = simulateTelemetry(
    {
      status: 'operational',
      assetType: 'battery',
      batteryPercentage: 1
    },
    () => 0
  );

  assert.equal(result.batteryPercentage, 0);
});

test('Unknown asset type is rejected', () => {
  assert.throws(
    () => simulateTelemetry({
      status: 'operational',
      assetType: 'generator',
      capacityKW: 100
    }),
    /Unknown asset type/
  );
});

test('Null asset is rejected', () => {
  assert.throws(
    () => simulateTelemetry(null),
    /A valid asset is required/
  );
});

test('Negative asset capacity is rejected', () => {
  assert.throws(
    () => simulateTelemetry({
      status: 'operational',
      assetType: 'solar',
      capacityKW: -100
    }),
    /Invalid asset capacity/
  );
});

test('Zero capacity produces zero solar generation', () => {
  const result = simulateTelemetry({
    status: 'operational',
    assetType: 'solar',
    capacityKW: 0
  });

  assert.equal(result.generationKW, 0);
});

test('Substation consumption remains within boundaries', () => {
  for (let i = 0; i < 100; i++) {
    const result = simulateTelemetry({
      status: 'operational',
      assetType: 'substation',
      capacityKW: 100
    });

    assert.ok(result.consumptionKW >= 40);
    assert.ok(result.consumptionKW <= 85);
  }
});

test('Transformer temperature remains within boundaries', () => {
  for (let i = 0; i < 100; i++) {
    const result = simulateTelemetry({
      status: 'operational',
      assetType: 'transformer'
    });

    assert.ok(result.temperature >= 45);
    assert.ok(result.temperature <= 75);
  }
});