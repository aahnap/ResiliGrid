const mongoose = require('mongoose');

const assetSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },

    location: {
      type: String,
      required: true,
      trim: true
    },

    assetType: {
      type: String,
      required: true,
      enum: [
        'solar',
        'battery',
        'transformer',
        'substation',
        'distribution'
      ]
    },

    status: {
      type: String,
      enum: [
        'operational',
        'maintenance',
        'fault',
        'offline'
      ],
      default: 'operational'
    },

    capacityKW: {
      type: Number,
      min: 0,
      default: 0
    },

    generationKW: {
      type: Number,
      min: 0,
      default: 0
    },

    consumptionKW: {
      type: Number,
      min: 0,
      default: 0
    },

    batteryPercentage: {
      type: Number,
      min: 0,
      max: 100,
      default: null
    },

    temperature: {
      type: Number,
      default: null
    },

    simulated: {
      type: Boolean,
      default: true
    },

    lastReading: {
      type: Date,
      default: Date.now
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model('Asset', assetSchema);