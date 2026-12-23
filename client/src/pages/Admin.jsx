import {useState} from "react";
import {useFavorites} from "../context/FavoritesContext";
import {api} from "../services/api";
import {Loading,ErrorState,useLoad} from "../components/UI";
import {ListingRow} from "./Profile";
export default function Admin(){
 const {refresh}=useFavorites();
 const {data:products,loading,error,reload}=useLoad(api.getProducts);const users=useLoad(api.getUsers);const [actionError,setActionError]=useState(""),[busy,setBusy]=useState(false);
 async function remove(p){if(!window.confirm("Remove this listing permanently?"))return;setBusy(true);setActionError("");try{await api.deleteProduct(p.id);refresh();reload()}catch(e){setActionError(e.message)}finally{setBusy(false)}}
 return <main className="shell page"><div className="page-heading"><h1>Admin dashboard</h1><p>Manage marketplace listings and view registered members.</p></div><div className="stats-grid"><div className="panel stat"><strong>{products?.length??"—"}</strong><span>Total listings</span></div><div className="panel stat"><strong>{users.data?.length??"—"}</strong><span>Registered accounts</span></div><div className="panel stat"><strong>{products?products.filter(p=>p.status==="available").length:"—"}</strong><span>Active listings</span></div></div><div className="section-title"><h2>Marketplace listings</h2></div>{actionError&&<ErrorState message={actionError}/>} {loading?<Loading/>:error?<ErrorState message={error} retry={reload}/>:<div className="panel listings-table">{products?.map(p=><ListingRow key={p.id} product={p} onDelete={remove} busy={busy}/>)}</div>}<div className="section-title"><h2>Registered users</h2></div>{users.loading?<Loading/>:users.error?<ErrorState message={users.error} retry={users.reload}/>:<div className="panel table-scroll"><table><thead><tr><th>Name</th><th>Email</th><th>Role</th></tr></thead><tbody>{users.data?.map(u=><tr key={u.id}><td>{u.name}</td><td>{u.email}</td><td>{u.role}</td></tr>)}</tbody></table></div>}</main>
}
