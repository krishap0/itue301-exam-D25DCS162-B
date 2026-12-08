const router = require('express').Router();
const NodeCache = require('node-cache');
const Doctor = require('../models/Doctor');
const authGuard = require('../middleware/authGuard');
const authorize = require('../middleware/authorize');
const cache = new NodeCache({ stdTTL: 60 });

router.get('/', async (req,res,next) => {
  try {
    const key = 'doctors:all';
    const cached = cache.get(key);
    if (cached) { res.set('X-Cache','HIT'); return res.json({success:true,doctors:cached}); }
    const doctors = await Doctor.find().sort({name:1});
    cache.set(key, doctors);
    res.set('X-Cache','MISS');
    res.json({success:true,doctors});
  } catch(err) { next(err); }
});
router.patch('/:id', authGuard, authorize('doctor'), async (req,res,next) => {
  try {
    const doctor = await Doctor.findById(req.params.id);
    if (!doctor) return res.status(404).json({success:false,message:'Doctor not found'});
    doctor.isAvailable = !doctor.isAvailable;
    await doctor.save();
    cache.del('doctors:all');
    res.json({success:true,doctor});
  } catch(err) { next(err); }
});
module.exports = router;
