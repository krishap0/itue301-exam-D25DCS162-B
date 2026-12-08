const router = require('express').Router();
const mongoose = require('mongoose');
const Appointment = require('../models/Appointment');
const Doctor = require('../models/Doctor');
const authGuard = require('../middleware/authGuard');
const authorize = require('../middleware/authorize');
const validateAppointment = require('../middleware/validateAppointment');
const events = require('../events/appointmentEvents');

router.post('/', authGuard, authorize('patient'), validateAppointment, async (req,res,next) => {
  try {
    const {doctorId,timeSlot,visitType} = req.body;
    const doctor = await Doctor.findById(doctorId);
    if (!doctor || !doctor.isAvailable) return res.status(400).json({success:false,message:'Doctor does not exist or is unavailable'});
    const clash = await Appointment.findOne({doctorId,date:req.bookingDate,timeSlot,status:{$ne:'cancelled'}});
    if (clash) return res.status(409).json({success:false,message:'This doctor and time slot are already booked'});
    const fee = Math.round(doctor.consultationFee * (visitType === 'video' ? 0.8 : 1));
    const appointmentNo = `MS${Date.now()}${Math.floor(100 + Math.random()*900)}`;
    const appointment = await Appointment.create({
      appointmentNo, patientId:req.user.id, doctorId, date:req.bookingDate, timeSlot, visitType, fee
    });
    events.emit('appointment-booked', {appointmentNo,doctorName:doctor.name,date:req.bookingDate,timeSlot});
    res.status(201).json({success:true,message:'Appointment booked',appointment});
  } catch(err) { next(err); }
});
router.get('/my', authGuard, authorize('patient'), async (req,res,next) => {
  try {
    const appointments = await Appointment.find({patientId:req.user.id})
      .populate('doctorId','name specialization').sort({date:-1});
    res.json({success:true,appointments});
  } catch(err) { next(err); }
});
router.patch('/:id/cancel', authGuard, async (req,res,next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({success:false,message:'Invalid appointment id'});
    const appointment = await Appointment.findById(req.params.id);
    if (!appointment) return res.status(404).json({success:false,message:'Appointment not found'});
    if (String(appointment.patientId) !== req.user.id) return res.status(403).json({success:false,message:'Not your appointment'});
    if (appointment.status !== 'booked') return res.status(400).json({success:false,message:'Only booked appointments can be cancelled'});
    appointment.status = 'cancelled';
    await appointment.save();
    res.json({success:true,appointment});
  } catch(err) { next(err); }
});
router.patch('/:id/status', authGuard, authorize('doctor'), async (req,res,next) => {
  try {
    const order = ['booked','checked-in','in-consultation','completed'];
    const appointment = await Appointment.findById(req.params.id);
    if (!appointment) return res.status(404).json({success:false,message:'Appointment not found'});
    const current = order.indexOf(appointment.status);
    if (current < 0 || req.body.status !== order[current+1]) return res.status(400).json({success:false,message:'Status must move exactly one step forward'});
    appointment.status = req.body.status;
    await appointment.save();
    res.json({success:true,appointment});
  } catch(err) { next(err); }
});
module.exports = router;
