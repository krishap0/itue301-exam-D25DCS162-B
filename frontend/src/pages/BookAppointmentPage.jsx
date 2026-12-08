import {useEffect,useState} from 'react';
import {useAuth} from '../context/AuthContext';
const API=import.meta.env.VITE_API_URL;
const slots=['09:00','09:30','10:00','10:30','11:00','11:30','12:00','12:30'];
export default function BookAppointmentPage() {
 const {token}=useAuth(); const [doctors,setDoctors]=useState([]); const [doctorId,setDoctorId]=useState('');
 const [date,setDate]=useState(''); const [timeSlot,setTimeSlot]=useState('09:00'); const [visitType,setVisitType]=useState('in-person'); const [message,setMessage]=useState(''); const [loading,setLoading]=useState(true);
 useEffect(()=>{fetch(`${API}/doctors`).then(r=>r.json()).then(d=>setDoctors(d.doctors||[])).catch(()=>setMessage('Unable to load doctors')).finally(()=>setLoading(false));},[]);
 const selected=doctors.find(d=>d._id===doctorId);
 const payableFee=selected?Math.round(selected.consultationFee*(visitType==='video'?0.8:1)):0;
 async function submit(e){e.preventDefault();setMessage('');try{
  const r=await fetch(`${API}/appointments`,{method:'POST',headers:{'Content-Type':'application/json',Authorization:`Bearer ${token}`},body:JSON.stringify({doctorId,date,timeSlot,visitType})});
  const d=await r.json();if(!r.ok)throw new Error(d.message);setMessage(`Booked successfully! Appointment No: ${d.appointment.appointmentNo}`);
 }catch(err){setMessage(err.message);}}
 return <main><h1>Book Appointment</h1>{loading?<p>Loading doctors…</p>:<form onSubmit={submit}>
  <label>Doctor<select required value={doctorId} onChange={e=>setDoctorId(e.target.value)}><option value="">Select doctor</option>{doctors.map(d=><option key={d._id} value={d._id} disabled={!d.isAvailable}>{d.name} – {d.specialization} – ₹{d.consultationFee} {d.isAvailable?'':'(Unavailable)'}</option>)}</select></label>
  <label>Date<input type="date" required min={new Date().toISOString().slice(0,10)} value={date} onChange={e=>setDate(e.target.value)}/></label>
  <label>Time slot<select value={timeSlot} onChange={e=>setTimeSlot(e.target.value)}>{slots.map(s=><option key={s}>{s}</option>)}</select></label>
  <label>Visit type<select value={visitType} onChange={e=>setVisitType(e.target.value)}><option value="in-person">In-person</option><option value="video">Video</option></select></label>
  <h3>Payable fee: ₹{payableFee}</h3><button disabled={!selected||!selected.isAvailable}>Book Appointment</button>
 </form>}{message&&<p>{message}</p>}</main>;
}
