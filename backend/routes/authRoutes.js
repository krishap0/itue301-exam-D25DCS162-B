const router = require('express').Router();
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

router.post('/register', async (req, res, next) => {
  try {
    const { name, email, password, phone } = req.body;
    if (!name || !email || !password || !phone) return res.status(400).json({success:false,message:'All fields are required'});
    const hash = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, password: hash, phone, role: 'patient' });
    res.status(201).json({success:true, user:{id:user._id,name:user.name,email:user.email,role:user.role}});
  } catch (err) { next(err); }
});
router.post('/login', async (req, res, next) => {
  try {
    const user = await User.findOne({email: String(req.body.email || '').toLowerCase()}).select('+password');
    if (!user || !(await bcrypt.compare(req.body.password || '', user.password))) {
      return res.status(401).json({success:false,message:'Invalid email or password'});
    }
    const token = jwt.sign({id:user._id,role:user.role}, process.env.JWT_SECRET, {expiresIn:'1h'});
    res.json({success:true,token,user:{id:user._id,name:user.name,email:user.email,role:user.role}});
  } catch (err) { next(err); }
});
module.exports = router;
