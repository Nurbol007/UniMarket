import {useState} from "react";
import {Link,useNavigate} from "react-router-dom";
import {ArrowRight} from "lucide-react";
import {useAuth} from "../context/AuthContext";
import {ErrorState} from "../components/UI";
import {Brand} from "../components/Navbar";
export default function Register(){
 const {register,login}=useAuth(),navigate=useNavigate();const [form,setForm]=useState({name:"",email:"",password:""}),[busy,setBusy]=useState(false),[error,setError]=useState("");
 const change=e=>setForm({...form,[e.target.name]:e.target.value});
 async function submit(e){e.preventDefault();setBusy(true);setError("");try{await register(form.name,form.email,form.password);try{await login(form.email,form.password);navigate("/profile",{replace:true})}catch{navigate("/login",{replace:true})}}catch(e){setError(e.message)}finally{setBusy(false)}}
 return <main className="shell auth-layout"><div className="auth-art"><h2>A little less new.<br/>A lot more value.</h2><p>Make your campus essentials go further.</p></div><form className="auth-form" onSubmit={submit}><Brand/><h1>Join UniMarket</h1><p className="muted">Create your account to buy, sell and save listings.</p>{error&&<ErrorState message={error}/>}<label className="field-label">Full name<input name="name" autoComplete="name" value={form.name} onChange={change} required maxLength={100} placeholder="Your name"/></label><label className="field-label">Email<input name="email" type="email" autoComplete="email" value={form.email} onChange={change} required placeholder="you@example.com"/></label><label className="field-label">Password<input name="password" type="password" autoComplete="new-password" minLength={8} value={form.password} onChange={change} required placeholder="At least 8 characters"/></label><button className="primary-button wide" disabled={busy}>{busy?"Creating account...":"Create account"} <ArrowRight size={18}/></button><p>Already registered? <Link className="text-link" to="/login">Sign in</Link></p></form></main>
}
