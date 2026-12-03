import { useEffect, useRef, useState } from "react";

function Bowl({ kind, fed, onFeed }) {
  return (
    <button
      type="button"
      className={`bowl ${fed ? "bowl--fed" : ""}`}
      onClick={onFeed}
      aria-label={kind === "food" ? "Fill the food bowl" : "Fill the water bowl"}>
      
      <span className="bowl-tip">{kind === "food" ? "food" : "water"}</span>
      <svg className="bowl-svg" viewBox="0 0 60 34" aria-hidden="true">
        <ellipse cx="30" cy="31" rx="21" ry="2.4" fill="rgba(0,0,0,.4)" />
        <path d="M8 11h44c0 12-9 19-22 19S8 23 8 11z" fill="#4c5563" stroke="#28303c" strokeWidth="1.2" />
        <ellipse cx="30" cy="11" rx="22" ry="5.6" fill="#1e242e" />
        <g className="bowl-fill">
          {kind === "food" ?
          <g fill="#c99a63">
              <circle cx="19" cy="10" r="2.6" />
              <circle cx="26" cy="8.6" r="2.8" />
              <circle cx="34" cy="9.4" r="2.6" />
              <circle cx="41" cy="11" r="2.3" />
              <circle cx="30" cy="11.6" r="2.2" />
            </g> :

          <>
              <ellipse cx="30" cy="11" rx="19" ry="4.4" fill="#6fa9c9" />
              <ellipse cx="24" cy="10.4" rx="6" ry="1.4" fill="#a8d4e8" opacity=".85" />
            </>
          }
        </g>
        <ellipse cx="30" cy="11" rx="22" ry="5.6" fill="none" stroke="rgba(255,255,255,.16)" />
        <path d="M12 17c4 5 11 8 18 8s14-3 18-8" fill="none" stroke="rgba(255,255,255,.1)" strokeWidth="1.4" />
      </svg>
    </button>);

}

export default function CatNook() {
  const [fed, setFed] = useState(null);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const feed = (kind) => {
    clearTimeout(timer.current);
    setFed(null);
    setFed(kind);
    timer.current = setTimeout(() => setFed(null), 3600);
  };

  return (
    <>
      <div className="prop cat-spot">
        <div className="cat-mat" aria-hidden="true" />

        <button
          type="button"
          className={`cat ${fed ? "cat--fed" : ""}`}
          onClick={() => feed("pet")}
          aria-label="A sleeping grey cat resting on her paw"
          title="Shhh — she's sleeping">
          
          <svg className="cat-svg" viewBox="0 0 240 140" aria-hidden="true">
            <defs>
              <linearGradient id="catFur" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#8f949c" />
                <stop offset="55%" stopColor="#7b8089" />
                <stop offset="100%" stopColor="#5f636b" />
              </linearGradient>
              <linearGradient id="catMuzzle" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#a7acb3" />
                <stop offset="100%" stopColor="#8d929a" />
              </linearGradient>
            </defs>

            <ellipse cx="120" cy="131" rx="88" ry="7" fill="rgba(0,0,0,.3)" />

            {/* tail curled round the near side */}
            <g className="cat-tail">
              <path
                d="M186 114 C 216 118 234 104 227 90 C 222 79 208 75 199 82"
                fill="none"
                stroke="#5b5f67"
                strokeWidth="14"
                strokeLinecap="round" />
              
              <path
                d="M186 114 C 216 118 234 104 227 90"
                fill="none"
                stroke="rgba(255,255,255,.16)"
                strokeWidth="5"
                strokeLinecap="round" />
              
            </g>

            <g className="cat-body">
              {/* haunch */}
              <ellipse cx="174" cy="103" rx="28" ry="23" fill="#666b73" />
              {/* body */}
              <path
                d="M58 107 C 58 84 88 69 126 69 C 168 69 198 82 202 102 C 205 118 186 126 140 126 C 92 126 58 122 58 107 Z"
                fill="url(#catFur)"
                stroke="rgba(46,50,56,.45)"
                strokeWidth="1.6" />
              
              {/* back light + soft fur shading */}
              <path
                d="M80 84 C 102 74 138 72 168 80 C 182 84 192 91 197 99"
                fill="none"
                stroke="rgba(255,255,255,.22)"
                strokeWidth="4"
                strokeLinecap="round" />
              
              <ellipse cx="102" cy="116" rx="40" ry="9" fill="rgba(40,44,50,.14)" />

              {/* tucked front paw behind the chin */}
              <ellipse cx="84" cy="112" rx="19" ry="10.5" fill="#7b8089" />
              <ellipse cx="80" cy="109" rx="14" ry="6" fill="rgba(255,255,255,.1)" />
            </g>

            <g className="cat-head">
              {/* ears — soft rounded cat triangles, sitting forward on the head */}
              <path
                d="M53 67 C 51 59 52 50 56 42 C 60 40 64 43 67 47 C 70 50 72 52 74 54 C 66 58 58 63 53 67 Z"
                fill="url(#catFur)"
                stroke="rgba(42,46,52,.45)"
                strokeWidth="1.4"
                strokeLinejoin="round" />
              
              <path
                d="M103 67 C 105 59 104 50 100 42 C 96 40 92 43 89 47 C 86 50 84 52 82 54 C 90 58 98 63 103 67 Z"
                fill="url(#catFur)"
                stroke="rgba(42,46,52,.45)"
                strokeWidth="1.4"
                strokeLinejoin="round" className="opacity-100" />
              
              <path
                d="M57 62 C 55 55 56 48 59 44 C 62 43 65 45 67 48 C 69 51 71 52 72 54 C 66 57 61 59 57 62 Z"
                fill="#c9a19b"
                opacity=".78" />
              
              <path
                d="M99 62 C 101 55 100 48 97 44 C 94 43 91 45 89 48 C 87 51 85 52 84 54 C 90 57 95 59 99 62 Z"
                fill="#c9a19b"
                opacity=".78" />
              

              {/* head */}
              <path
                d="M52 80 C 52 63 64 52 80 52 C 96 52 108 63 108 80 C 108 94 100 105 90 109 C 84 111 76 111 70 109 C 60 105 52 94 52 80 Z"
                fill="url(#catFur)"
                stroke="rgba(42,46,52,.4)"
                strokeWidth="1.4" />
              
              {/* cheek fluff */}
              <path d="M53 87 C 46 90 44 96 47 100 C 52 101 56 98 58 94 Z" fill="#868b94" />
              <path d="M107 86 C 114 88 117 93 114 97 C 109 99 105 96 103 92 Z" fill="#868b94" />
              {/* muzzle */}
              <ellipse cx="65" cy="95" rx="14" ry="9.5" fill="url(#catMuzzle)" opacity=".8" />
              {/* eyes, gently closed */}
              <path d="M60 83 C 64 88.5 71 88.5 75 83" stroke="#3a3e44" strokeWidth="2.3" fill="none" strokeLinecap="round" />
              <path d="M85 82 C 89 87.5 96 87.5 100 82" stroke="#3a3e44" strokeWidth="2.3" fill="none" strokeLinecap="round" />
              {/* nose */}
              <path
                d="M59 92 c 2.6 -1.6 5.4 -1.6 8 0 c -0.8 3.2 -2.8 4.6 -4 5.4 c -1.2 -0.8 -3.2 -2.2 -4 -5.4 Z"
                fill="#b98883" />
              
              {/* mouth */}
              <path d="M63 98.5 c -0.8 3.6 -5 4.6 -7.6 2.6" stroke="#4a4f56" strokeWidth="1.5" fill="none" strokeLinecap="round" />
              <path d="M63 98.5 c 0.8 3.6 5 4.6 7.6 2.6" stroke="#4a4f56" strokeWidth="1.5" fill="none" strokeLinecap="round" />
              {/* a few soft whiskers */}
              <g stroke="rgba(248,250,252,.4)" strokeWidth="1.1" strokeLinecap="round">
                <path d="M53 94 L37 91" />
                <path d="M53 98 L36 100" />
                <path d="M100 93 L116 90" />
              </g>
            </g>

            {/* the paw her head rests on */}
            <ellipse cx="62" cy="115" rx="18" ry="9.5" fill="#8a8f98" stroke="rgba(46,50,56,.3)" strokeWidth="1.2" />
            <ellipse cx="58" cy="111.5" rx="12" ry="5" fill="rgba(255,255,255,.12)" />
          </svg>
          <span className="cat-zzz">
            <span>z</span>
            <span>z</span>
            <span>z</span>
          </span>
          {fed &&
          <span className="cat-hearts">
              <span>♥</span>
              <span>♥</span>
              <span>♥</span>
            </span>
          }
        </button>
      </div>

      <div className="prop bowls">
        <Bowl kind="food" fed={fed === "food"} onFeed={() => feed("food")} />
        <Bowl kind="water" fed={fed === "water"} onFeed={() => feed("water")} />
      </div>
    </>);

}