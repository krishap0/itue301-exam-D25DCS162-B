import {Link} from 'react-router-dom';
import {useAuth} from '../context/AuthContext';
export default function NavBar() {
 const {token,role,logout} = useAuth();
 return <nav><b>MediSlot</b>{token && <><Link to="/book">Book</Link><Link to="/my-appointments">My Appointments</Link>{role==='doctor'&&<Link to="/doctor">Doctor Panel</Link>}<button onClick={logout}>Logout</button></>}</nav>;
}
