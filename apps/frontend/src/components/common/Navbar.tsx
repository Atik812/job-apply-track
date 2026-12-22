import { useState } from "react";
import { Link } from "react-router";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { useAuth } from "../../hooks/useAuth";
import "../../pages/public/home.css";

export function Brand(){
    return <span className="km-brand">
        <svg aria-hidden="true" width="43" height="43" viewBox="0 0 48 48" fill="#234eff">
            <path d="M1 33 11 23h12L7 39H1z"/><path d="M5 43l21-21H13L24 11h21L13 43z"/><path d="M24 43 46 21v13l-9 9z"/>
        </svg>
        JobTrack<span>AI</span>
    </span>
}

export default function Navbar(){
    const [open,setOpen]=useState(false);
    const {user}=useAuth();
    const close=()=>setOpen(false);
    return <header className="km-header" onKeyDown={e=>{if(e.key==="Escape")close()}}>
        <nav className="km-frame">
            <Link to="/" onClick={close}><Brand/></Link>
            <button className="km-menu" aria-expanded={open} aria-controls="km-nav" onClick={()=>setOpen(!open)} aria-label="Toggle navigation">{open?<X/>:<Menu/>}</button>
            <div id="km-nav" className={open?"is-open":""} onClick={close}>
                <a href="/#how-it-works">How it works</a>
                {!user && <a href="/#employers">For employers</a>}
                {user?.role==="USER" && <Link to="/user/jobs">Find jobs</Link>}
                {!user && <Link className="km-login" to="/login">Log in</Link>}
                <Link className="km-pill" to={user?"/dashboard":"/register"}>{user?"Dashboard":"Sign up"}<ArrowUpRight size={18}/></Link>
            </div>
        </nav>
    </header>
}
