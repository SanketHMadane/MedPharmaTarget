/**
 * Doctor.js - Mongoose Model Schema
 * 
 * PharmaTarget Command Center: Intelligent Sales Optimizer
 * Schema for physician prescribers matching CMS Medicare Part D dataset specifications.
 */

const mongoose = require('mongoose');

const DoctorSchema = new mongoose.Schema(
  {
    npi: {
      type: String,
      required: [true, 'NPI is required'],
      unique: true,
      trim: true,
      index: true,
    },
    doctor_name: {
      type: String,
      required: [true, 'Doctor name is required'],
      trim: true,
    },
    specialty: {
      type: String,
      required: [true, 'Specialty is required'],
      trim: true,
      index: true,
    },
    city: {
      type: String,
      required: [true, 'City is required'],
      trim: true,
    },
    state: {
      type: String,
      required: [true, 'State is required'],
      trim: true,
      index: true,
    },
    total_prescriptions: {
      type: Number,
      required: [true, 'Total prescriptions volume is required'],
      min: [0, 'Prescriptions count cannot be negative'],
    },
    total_drug_cost: {
      type: Number,
      required: [true, 'Total drug cost is required'],
      min: [0, 'Drug cost cannot be negative'],
    },
    primary_drug_class: {
      type: String,
      default: 'Specialty Therapeutic Class',
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Doctor', DoctorSchema);
