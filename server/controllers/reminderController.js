import Medication from '../models/Medication.js';
import HealthMetric from '../models/HealthMetric.js';

// --- Medication Logic ---
export const getMedications = async (req, res) => {
  try {
    const meds = await Medication.find();
    res.json(meds);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const addMedication = async (req, res) => {
  const { name, dosage, time } = req.body;
  try {
    const med = new Medication({ name, dosage, time });
    const createdMed = await med.save();
    res.status(201).json(createdMed);
  } catch (error) {
    res.status(400).json({ message: 'Invalid Medication Data' });
  }
};

export const deleteMedication = async (req, res) => {
  try {
    const med = await Medication.findById(req.params.id);
    if (med) {
      await med.deleteOne();
      res.json({ message: 'Medication removed' });
    } else {
      res.status(404).json({ message: 'Medication not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const toggleTaken = async (req, res) => {
  try {
    const med = await Medication.findById(req.params.id);
    if (med) {
      med.taken = !med.taken;
      const updatedMed = await med.save();
      res.json(updatedMed);
    } else {
      res.status(404).json({ message: 'Medication not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// --- Health Metric Logic ---
export const getMetrics = async (req, res) => {
  try {
    // Sort by date ascending so graph looks right
    const metrics = await HealthMetric.find().sort({ date: 1 });
    res.json(metrics);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const addMetric = async (req, res) => {
  const { date, bp_sys, bp_dia, sugar } = req.body;
  try {
    const metric = new HealthMetric({ date, bp_sys, bp_dia, sugar });
    const createdMetric = await metric.save();
    res.status(201).json(createdMetric);
  } catch (error) {
    res.status(400).json({ message: 'Invalid Health Data' });
  }
};