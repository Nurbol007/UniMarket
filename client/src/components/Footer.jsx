import {Link} from "react-router-dom";
import {Brand} from "./Navbar";
export default function Footer(){return <footer className="site-footer"><div className="shell footer-inner"><div><Brand/><p>Give good things a second life.</p><p>Student marketplace · Almaty, Kazakhstan</p></div><div className="footer-links"><Link to="/catalog">Browse items</Link><Link to="/create">Sell an item</Link><Link to="/favorites">Saved items</Link><Link to="/profile">My account</Link></div><div className="footer-note">A student project by Pernekhan Nurbol<br/>Satbayev University · 2026</div></div></footer>}
