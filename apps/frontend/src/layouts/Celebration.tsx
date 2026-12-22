import {createContext, useContext, useEffect, type CSSProperties} from "react";
import {createPortal} from "react-dom";
import "./celebration.css";

type Moment = "submitted" | "published";
export const CelebrationContext = createContext<(moment: Moment) => void>(() => {});
export const useCelebrate = () => useContext(CelebrationContext);

const colors = ["#2653ff","#ff6737","#ffbf22","#21c693","#a475ff"];
// Distribute pieces around the impact point without re-randomizing on re-render.
const pieces = Array.from({length: 56}, (_, i) => {
    const angle = i * 2.39996;
    const radius = 80 + i * 83 % 237;
    return {
        "--dx": Math.round(Math.cos(angle)*radius)+"px",
        "--dy": Math.round(Math.sin(angle)*radius*.82-52)+"px",
        "--spin": (i%2 ? 1 : -1)*(180+i*29%540)+"deg",
        "--lag": 480+i*47%210+"ms",
        backgroundColor: colors[i%colors.length]
    } as CSSProperties;
});

export function Celebration({moment, finish}: {moment: Moment; finish: () => void}) {
    useEffect(() => {
        const timer = window.setTimeout(finish, 2850);
        return () => window.clearTimeout(timer);
    }, [finish]);
    const job = moment === "published";
    return createPortal(
        <div className="jt-party" data-kind={moment}>
            <div className="jt-impact">
                <div aria-hidden="true">
                    <i className="jt-wave"/><i className="jt-wave jt-echo"/>
                    {pieces.map((style,i) => <i className="jt-fetti" key={i} style={style}/>)}
                    <svg className="jt-flight" viewBox="0 0 140 140" fill="none">
                        {job ? <g transform="rotate(30 70 70)">
                            <path fill="#ff5724" d="M55 91Q45 111 70 139Q95 111 85 91Z"/>
                            <path fill="#ffdf6d" d="M62 94Q59 111 70 124Q81 111 78 94Z"/>
                            <path fill="#234dff" stroke="#14161d" strokeWidth="3" d="M53 53Q25 66 28 107L55 88M87 53Q115 66 112 107L85 88"/>
                            <path fill="#fff" stroke="#14161d" strokeWidth="3" d="M70 4Q35 31 52 94H88Q105 31 70 4Z"/>
                            <path fill="#ff6836" d="M54 28Q59 16 70 6Q81 16 86 28Z"/>
                            <circle cx="70" cy="53" r="14" fill="#94e8ff" stroke="#14161d" strokeWidth="4"/>
                            <path d="M65 52L70 47" stroke="white" strokeWidth="5" strokeLinecap="round"/>
                            <rect x="53" y="92" width="34" height="8" rx="4" fill="#171920"/>
                        </g> : <g stroke="#171923" strokeLinejoin="round" strokeWidth="3">
                            <path fill="#fff" d="M6 56L132 10L92 127L60 91L40 110L42 73Z"/>
                            <path fill="#2452ff" d="M42 73L132 10L57 85L40 110Z"/>
                            <path fill="#a5c3ff" d="M57 85L132 10L92 127Z"/>
                            <path fill="#ffb42e" d="M57 85L63 93L40 110Z"/>
                            <path d="M9 91L22 80M8 118L23 103M22 132L33 121" stroke="#ff652d" strokeWidth="6" strokeLinecap="round"/>
                        </g>}
                    </svg>
                    <svg className="jt-medal" viewBox="0 0 100 100">
                        <circle cx="50" cy="50" r="46" fill="#16181e" stroke="white" strokeWidth="4"/>
                        <path d="M28 50L44 66L74 35" pathLength="1" stroke="#81f4bc" fill="none" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                </div>
                <div role="status" className="jt-message">{job ? "Job published!" : "Application submitted!"}</div>
            </div>
        </div>, document.body
    );
}
