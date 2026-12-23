import {Link,useParams} from "react-router-dom";
import {ArrowLeft,MapPin,Mail,MessageCircle,Edit3,Package,Copy,Check} from "lucide-react";
import {useState} from "react";
import {api} from "../services/api";
import {useAuth} from "../context/AuthContext";
import {ProductPhoto,FavoriteButton,money,Loading,ErrorState,useLoad} from "../components/UI";
export default function ProductDetails(){
 const {id}=useParams();const {user}=useAuth();const {data:p,loading,error,reload}=useLoad(()=>api.getProduct(id),[id]);const [copied,setCopied]=useState(false);
 if(loading)return <main className="shell page"><Loading/></main>;
 if(error)return <main className="shell page"><Link className="text-link" to="/catalog"><ArrowLeft size={18}/> Back to marketplace</Link><ErrorState message={error} retry={reload}/></main>;
 if(!p)return null;
 const owner=user&&(user.id===p.user_id||user.role==="admin");
 return <main className="shell page"><div className="breadcrumbs"><Link to="/">Home</Link><span>/</span><Link to="/catalog">Marketplace</Link><span>/</span>{p.title}</div><div className="details-layout"><div className="details-media"><ProductPhoto product={p} className="detail-photo"/><FavoriteButton product={p}/><span className="condition">{p.status==="sold"?"Sold":p.condition==="new"?"New":"Pre-owned"}</span></div><div className="details-info"><span className="mini-label">{p.category}</span><h1>{p.title}</h1><strong className="detail-price">{money(p.price)}</strong><div className="detail-meta"><span><Package size={17}/> {p.condition==="new"?"New":"Pre-owned"}</span><span><MapPin size={17}/> Almaty</span></div><h2>About this item</h2>{p.seller_name==="UniMarket Demo"&&!p.image_url&&<p className="safety-note">Demo listing · illustrative AI-generated photo</p>}<p className="description">{p.description}</p><div className="seller-panel"><span className="avatar large">{p.seller_name?.slice(0,1)||"U"}</span><div><span className="muted">Listed by</span><strong>{p.seller_name}</strong></div></div>{p.status==="sold"?<p className="notice">This listing has been sold.</p>:p.contact?<div className="contact-panel"><h3><MessageCircle size={18}/> Contact seller</h3><p>{p.contact}</p><button className="secondary-button" onClick={async()=>{try{await navigator.clipboard.writeText(p.contact);setCopied(true)}catch{setCopied(false)}}}>{copied?<Check size={17}/>:<Copy size={17}/>} {copied?"Copied":"Copy contact"}</button></div>:<p className="notice">No contact details added for this listing.</p>}{owner&&<Link className="primary-button" to={"/edit/"+p.id}><Edit3 size={18}/> Edit listing</Link>}<p className="safety-note">Meet in a public place on campus and inspect the item before paying. UniMarket does not process payments.</p></div></div></main>
}
