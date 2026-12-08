const events = require('../events/appointmentEvents');
events.on('appointment-booked', async (data) => {
  try {
    console.log(`[REMINDER] start ${new Date().toISOString()} ${data.appointmentNo}`);
    await new Promise(resolve => setTimeout(resolve, 2000));
    console.log(`[REMINDER] done ${new Date().toISOString()} ${data.appointmentNo} SMS simulated`);
  } catch (err) {
    console.error('[REMINDER] listener error:', err.message);
  }
});
