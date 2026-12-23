import {Heart} from "lucide-react";
import {useFavorites} from "../context/FavoritesContext";
import {ProductCard,Loading,ErrorState,Empty} from "../components/UI";
export default function Favorites(){
 const {items,loading,error,refresh}=useFavorites();
 return <main className="shell page"><div className="page-heading"><h1>Saved listings</h1><p>Keep track of the items you love. Your favorites are saved to your account.</p></div>{error&&<ErrorState message={error} retry={refresh}/>} {loading?<Loading/>:items.length?<div className="product-grid">{items.map(p=><ProductCard key={p.id} product={p}/>)}</div>:!error&&<Empty title="No saved items yet" description="Tap the heart on any listing to save it here." icon={Heart}/>}</main>
}
