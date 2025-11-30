import mongoose from 'mongoose';

const healthMetricSchema = mongoose.Schema({
  date: { type: String, required: true }, // Format YYYY-MM-DD
  bp_sys: { type: Number, required: true },
  bp_dia: { type: Number, required: true },
  sugar: { type: Number, required: true },
}, { timestamps: true });

const HealthMetric = mongoose.model('HealthMetric', healthMetricSchema);
export default HealthMetric;