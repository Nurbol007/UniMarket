import {createContext,useContext,useEffect,useState} from "react";
import {api} from "../services/api";
const AuthContext = createContext(null);
export function AuthProvider({children}) {
  const [user,setUser]=useState(null);
  const [loading,setLoading]=useState(true);
  const [error,setError]=useState("");
  async function restore() {
    setLoading(true);setError("");
    try { if(localStorage.getItem("token")) setUser(await api.getProfile()); }
    catch(e){if(e.status===401 || e.status===404){localStorage.removeItem("token");setUser(null)}else setError(e.message)}
    finally{setLoading(false)}
  }
  useEffect(()=>{restore()},[]);
  async function login(email,password) {
    const data=await api.login({email,password});
    localStorage.setItem("token",data.token);setUser(data.user);setError("");return data;
  }
  function logout(){localStorage.removeItem("token");setUser(null);setError("")}
  return <AuthContext.Provider value={{user,loading,error,restore,login,logout,register:(name,email,password)=>api.register({name,email,password})}}>{children}</AuthContext.Provider>
}
export const useAuth=()=>useContext(AuthContext);
