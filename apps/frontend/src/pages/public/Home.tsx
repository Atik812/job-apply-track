import { Link } from "react-router";
import { ArrowRight, Search, FileUp, ListChecks } from "lucide-react";
import { useAuth } from "../../hooks/useAuth";
import "./home.css";

const steps = [
    [Search, "Find a role", "Sign in to explore jobs by location, experience and work mode."],
    [FileUp, "Apply with a PDF", "Choose a resume for each application and share it with the recruiter."],
    [ListChecks, "Follow your progress", "Check which applications are under review and see recruiter decisions."]
] as const;

function Landscape() {
    return <svg className="jt-landscape" viewBox="0 0 900 620" preserveAspectRatio="xMaxYMax meet" aria-hidden="true" focusable="false">
        <defs>
            <linearGradient id="jt-haze">
                <stop stopColor="white" stopOpacity="0"/><stop offset=".42" stopColor="white"/>
            </linearGradient>
            <mask id="jt-edge"><rect width="900" height="620" fill="url(#jt-haze)"/></mask>
            <linearGradient id="jt-sun" x2="0" y2="1">
                <stop stopColor="#ffbd65"/><stop offset="1" stopColor="#ffe7ac"/>
            </linearGradient>
            <linearGradient id="jt-sheet" x2=".7" y2="1">
                <stop stopColor="#80c8ff"/><stop offset="1" stopColor="#307bda"/>
            </linearGradient>
            <path id="jt-pine" d="M0 0 -7 26 -3 24 -11 43 -5 40 -15 60 -7 56 -18 76 -2 74 -2 86 2 86 2 74 18 76 7 56 15 60 5 40 11 43 3 24 7 26Z"/>
            <path id="jt-cloud" d="M0 35Q12 22 40 23Q62 -14 95 17Q120 9 129 28Q155 25 172 35Z" fill="white"/>
        </defs>
        <g mask="url(#jt-edge)">
            <circle cx="664" cy="300" r="127" fill="#ffdf98" opacity=".18"/>
            <circle cx="664" cy="300" r="106" fill="url(#jt-sun)"/>
            <use href="#jt-cloud" transform="translate(700 216) scale(1.25)" opacity=".86"/>
            <use href="#jt-cloud" transform="translate(183 168) scale(.84)" opacity=".82"/>
            <use href="#jt-cloud" transform="translate(736 86) scale(.57)" opacity=".82"/>
            <path fill="#c5e0ef" d="M0 498 214 405 338 421 474 340 548 378 681 308 709 320 810 259 900 300V620H0Z"/>
            <path fill="#fffcf1" d="M413 377 474 340 514 361 478 352 464 362 459 358Z M745 299 810 259 868 285 813 270 793 288 788 279Z"/>
            <path fill="#91bedf" d="M0 550 277 443 371 448 511 395 543 398 709 336 782 367 900 322V620H0Z"/>
            <path fill="#68a0cf" d="M0 550Q190 452 324 481T609 430L751 395 900 349V620H0Z"/>
            <path fill="#b6def1" d="M0 490H900V620H0Z"/>
            <path fill="#fff0c6" d="M550 490H730L600 497 704 502 530 507 665 513 480 525 550 513 469 506 585 499 490 496Z"/>
            <path fill="#4285b9" d="M900 360Q758 367 623 443L479 491H900Z"/>
            <g transform="translate(686 364)">
                <path fill="#244b76" d="M-25 41V20L-7 8 11 20V41Z"/>
                <path fill="#fff7de" d="M-23 41V21H8V41Z"/>
                <path fill="#fffdf5" d="M-8 -21H8L16 41H-16Z"/>
                <path fill="#ec7148" d="M-10 -6H10L12 8H-12Z M-14 24H14L16 41H-16Z"/>
                <path fill="#224c73" d="M-12 -20V-24H-9V-39H-13L0 -50 13 -39H9V-24H12V-20Z"/>
                <path fill="#ffd37b" d="M-6 -36H6V-26H-6Z"/>
                <path stroke="#224c73" strokeWidth="2" d="M0 -48V-55"/>
            </g>
            <path fill="#235c94" d="M900 332Q844 336 781 380T657 401L602 446 711 472 619 487 716 505 401 620H900Z"/>
            {[730,755,777,797,814,842,865,890].map((x,i) =>
                <use key={x} href="#jt-pine" fill="#235c94" transform={`translate(${x} ${375-i*10}) scale(${.54+i*.056})`}/>)}
            <path fill="#377cb4" d="M0 443Q122 428 270 498L403 529 276 542 446 582 513 620H0Z"/>
            <path fill="#153e70" d="M900 459Q830 460 739 517T398 620H900Z"/>
            {[554,605,629,660,709,740,768,804,845,880].map((x,i) =>
                <use key={x} href="#jt-pine" fill="#153e70" transform={`translate(${x} ${541-i*15-(i%3)*17}) scale(${.68+i*.095})`}/>)}
        </g>
        <path d="M120 430C332 417 389 256 296 263C200 270 287 427 462 216"
            fill="none" stroke="#427eb8" strokeWidth="2.8" strokeLinecap="round" strokeDasharray="8 10"/>
        <g transform="rotate(-6 502 155)">
            <path fill="url(#jt-sheet)" d="M309 147 651 48 434 200Z"/>
            <path fill="#164b9d" d="M434 200 651 48 450 273Z"/>
            <path fill="#0d3375" d="M450 273 475 192 519 222Z"/>
            <path fill="#2368cc" d="M475 192 651 48 581 267Z"/>
            <path fill="#c1e5ff" d="M434 200 651 48 475 192 450 273Z"/>
            <path stroke="#f7fbff" strokeWidth="2" d="M309 147 651 48 475 192" fill="none"/>
        </g>
        <path stroke="#315f8d" strokeWidth="3" strokeLinecap="round" fill="none" d="M738 164q9 -3 14 5 1 -9 12 -12M777 187q8 -2 11 4 3 -7 10 -9M536 299q8 -3 13 4 2 -8 10 -10"/>
    </svg>;
}

export default function Home() {
    const { user } = useAuth();
    const candidate = user?.role === "USER";
    const employer = user?.role === "CLIENT";
    return <div className="jt-home">
        <section className="jt-hero">
            <div className="jt-wrap">
                <div className="jt-copy">
                    <h1>Your job search,<br/><em>in one place.</em></h1>
                    <p>Find roles that fit, apply with your resume and keep track of every application.</p>
                    <div className="jt-actions">
                        <Link className="jt-primary" to={candidate ? "/user/jobs" : user ? "/dashboard" : "/login"}>
                            {candidate ? "Find jobs" : user ? "Open dashboard" : "Log in to find jobs"} <ArrowRight size={18}/>
                        </Link>
                        {!user && <Link className="jt-secondary" to="/register?role=USER&step=form">Create account</Link>}
                        {candidate && <Link className="jt-secondary" to="/user/applications">My applications</Link>}
                    </div>
                </div>
                <Landscape />
            </div>
        </section>
        <section id="how-it-works" className="jt-wrap jt-steps">
            <h2>How it works</h2>
            <div className="jt-columns">
                {steps.map(([Icon,title,body]) => <div key={title} className="jt-step">
                    <span><Icon size={24} strokeWidth={1.8}/></span>
                    <div><h3>{title}</h3><p>{body}</p></div>
                </div>)}
            </div>
        </section>
        {(!user || employer) && <section className="jt-wrap jt-hiring">
            <div>
                <h2>Hiring for your team?</h2>
                <p>Publish roles, compare resume evidence and manage applicants in one workspace.</p>
            </div>
            <Link to={employer ? "/client/dashboard" : "/register?role=CLIENT&step=form"}>
                {employer ? "Open recruiter dashboard" : "Register your company"} <ArrowRight size={18}/>
            </Link>
        </section>}
    </div>;
}
