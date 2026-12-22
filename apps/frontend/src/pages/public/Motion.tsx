import type { PointerEvent } from "react";
import { Check, FileText, Sparkles, BriefcaseBusiness, Layers, FolderOpen } from "lucide-react";

const samples = [
    {name:"BotxSatan",role:"Frontend Developer",skills:["React","TypeScript","CSS"],company:"Orbit Studio",project:"Real-time chat app",color:"#ffd177"},
    {name:"Mira Rao",role:"Product Designer",skills:["Figma","Prototyping","UI"],company:"Fieldwork",project:"Travel booking app",color:"#ffc5aa"},
    {name:"Ravi Das",role:"Data Analyst",skills:["SQL","Excel","Power BI"],company:"North Labs",project:"Sales dashboard",color:"#9be4ca"}
];

function Portrait({id}:{id:number}){
    return <svg viewBox="0 0 100 100" aria-hidden="true">
        {id===1 && <path d="M17 86Q11 53 26 26C34 6 75 7 79 35L86 86Z" fill="#171819"/>}
        <path d="M7 105Q9 80 41 74L42 61 61 59 63 74Q94 79 97 105" fill="#fff7ed" stroke="#171819" strokeWidth="2"/>
        <path d="M42 66 61 58 62 74Q51 74 42 66" fill="#171819"/>
        <path d="M30 44C26 11 76 10 73 43L72 54C72 78 41 79 34 58C24 61 20 40 30 44Z" fill="#fff7ed" stroke="#171819" strokeWidth="2"/>
        <path d="M42 42q5-4 10-1m10-1q4-2 8 1M58 47l2 8-4 1m-6 5q5 5 12 0M29 49l3 3" fill="none" stroke="#171819" strokeWidth="2" strokeLinecap="round"/>
        <path d="M7 105Q9 83 39 74Q50 90 65 74Q93 80 97 105" fill="#1a1b1d"/>
        <ellipse cx="47" cy="47" rx="1.8" ry="2.6"/><ellipse cx="66" cy="47" rx="1.8" ry="2.6"/>
        {id===0 ? <path d="M29 43C18 35 21 23 30 23Q29 11 42 14Q50 2 61 15Q74 7 76 20C92 32 74 39 65 32Q51 39 41 31L34 49Z"/> :
         id===1 ? <path d="M27 45Q19 14 51 14Q81 13 77 42L57 27Q55 38 27 45"/> :
         <path d="M28 44C16 10 68 0 76 24L74 38Q52 27 38 33L34 50ZM38 59Q56 76 72 56Q71 74 57 75Q43 75 38 59"/>}
        {id!==1 && <g fill="none" stroke="#171819" strokeWidth="1.7"><circle cx="47" cy="48" r="8"/><circle cx="67" cy="48" r="8"/><path d="M55 47h4M39 47l-8-3"/></g>}
    </svg>
}

// Only the decorative layers respond to the pointer. No resume data is requested.
function tilt(event:PointerEvent<HTMLDivElement>){
    const el=event.currentTarget;
    if(event.pointerType==="touch"||el.closest(".km-paused")||matchMedia("(prefers-reduced-motion:reduce)").matches)return;
    const rect=el.getBoundingClientRect();
    el.style.setProperty("--mx",String((event.clientX-rect.left)/rect.width-.5));
    el.style.setProperty("--my",String((event.clientY-rect.top)/rect.height-.5));
}
function reset(event:PointerEvent<HTMLDivElement>){
    event.currentTarget.style.removeProperty("--mx");
    event.currentTarget.style.removeProperty("--my");
}

function Paperclip(){
    return <svg viewBox="0 0 50 110" className="cv-clip" fill="none">
        <defs>
            <linearGradient id="clip-metal"><stop stopColor="#565965"/><stop offset=".17" stopColor="#fefefe"/>
                <stop offset=".4" stopColor="#9395a1"/><stop offset=".75" stopColor="#e9eaf2"/><stop offset="1" stopColor="#585969"/></linearGradient>
        </defs>
        <path d="M6 20Q6 5 24 5Q42 5 42 23V85A14 14 0 0 1 14 85V32A8 8 0 0 1 30 32V77" stroke="#787881" strokeWidth="6" strokeLinecap="round"/>
        <path d="M6 20Q6 5 24 5Q42 5 42 23V85A14 14 0 0 1 14 85V32A8 8 0 0 1 30 32V77" stroke="url(#clip-metal)" strokeWidth="4.5" strokeLinecap="round"/>
    </svg>;
}

export default function Motion({profile}:{profile:number}){
    const person=samples[profile]??samples[0]!;
    return <div className="cv-scene" onPointerMove={tilt} onPointerLeave={reset} role="img"
        aria-label={`Example resume for ${person.name}, ${person.role}. Matched skills include ${person.skills.join(", ")}.`}>
        <div className="cv-dots"/>
        <div className="cv-stack">
            <div className="cv-folder"><div/></div>
            <div className="cv-sheet"/>
            <div className="cv-page">
                <Paperclip/>
                <div className="cv-id">
                    <div style={{background:person.color}}><Portrait id={profile}/></div>
                    <div><strong>{person.name}</strong><span>{person.role}</span></div>
                </div>
                <section><h3><BriefcaseBusiness/> Experience</h3><b>{person.company}</b>
                    <div className="cv-line"/><div className="cv-line short"/></section>
                <section><h3><Layers/> Skills</h3>
                    <div className="cv-skills">{person.skills.map(skill=><span key={skill}>{skill}</span>)}</div>
                </section>
                <section><h3><FolderOpen/> Project</h3><b>{person.project}</b>
                    <div className="cv-line"/><div className="cv-line short"/></section>
                <div className="cv-beam"/>
            </div>
        </div>
        <svg className="cv-stars" viewBox="0 0 100 100" aria-hidden="true">
            <path d="M11 39q.5 4.5 4 5-3.5.5-4 5-.5-4.5-4-5 3.5-.5 4-5" fill="#234eff"/>
            <path d="M6 36q0 3 2.6 3Q6 39 6 42q0-3-2.6-3Q6 39 6 36" fill="#171819"/>
            <path d="M91 19q0 6 5 6-5 0-5 6 0-6-5-6 5 0 5-6" fill="#ff5828"/>
            <path d="M86 14q0 3 2.6 3Q86 17 86 20q0-3-2.6-3Q86 17 86 14" fill="#171819"/>
        </svg>
        <div className="cv-report">
            <h3><Sparkles/> Skills match</h3>
            <div className="cv-meter"><i/><i/><i/></div>
            <ul>{person.skills.map(skill=><li key={skill}><span><Check/></span>{skill}</li>)}</ul>
        </div>
        <div className="cv-toast">
            <span><FileText/></span>
            <div><strong>Resume.pdf</strong><small>Upload complete</small><div className="cv-progress"/></div>
            <Check/>
        </div>
    </div>;
}
