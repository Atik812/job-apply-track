import "./outcome.css";

type Status = "APPLIED" | "SELECTED" | "REJECTED";
const messages = {
    APPLIED: ["Application submitted!", "Track your progress in My Applications."],
    SELECTED: ["You’ve been selected!", "Congratulations! Check for next steps from the recruiter."],
    REJECTED: ["Not selected this time", "The recruiter won’t be moving forward with this application."]
};

function Illustration({status}: {status: Status}) {
    return <svg className="out-art" viewBox="0 0 300 186" aria-hidden="true">
        <g fill="none" stroke="currentColor" opacity=".26">
            <ellipse cx="150" cy="96" rx="132" ry="49" transform="rotate(-17 150 96)" strokeDasharray="3 5"/>
            <ellipse cx="150" cy="96" rx="122" ry="62" transform="rotate(14 150 96)"/>
        </g>
        <ellipse cx="151" cy="169" rx="59" ry="5" opacity=".13"/>
        {status==="SELECTED" && Array.from({length:30},(_,i)=>
            <g key={i} transform={`translate(150 94) rotate(${i*12})`}>
                <rect className="out-bit" y={-69-(i*17)%32} width="5" height={6+i%7} rx="2"
                     fill={["#fff","#ffbe37","#77f3bb","#ff8972"][i%4]} style={{animationDelay: 250+i%5*80+"ms"}}/>
            </g>)}
        <g className="out-symbol" stroke="#171924" strokeWidth="3" strokeLinejoin="round">
        {status==="APPLIED" ? <g transform="rotate(7 150 95)">
            <path d="M47 83L223 19L174 159L126 111L99 143L100 102Z" fill="#fff"/>
            <path d="M100 102L223 19L121 109L99 143Z" fill="#ffb037"/>
            <path d="M121 109L223 19L174 159Z" fill="#cedeff"/>
            <path d="M99 143L121 109L130 117Z" fill="#ff703d"/>
            <path d="M46 123L69 109M60 146L79 130M76 158L82 152" stroke="#fff" strokeWidth="5" strokeLinecap="round"/>
            <circle cx="205" cy="127" r="24" fill="#8df5bf"/>
            <path d="M194 127L202 135L217 119" strokeWidth="5" strokeLinecap="round" fill="none"/>
        </g> : status==="SELECTED" ? <g>
            <path fill="#ff9c20" fillRule="evenodd" d="M112 44H74Q73 100 129 100V86Q92 85 89 57H112ZM188 44H226Q227 100 171 100V86Q208 85 211 57H188Z"/>
            <path fill="#ffa627" d="M140 102V124L123 138H177L160 124V102Z"/>
            <path fill="#ffc941" d="M101 32H199Q196 115 150 115Q104 115 101 32Z"/>
            <path fill="#ff9d22" stroke="none" d="M183 37Q183 94 142 112Q191 119 197 37Z"/>
            <rect x="96" y="24" width="108" height="14" rx="7" fill="#ffe98b"/>
            <path d="M150 49L157 64L174 66L161 78L165 94L150 86L135 94L139 78L126 66L143 64Z" fill="#fff9de"/>
            <rect x="114" y="136" width="72" height="23" rx="5" fill="#242438"/>
            <rect x="131" y="143" width="38" height="9" rx="2" fill="#ffda70" stroke="none"/>
        </g> : <g transform="rotate(-7 150 98)">
            <path fill="#b6ade7" d="M85 79L150 27L215 79V144H85Z"/>
            <g className="out-note">
                <rect x="99" y="40" width="102" height="95" rx="8" fill="white"/>
                <path d="M150 85C106 61 143 48 150 63C157 48 194 61 150 85Z" fill="#ff997e" strokeWidth="2"/>
                <path d="M122 95H178" stroke="#cec6e7" strokeLinecap="round"/>
            </g>
            <path fill="#c5baf4" d="M85 79L150 119L215 79V151H85Z"/>
            <path fill="#e2dcff" d="M85 151L150 109L215 151Z"/>
        </g>}
        </g>
        {[[58,47],[246,108],[220,22]].map(([x,y],i)=><g key={i} transform={`translate(${x} ${y})`}>
            <path className="out-star" style={{animationDelay: .35+i*.16+"s"}} fill={i===1?"#ffba35":"currentColor"} d="M0 -15Q1 -1 13 0Q1 1 0 15Q-1 1 -13 0Q-1 -1 0 -15"/>
        </g>)}
    </svg>
}

export default function Outcome({status, title, company, receipt=false}: {
    status: Status; title:string; company:string; receipt?:boolean
}) {
    const Heading = receipt ? "h1" : "h2";
    return <section className="jt-outcome" data-outcome={status} role="status">
        <Illustration status={status}/>
        <div className="out-copy">
            <div className="out-role">{title} · {company}</div>
            <Heading>{messages[status][0]}</Heading>
            <p>{messages[status][1]}</p>
        </div>
    </section>
}
