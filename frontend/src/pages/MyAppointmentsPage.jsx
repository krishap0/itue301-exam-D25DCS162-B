import {useEffect,useMemo,useState} from 'react';
import {useNavigate} from 'react-router-dom';
import {useAuth} from '../context/AuthContext';
import AppointmentCard from '../components/AppointmentCard';
const API=import.meta.env.VITE_API_URL;
export default function MyAppointmentsPage(){
 const {token,logout}=useAuth();const navigate=useNavigate();
 const [appointments,setAppointments]=useState([]);const [loading,setLoading]=useState(true);const [error,setError]=useState('');
 const [status,setStatus]=useState('All');const [type,setType]=useState('All');
 useEffect(()=>{let active=true;(async()=>{try{const r=await fetch(`${API}/appointments/my`,{headers:{Authorization:`Bearer ${token}`}});
  if(r.status===401){logout();navigate('/');return;}const d=await r.json();if(!r.ok)throw new Error(d.message);if(active)setAppointments(d.appointments||[]);
 }catch(e){if(active)setError('Unable to load your appointments. Please try again.');}finally{if(active)setLoading(false);}})();return()=>{active=false;};},[token]);
 const filtered=useMemo(()=>appointments.filter(a=>(status==='All'||a.status===status)&&(type==='All'||a.visitType===type)),[appointments,status,type]);
 async function cancel(appointmentNo){const a=appointments.find(x=>x.appointmentNo===appointmentNo);if(!a)return;
  try{const r=await fetch(`${API}/appointments/${a._id}/cancel`,{method:'PATCH',headers:{Authorization:`Bearer ${token}`}});
   const d=await r.json();if(!r.ok)throw new Error(d.message);setAppointments(old=>old.map(x=>x._id===a._id?{...x,...d.appointment}:x));
  }catch(e){setError(e.message);}
 }
 if(loading)return <main>Loading appointments…</main>;
 if(error)return <main className="error">{error}</main>;
 return <main><h1>My Appointments</h1><div className="filters">
 <select value={status} onChange={e=>setStatus(e.target.value)}>{['All','booked','checked-in','in-consultation','completed','cancelled'].map(x=><option key={x}>{x}</option>)}</select>
 <select value={type} onChange={e=>setType(e.target.value)}>{['All','in-person','video'].map(x=><option key={x}>{x}</option>)}</select></div>
 <section className="cards">{filtered.map(a=><AppointmentCard key={a._id} appointmentNo={a.appointmentNo} doctorName={a.doctorId?.name||'Doctor'} date={a.date} timeSlot={a.timeSlot} visitType={a.visitType} status={a.status} fee={a.fee} onCancel={cancel}/>)}</section>
 </main>;
}
