import { Link } from "react-router";
import { Brand } from "./Navbar";
import { useAuth } from "../../hooks/useAuth";
export default function Footer(){
    const { user } = useAuth();
    return <footer className="km-foot"><div className="km-frame">
        <Link to="/"><Brand/></Link>
        <Link to={user?"/dashboard":"/login"}>{user?"Dashboard":"Log in"}</Link>
        {!user && <Link to="/register?role=CLIENT&step=form">Register company</Link>}
        <span>© {new Date().getFullYear()} JobTrack AI</span>
    </div></footer>
}
