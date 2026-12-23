import {useState} from "react";
import {Link,useNavigate} from "react-router-dom";
import {ArrowUpRight,ArrowRight,Laptop,BookOpen,Calculator,Shirt,Backpack,Lamp,Recycle,MapPin,HeartHandshake,ShoppingBag} from "lucide-react";
import {ProductCard,Loading,ErrorState,Empty,useLoad,SearchBox,Campus} from "../components/UI";
import {api} from "../services/api";
const categories=[["Electronics",Laptop],["Books",BookOpen],["Education",Calculator],["Clothing",Shirt],["Accessories",Backpack],["Dormitory",Lamp]];
export default function Home(){
 const {data,loading,error,reload}=useLoad(api.getProducts);const [search,setSearch]=useState("");const navigate=useNavigate();
 const products=(data||[]).filter(p=>p.status!=="sold");
 return <main className="shell home">
 <section className="hero"><div className="hero-copy"><Campus/><h1>Good finds.<br/>Better <em>student life.</em></h1><p>Discover affordable essentials from fellow students. Buy what you need, sell what you don't.</p><SearchBox value={search} onChange={setSearch} onSubmit={()=>navigate("/catalog?q="+encodeURIComponent(search))}/><div className="hero-actions"><Link to="/catalog" className="hero-link">Explore marketplace <ArrowRight size={19}/></Link><span>·</span><Link to="/create" className="hero-link quiet">Start selling</Link></div></div><div className="hero-visual" role="img" aria-label="Students sharing campus essentials"><div className="hero-image-caption"><Recycle size={22}/><span>Buy local. Reuse more.</span></div></div></section>
 <div className="benefit-strip"><div><HeartHandshake size={21}/><span>Student-to-student</span></div><div><MapPin size={21}/><span>Meet on campus</span></div><div><Recycle size={21}/><span>Give items a second life</span></div></div>
 <section className="home-section"><div className="section-title"><div><h2>Find your essentials</h2><p>Browse by category</p></div><Link to="/catalog" className="text-link">All categories <ArrowRight size={18}/></Link></div><div className="category-grid">{categories.map(([name,Icon],i)=><Link key={name} to={"/catalog?category="+name} className={"category-tile tone-"+i}><span className="category-icon"><Icon size={30} strokeWidth={1.6}/></span><span>{name}</span><ArrowUpRight size={16} className="category-arrow"/></Link>)}</div></section>
 <section className="home-section listings-section"><div className="section-title"><div><h2>Fresh on the market</h2><p>{data?products.length+" active listings":"Find great campus finds"}</p></div><Link to="/catalog" className="secondary-button">View all <ArrowRight size={18}/></Link></div>{loading?<Loading label="Finding listings..."/>:error?<ErrorState message={error} retry={reload}/>:products.length?<div className="product-grid">{products.slice(0,8).map(p=><ProductCard key={p.id} product={p}/>)}</div>:<Empty title="No active listings" description="Be the first to post something." action="/create" actionText="List an item"/>}</section>
 <section className="sell-banner"><div className="sell-illustration"><ShoppingBag size={52} strokeWidth={1.45}/></div><div><h2>Something you no longer use?</h2><p>Turn unused essentials into someone else's next great find.</p></div><Link to="/create" className="primary-button">Create a listing <ArrowRight size={18}/></Link></section>
 </main>
}
