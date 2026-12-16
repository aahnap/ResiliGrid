
const mongoose = require('mongoose');

const materialSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  requiredQuantity: {
    type: Number,
    required: true,
    min: 0,
    default: 0
  },
  availableQuantity: {
    type: Number,
    required: true,
    min: 0,
    default: 0
  },
  unit: {
    type: String,
    enum: ['kg', 'm', 'units', 'liters'],
    default: 'units'
  },
  costPerUnit: {
    type: Number,
    required: true,
    min: 0,
    default: 0
  }
});

const projectSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    default: ''
  },
  location: {
    type: String,
    required: true,
    trim: true
  },
  infrastructureType: {
    type: String,
    enum: [
      'transmission',
      'distribution',
      'substation',
      'generation'
    ],
    required: true
  },
  status: {
    type: String,
    enum: ['planning', 'active', 'completed', 'on-hold'],
    default: 'planning'
  },
  priority: {
    type: String,
    enum: ['low', 'medium', 'high', 'critical'],
    default: 'medium'
  },
  startDate: {
    type: Date
  },
  deadline: {
    type: Date,
    validate: {
      validator: function (value) {
        return !value || !this.startDate ||
          value >= this.startDate;
      },
      message: 'Deadline cannot be before the start date'
    }
  },
  totalBudget: {
    type: Number,
    required: true,
    min: 0
  },
  spentAmount: {
    type: Number,
    min: 0,
    default: 0
  },
  materials: {
    type: [materialSchema],
    default: []
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Project', projectSchema);
