import {Outlet,useLocation} from "react-router";
import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";
import {Artwork} from "./Artwork";

export default function PublicLayout(){
    const {pathname,search}=useLocation();
    const login=pathname==="/login";
    const register=pathname==="/register";
    const company=new URLSearchParams(search).get("role")==="CLIENT";
    return <div className="jt-public">
        <Navbar/>
        <main>{login||register?<div className="jt-auth km-frame" key={pathname}>
            <aside className="jt-poster" data-company={company}>
                <div>{login?"Your applications":company?"For employers":"For job seekers"}</div>
                <h2>{login?<>Pick up <br/>where you <br/>left off.</>:company?<>Find your <br/>next hire.</>:<>Your next <br/>chapter.</>}</h2>
                <Artwork kind={company?"CLIENT":login?"LOGIN":"REGISTER"}/>
            </aside>
            <div className="jt-form" key={search}><Outlet/></div>
        </div>:<Outlet/>}</main>
        <Footer/>
    </div>
}
