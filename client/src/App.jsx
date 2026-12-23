import {BrowserRouter,Routes,Route,Navigate,useLocation} from "react-router-dom";
import {useEffect} from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import {AuthProvider,useAuth} from "./context/AuthContext";
import {FavoritesProvider,useFavorites} from "./context/FavoritesContext";
import {Loading,ErrorState,Empty} from "./components/UI";
import Home from "./pages/Home";
import Catalog from "./pages/Catalog";
import ProductDetails from "./pages/ProductDetails";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Favorites from "./pages/Favorites";
import Profile from "./pages/Profile";
import CreateProduct from "./pages/CreateProduct";
import EditProduct from "./pages/EditProduct";
import Admin from "./pages/Admin";
import "./App.css";
function Protected({children,admin=false}){
 const {user,loading,error,restore}=useAuth(),location=useLocation();
 if(loading)return <main className="shell page"><Loading/></main>;
 if(error&&!user)return <main className="shell page"><ErrorState message={error} retry={restore}/></main>;
 if(!user)return <Navigate to="/login" state={{from:location.pathname+location.search}} replace/>;
 if(admin&&user.role!=="admin")return <main className="shell page"><Empty title="Access denied" description="This page is available only to administrators." action="/profile" actionText="My account"/></main>;
 return children
}
function Layout(){
 const location=useLocation();const favorites=useFavorites();
 useEffect(()=>{window.scrollTo(0,0)},[location.pathname]);
 return <><Navbar/>{favorites.error&&location.pathname!=="/favorites"&&<div className="shell toast-area"><ErrorState message={favorites.error} retry={favorites.refresh}/></div>}<div className="main-content"><Routes><Route path="/" element={<Home/>}/><Route path="/catalog" element={<Catalog/>}/><Route path="/products/:id" element={<ProductDetails/>}/><Route path="/login" element={<Login/>}/><Route path="/register" element={<Register/>}/><Route path="/favorites" element={<Protected><Favorites/></Protected>}/><Route path="/profile" element={<Protected><Profile/></Protected>}/><Route path="/create" element={<Protected><CreateProduct/></Protected>}/><Route path="/edit/:id" element={<Protected><EditProduct/></Protected>}/><Route path="/admin" element={<Protected admin><Admin/></Protected>}/><Route path="*" element={<main className="shell page"><Empty title="Page not found" description="This page may have moved." action="/" actionText="Go home"/></main>}/></Routes></div><Footer/></>
}
export default function App(){return <BrowserRouter><AuthProvider><FavoritesProvider><Layout/></FavoritesProvider></AuthProvider></BrowserRouter>}
