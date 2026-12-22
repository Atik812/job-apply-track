import {useState, useEffect, useRef} from "react";
import {Link} from "react-router";
import {ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play, Plus} from "lucide-react";
import {useAuth} from "../../hooks/useAuth";
import Motion from "./Motion";

const steps=[
    ["Explore roles","Log in to search by location, experience and the way you want to work."],
    ["Apply with a PDF","Choose a role and send your resume. AI compares the skills and projects you list with the job requirements."],
    ["Track every reply","See what’s under review, where you’ve been shortlisted and which applications have a decision."]
] as const;

export default function Home(){
    const {user}=useAuth();
    const [profile,setProfile]=useState(0);
    const [paused,setPaused]=useState(false);
    const [active,setActive]=useState(0);
    const root=useRef<HTMLDivElement>(null);
    const candidate=user?.role==="USER";
    useEffect(()=>{
        const page=root.current!;
        const reveal=new IntersectionObserver(entries=>entries.forEach(e=>{
            if(e.isIntersecting){e.target.classList.add("km-in");reveal.unobserve(e.target)}
        }),{threshold:.12});
        page.querySelectorAll(".km-reveal").forEach(el=>reveal.observe(el));
        const id=location.hash.slice(1);
        if(id==="how-it-works"||id==="employers")document.getElementById(id)?.scrollIntoView();
        return ()=>reveal.disconnect();
    },[]);
    return <div ref={root} className={paused?"km-home km-paused":"km-home"}>
        <section className="km-frame km-hero">
            <div className="km-intro">
                <h1><span><b>Find your</b></span><span><b>fit.<svg aria-hidden="true" viewBox="-50 -50 100 100">
                    {Array.from({length:6},(_,i)=><rect key={i} x="-5.6" y="-48" width="11.2" height="96" transform={`rotate(${i*30})`}/>)}
                </svg></b></span></h1>
                <p>Find roles that fit your skills, apply with your resume and track every application in one place.</p>
                <div className="km-actions">
                    <Link className="km-pill" to={!user||candidate?"/user/jobs":"/dashboard"}>{!user||candidate?"Find jobs":"Dashboard"} <ArrowUpRight/></Link>
                    {!user && <Link to="/register?role=USER&step=form">Create account <ArrowRight size={18}/></Link>}
                    {candidate && <Link to="/user/applications">My applications <ArrowRight size={18}/></Link>}
                </div>
            </div>
            <div className="km-stage">
                <div className="km-art">
                    <Motion key={profile} profile={profile}/>
                </div>
                <div className="km-controls">
                    <small className="km-hint">Sample resumes</small>
                    <button aria-label="Previous sample resume" onClick={()=>setProfile((profile+2)%3)}><ArrowLeft size={18}/></button>
                    <span aria-live="polite">0{profile+1} <span>/ 03</span></span>
                    <button aria-label="Next sample resume" onClick={()=>setProfile((profile+1)%3)}><ArrowRight size={18}/></button>
                    <button className="km-pause" aria-label={paused?"Play motion":"Pause motion"} onClick={()=>setPaused(!paused)}>{paused?<Play size={15}/>:<Pause size={15}/>}</button>
                </div>
            </div>
            <a className="km-scroll" href="#how-it-works"><ArrowDown size={19}/> Scroll to explore</a>
        </section>
        <section id="how-it-works" className="km-dark">
            <div className="km-frame km-guide km-reveal">
                <h2>How it<br/> works<span>.</span></h2>
                <div>{steps.map(([title,body],i)=><div className="km-step" key={title}>
                    <button aria-expanded={i===active} aria-controls={"km-step"+i} onClick={()=>setActive(i===active?-1:i)}>
                        <small>0{i+1}</small>{title}<Plus/>
                    </button>
                    <div id={"km-step"+i} aria-hidden={active!==i}><p>{body}</p></div>
                </div>)}</div>
            </div>
        </section>
        <section id="employers" className="km-frame km-employ km-reveal">
            <div><div className="km-label"><i/> For employers</div>
            <h2>Building a team?</h2>
            <p>Publish a role, compare resume evidence and manage applicants from one dashboard.</p></div>
            <Link className="km-pill" to={user?"/dashboard":"/register?role=CLIENT&step=form"}>{user?"Open dashboard":"Register company"} <ArrowUpRight/></Link>
        </section>
    </div>
}
