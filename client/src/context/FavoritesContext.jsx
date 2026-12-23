import {createContext,useContext,useEffect,useState,useRef} from "react";
import {useAuth} from "./AuthContext";
import {api} from "../services/api";
const FavoritesContext=createContext(null);
export function FavoritesProvider({children}){
 const {user}=useAuth(), [items,setItems]=useState([]),[loading,setLoading]=useState(false),[error,setError]=useState("");
 const [pending,setPending]=useState([]); const revision=useRef(0);const busy=useRef(new Set());
 async function refresh(){
  const seq=++revision.current;setError("");setItems([]);
  if(!user){setLoading(false);return}
  setLoading(true);
  try{const data=await api.getFavorites();if(seq===revision.current)setItems(data)}
  catch(e){if(seq===revision.current)setError(e.message)}
  finally{if(seq===revision.current)setLoading(false)}
 }
 useEffect(()=>{refresh();return()=>{revision.current++}},[user?.id]);
 async function toggle(product){
  if(!user||busy.current.has(product.id))return;
  const seq=revision.current;
  busy.current.add(product.id);setPending(p=>[...p,product.id]);setError("");
  try{
   const saved=items.some(p=>p.id===product.id);
   if(saved){await api.removeFavorite(product.id);if(seq===revision.current)setItems(p=>p.filter(x=>x.id!==product.id))}
   else{await api.addFavorite(product.id);if(seq===revision.current)setItems(p=>[product,...p.filter(x=>x.id!==product.id)])}
  }catch(e){if(seq===revision.current)setError(e.message)}
  finally{busy.current.delete(product.id);setPending(p=>p.filter(id=>id!==product.id))}
 }
 return <FavoritesContext.Provider value={{items,loading,error,pending,toggle,refresh}}>{children}</FavoritesContext.Provider>
}
export const useFavorites=()=>useContext(FavoritesContext);
