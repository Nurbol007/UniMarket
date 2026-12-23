import {Link,NavLink,useLocation} from "react-router-dom";
import {ShoppingBag,Heart,Plus,UserRound,LogOut,LayoutDashboard,Menu,X} from "lucide-react";
import {useState,useEffect} from "react";
import {useAuth} from "../context/AuthContext";
import {useFavorites} from "../context/FavoritesContext";
export function Brand(){return <Link className="brand" to="/"><span className="brand-mark"><ShoppingBag size={23} strokeWidth={2.3}/></span><span>uni<span>market.</span></span></Link>}
export default function Navbar(){
 const {user,logout}=useAuth();const {items}=useFavorites();const [open,setOpen]=useState(false);const location=useLocation();
 useEffect(()=>setOpen(false),[location.pathname]);
 return <header className="site-header"><div className="nav-shell"><Brand/>
 <nav className={"navigation "+(open?"nav-open":"")} aria-label="Main navigation">
 <NavLink to="/" end>Home</NavLink><NavLink to="/catalog">Marketplace</NavLink><NavLink to="/favorites">Saved {user&&items.length>0&&<span className="nav-count">{items.length}</span>}</NavLink>
 {user?.role==="admin"&&<NavLink to="/admin"><LayoutDashboard size={16}/> Admin</NavLink>}
 </nav><div className="nav-actions"><Link className="icon-link nav-heart" to="/favorites" aria-label="Saved listings"><Heart size={22}/></Link>
 {user?<><Link className="account-link" to="/profile"><span className="avatar">{user.name?.slice(0,1).toUpperCase()}</span><span>{user.name}</span></Link><button className="icon-link logout" onClick={logout} title="Sign out" aria-label="Sign out"><LogOut size={20}/></button></>:<Link className="signin" to="/login"><UserRound size={19}/> Sign in</Link>}
 <Link className="primary-button sell-button" to="/create"><Plus size={20}/><span>List an item</span></Link>
 <button aria-label="Toggle navigation" aria-expanded={open} className="icon-link mobile-menu" onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button></div></div></header>
}
