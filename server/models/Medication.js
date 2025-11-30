import mongoose from 'mongoose';

const medicationSchema = mongoose.Schema({
  name: { type: String, required: true },
  dosage: { type: String, required: true },
  time: { type: String, required: true },
  taken: { type: Boolean, default: false },
}, { timestamps: true });

const Medication = mongoose.model('Medication', medicationSchema);
export default Medication;