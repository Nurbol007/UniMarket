import {useState} from "react";
import {Link,useLocation,useNavigate} from "react-router-dom";
import {ArrowRight,Eye,EyeOff} from "lucide-react";
import {useAuth} from "../context/AuthContext";
import {ErrorState} from "../components/UI";
import {Brand} from "../components/Navbar";
export default function Login(){
 const {login}=useAuth();const navigate=useNavigate(),location=useLocation();const [email,setEmail]=useState(""),[password,setPassword]=useState(""),[show,setShow]=useState(false),[error,setError]=useState(""),[busy,setBusy]=useState(false);
 async function submit(e){e.preventDefault();setBusy(true);setError("");try{await login(email,password);const from=location.state?.from;navigate(typeof from==="string"&&from.startsWith("/")&&!from.startsWith("//")?from:"/profile",{replace:true})}catch(e){setError(e.message)}finally{setBusy(false)}}
 return <main className="shell auth-layout"><div className="auth-art"><h2>Find more.<br/>Spend less.</h2><p>Join the student marketplace and discover good things on campus.</p></div><form className="auth-form" onSubmit={submit}><Brand/><h1>Welcome back</h1><p className="muted">Sign in to manage your listings and saved items.</p>{error&&<ErrorState message={error}/>}<label className="field-label">Email address<input type="email" autoComplete="email" placeholder="you@example.com" value={email} onChange={e=>setEmail(e.target.value)} required/></label><label className="field-label">Password<div className="password-field"><input type={show?"text":"password"} autoComplete="current-password" value={password} onChange={e=>setPassword(e.target.value)} required placeholder="Your password"/><button type="button" aria-label={show?"Hide password":"Show password"} onClick={()=>setShow(!show)}>{show?<EyeOff size={20}/>:<Eye size={20}/>}</button></div></label><button className="primary-button wide" disabled={busy}>{busy?"Signing in...":"Sign in"} <ArrowRight size={18}/></button><p>New here? <Link className="text-link" to="/register">Create an account</Link></p></form></main>
}
