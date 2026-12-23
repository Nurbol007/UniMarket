import {Link,useNavigate,useLocation} from "react-router-dom";
import {ArrowRight,Heart,Package,TriangleAlert,Search,ShoppingBag,MapPin,RefreshCw} from "lucide-react";
import {useAuth} from "../context/AuthContext";
import {useFavorites} from "../context/FavoritesContext";
import {useEffect,useState} from "react";

export const money=value=>new Intl.NumberFormat("kk-KZ",{maximumFractionDigits:2}).format(Number(value))+" ₸";
export const categoryNames=["Electronics","Books","Education","Clothing","Accessories","Dormitory"];
const atlas={
 "Engineering Drawing Kit":[0,0],"Student Backpack":[1,0],"Python Programming Book":[2,0],
 "Lenovo ThinkPad T480":[0,1],"Casio FX-991ES":[1,1],"Apple AirPods 2":[2,1],
 "Nike Hoodie":[0,2],"Logitech Mouse":[1,2],"Calculus Book":[2,2],
 "Desk Lamp":[0,3],"iPhone 13":[1,3]
};
export function ProductPhoto({product,className=""}){
 const [failed,setFailed]=useState(false);
 useEffect(()=>setFailed(false),[product.image_url]);
 const tile=atlas[product.title];
 const demo=product.seller_name==="UniMarket Demo";
 if(product.image_url&&!failed)return <div className={"product-photo "+className}><img src={product.image_url} alt={product.title} loading="lazy" onError={()=>setFailed(true)}/></div>;
 if(tile&&demo)return <div role="img" aria-label={"Illustrative image of "+product.title} className={"product-photo atlas-photo "+className} style={{backgroundPosition:(tile[0]*50)+"% "+(tile[1]*100/3)+"%"}}/>;
 return <div className={"product-photo no-photo "+className}><Package size={46} strokeWidth={1.3}/><span>No photo yet</span></div>
}
export function FavoriteButton({product}){
 const {user}=useAuth();const {items,toggle,pending,loading}=useFavorites();const navigate=useNavigate(),location=useLocation();
 const saved=!!user&&items.some(p=>p.id===product.id);
 return <button className={"favorite-button "+(saved?"saved":"")} title={saved?"Remove from saved":"Save listing"} aria-label={saved?"Remove from saved":"Save listing"} aria-pressed={saved} disabled={!!user&&(loading||pending.includes(product.id))} onClick={()=>user?toggle(product):navigate("/login",{state:{from:location.pathname+location.search}})}><Heart size={20} fill={saved?"currentColor":"none"}/></button>
}
export function ProductCard({product}){
 return <article className="product-card">
  <div className="card-media"><Link to={"/products/"+product.id} aria-label={"View "+product.title}><ProductPhoto product={product}/></Link><span className={"condition "+(product.status==="sold"?"sold":"")}>{product.status==="sold"?"Sold":product.condition==="new"?"New":"Pre-owned"}</span><FavoriteButton product={product}/></div>
  <Link className="card-body" to={"/products/"+product.id}><span className="mini-label">{product.category}{product.seller_name==="UniMarket Demo"?" · Demo":""}</span><h3>{product.title}</h3><strong>{money(product.price)}</strong><div className="card-seller"><span className="avatar tiny">{product.seller_name?.slice(0,1).toUpperCase()||"U"}</span><span>{product.seller_name||"Student seller"}</span><ArrowRight size={16}/></div></Link>
 </article>
}
export function Loading({label="Loading..."}){return <div className="loading-state" role="status"><span className="spinner"/>{label}</div>}
export function ErrorState({message,retry}){return <div className="error-state" role="alert"><TriangleAlert size={20}/><span>{message}</span>{retry&&<button className="secondary-button small" onClick={retry}><RefreshCw size={15}/> Retry</button>}</div>}
export function Empty({title="Nothing here yet",description,action="/catalog",actionText="Browse marketplace",icon:Icon=ShoppingBag}){return <div className="empty-state"><Icon size={38} strokeWidth={1.4}/><h2>{title}</h2><p>{description}</p>{action&&<Link className="primary-button" to={action}>{actionText}<ArrowRight size={17}/></Link>}</div>}
export function useLoad(loader,deps=[]){
 const [data,setData]=useState(null),[loading,setLoading]=useState(true),[error,setError]=useState(""),[attempt,setAttempt]=useState(0);
 useEffect(()=>{let active=true;setLoading(true);setError("");setData(null);Promise.resolve().then(loader).then(v=>{if(active)setData(v)}).catch(e=>{if(active)setError(e.message)}).finally(()=>{if(active)setLoading(false)});return()=>{active=false}},[...deps,attempt])
 return {data,loading,error,reload:()=>setAttempt(x=>x+1)}
}
export function SearchBox({value,onChange,onSubmit,placeholder="Search laptops, books, more..."}){
 return <form className="search-box" onSubmit={e=>{e.preventDefault();onSubmit?.()}}><Search size={21}/><input aria-label="Search marketplace" value={value} onChange={e=>onChange(e.target.value)} placeholder={placeholder}/><button className="primary-button" type="submit">Search</button></form>
}
export function Campus(){return <span className="campus"><MapPin size={15}/> Satbayev University · Almaty</span>}
