type Kind = "USER" | "CLIENT" | "ADMIN" | "LOGIN" | "REGISTER";
export function Artwork({kind}:{kind:Kind}){
    const [paper,shade]=kind==="ADMIN"?["#99f0cd","#49bd93"]:kind==="CLIENT"?["#ffbd60","#ff6726"]:["#fff","#aec4ff"];
    return <svg className="jt-illustration" viewBox="0 0 320 220" aria-hidden="true">
        <defs>
            <pattern width="12" height="12" patternUnits="userSpaceOnUse" id="jtGrid"><circle cx="4" cy="4" r=".95" fill="#fff" opacity=".55"/></pattern>
        </defs>
        <ellipse cx="163" cy="110" rx="144" ry="88" fill="url(#jtGrid)"/>
        <g transform="rotate(-20 160 110)" stroke="#fff" fill="none">
            <ellipse cx="160" cy="110" rx="151" ry="64" opacity=".4"/>
            <ellipse cx="160" cy="110" rx="124" ry="91" opacity=".35" strokeDasharray="4 6"/>
        </g>
        <g className="jt-drift">
            {kind==="CLIENT"?<g transform="rotate(-9 157 109)">
                <rect x="131" y="61" width="55" height="35" rx="8" stroke="#21242a" strokeWidth="10" fill="none"/>
                <rect x="71" y="82" width="174" height="101" rx="12" fill={shade}/>
                <rect x="84" y="56" width="139" height="85" rx="8" fill="#f4f4f4" transform="rotate(12 154 90)"/>
                <rect x="102" y="46" width="121" height="81" rx="8" fill="white" transform="rotate(-3 154 90)"/>
                <path stroke="#244eff" strokeWidth="4" d="M117 61h28m6 0h44m-77 11h57"/>
                <path d="M71 91q0-10 10-10h154q10 0 10 10v28q-89 29-174 0Z" fill={paper}/>
                <rect x="143" y="120" width="30" height="26" rx="6" fill="#17181c"/><path d="M151 131h14" stroke="white" strokeWidth="4"/>
            </g>:kind==="ADMIN"?<g transform="rotate(8 164 111)">
                <path d="M160 26 237 57Q240 162 160 196Q80 160 83 57Z" fill={shade}/>
                <path d="M160 22 233 52Q236 151 160 187Q87 153 87 52Z" fill={paper}/>
                <path d="M160 39 217 63Q216 137 160 168Q104 139 103 63Z" fill="none" stroke="#143937" strokeWidth="2.5"/>
                <path className="jt-trace" d="M130 101 151 122 191 79" fill="none" stroke="#143937" strokeLinecap="round" strokeLinejoin="round" strokeWidth="13"/>
            </g>:<g transform="rotate(-10 162 115)">
                <path d="M76 91 160 29 244 91v77H76Z" fill="#ff6c2c"/>
                <rect x="103" y="40" width="124" height="112" rx="8" fill="#bbceff" transform="rotate(-6 161 90)"/>
                <g transform="rotate(15 155 97)">
                    <rect x="101" y="32" width="116" height="119" rx="8" fill="white" stroke="#ddd"/>
                    <circle cx="126" cy="57" r="12" fill="#1c2026"/>
                    <path d="M123 56l3 3 6-7" fill="none" stroke="#fff" strokeWidth="2"/>
                    <path d="M147 52h48" stroke="#1d2128" strokeWidth="5"/>
                    <path d="M147 62h32M116 81h78M116 92h58" stroke="#b7c6f6" strokeWidth="5"/>
                </g>
                <path fill="#ff923c" d="M76 91 160 146 244 91v77q0 10-10 10H86q-10 0-10-10Z"/>
                <path fill="#ffba64" d="M77 174 150 125q10-7 20 0l73 49q-2 5-10 5H87q-8 0-10-5"/>
            </g>}
        </g>
        <g className="jt-bob" transform="translate(240 144)">
            <circle r="27" fill="#14171f"/><path d="M-10 0 -3 8 12-9" className="jt-trace" stroke="#bafbd1" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
        </g>
        <path className="jt-spark" fill="#fff" d="M65 19Q66 42 87 43Q66 44 65 67Q64 44 43 43Q64 42 65 19"/>
        <path fill="#ffbd62" d="M258 30Q260 45 273 46Q260 47 258 62Q257 47 243 46Q257 45 258 30"/>
        <circle cx="41" cy="141" r="5" fill="#adffd4"/>
    </svg>
}
