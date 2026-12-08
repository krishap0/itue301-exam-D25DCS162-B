const colors = {booked:'#2563eb','checked-in':'#0f766e','in-consultation':'#ea580c',completed:'#15803d',cancelled:'#64748b'};
export default function AppointmentCard({appointmentNo,doctorName,date,timeSlot,visitType,status,fee,onCancel}) {
 const formatted = date ? new Date(date).toLocaleDateString('en-GB',{timeZone:'UTC'}) : '';
 return <article className="card">
  <h3>{appointmentNo}</h3><p>Doctor: {doctorName}</p><p>Date: {formatted}</p><p>Time: {timeSlot}</p>
  <p>Visit: {visitType} {visitType==='video'&&<b className="video">VIDEO</b>}</p>
  <p>Status: <span className="pill" style={{background:colors[status]||'#64748b'}}>{status}</span></p>
  <p>Fee: ₹{fee}</p>
  {status==='booked'&&<button onClick={()=>onCancel(appointmentNo)}>Cancel</button>}
 </article>;
}
