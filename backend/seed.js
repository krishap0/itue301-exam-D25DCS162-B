require('dotenv').config();
const mongoose = require('mongoose');
const Doctor = require('./models/Doctor');
(async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    if (await Doctor.countDocuments() === 0) {
      await Doctor.insertMany([
        {name:'Aarav Shah',specialization:'Cardiology',consultationFee:700,isAvailable:true},
        {name:'Diya Patel',specialization:'Dermatology',consultationFee:500,isAvailable:true},
        {name:'Rohan Mehta',specialization:'Neurology',consultationFee:900,isAvailable:false}
      ]);
      console.log('3 sample doctors inserted');
    } else console.log('Doctors already seeded');
  } catch(e) { console.error(e.message); }
  finally { await mongoose.disconnect(); }
})();
