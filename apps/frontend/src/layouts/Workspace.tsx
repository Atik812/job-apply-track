import { Link, NavLink, Outlet, useLocation } from "react-router";
import { LayoutDashboard, BriefcaseBusiness, FileText, Plus, Users, LogOut } from "lucide-react";
import { Brand } from "../components/common/Navbar";
import { useAuth } from "../hooks/useAuth";
import {Celebration, CelebrationContext} from "./Celebration";
import { useEffect, useCallback, useState } from "react";
import {useClientVerification} from "../hooks/useClient";

const menus={
    USER:[["Dashboard","/user/dashboard",LayoutDashboard],["Find jobs","/user/jobs",BriefcaseBusiness],["Applications","/user/applications",FileText]],
    CLIENT:[["Dashboard","/client/dashboard",LayoutDashboard],["My jobs","/client/jobs",BriefcaseBusiness],["Post a job","/client/jobs/create",Plus]],
    ADMIN:[["Dashboard","/admin/dashboard",LayoutDashboard],["Recruiters","/admin/recruiters",Users]]
} as const;
const roles={USER:"Candidate",CLIENT:"Recruiter",ADMIN:"Admin"};
export default function Workspace(){
    const [moment, setMoment] = useState<"submitted" | "published" | null>(null);
    const finish = useCallback(() => setMoment(null), []);
    const {user,logout}=useAuth();
    const {pathname}=useLocation();
    const verification=useClientVerification();
    useEffect(()=>{window.scrollTo(0,0)},[pathname]);
    if(!user)return null;
    const role=user.role;
    const enabled=role!=="CLIENT"||verification.data?.clientProfile.verificationStatus==="VERIFIED";
    return <div className="jt-work" data-role={role}>
        <header className="jt-bar"><div className="jt-width">
            <Link to="/" aria-label="JobTrack AI home"><Brand/></Link>
            <nav aria-label={roles[role]+" navigation"}>
                {menus[role].map(([label,path,Icon],i)=>enabled||!i?<NavLink key={path} to={path} end={path==="/client/jobs"&&pathname.endsWith("/create")}><Icon size={17}/>{label}</NavLink>:null)}
            </nav>
            <div className="jt-person"><span>{user.name.slice(0,1).toUpperCase()}</span>
                <div><strong>{user.name}</strong><small>{roles[role]}</small></div>
                <button type="button" onClick={()=>logout()} title="Log out" aria-label="Log out"><LogOut size={19}/></button>
            </div>
        </div></header>
        <CelebrationContext.Provider value={setMoment}>
            <main className="jt-width jt-main" key={pathname}><Outlet/></main>
            {moment && <Celebration moment={moment} finish={finish}/>}
        </CelebrationContext.Provider>
    </div>
}
