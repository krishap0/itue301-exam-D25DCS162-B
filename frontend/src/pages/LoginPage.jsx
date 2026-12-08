import {useState} from 'react';
import {useNavigate} from 'react-router-dom';
import {useAuth} from '../context/AuthContext';
const API = import.meta.env.VITE_API_URL;
export default function LoginPage() {
 const [email,setEmail]=useState(''); const [password,setPassword]=useState(''); const [error,setError]=useState('');
 const {login}=useAuth(); const navigate=useNavigate();
 async function submit(e) {
  e.preventDefault(); setError('');
  try { const r=await fetch(`${API}/auth/login`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email,password})});
   const d=await r.json(); if(!r.ok) throw new Error(d.message); login(d); navigate(d.user.role==='doctor'?'/doctor':'/book');
  } catch(err){setError(err.message);}
 }
 return <main><h1>Login to MediSlot</h1><form onSubmit={submit}><input placeholder="Email" type="email" value={email} onChange={e=>setEmail(e.target.value)} required/><input placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} required/><button>Login</button></form>{error&&<p className="error">{error}</p>}<p>New patient? Register using the API endpoint /auth/register or Postman.</p></main>;
}
