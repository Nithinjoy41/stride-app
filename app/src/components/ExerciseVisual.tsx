import React from 'react';

interface Props {
  id: string;
  title?: string;
  kind?: 'rehab' | 'football';
  compact?: boolean;
}

const LIME = '#C8F542';
const MINT = '#4CE0B3';
const CREAM = '#F4F3EF';
const MUTED = '#52555E';

function GridBg({ isFootball }: { isFootball?: boolean }) {
  return (
    <>
      <rect width="280" height="140" fill="#0B0C0E" />
      {isFootball ? (
        <g stroke="#4CE0B3" strokeOpacity="0.14" strokeWidth="1" fill="none">
          <rect x="12" y="10" width="256" height="120" rx="6" />
          <line x1="140" y1="10" x2="140" y2="130" strokeDasharray="3 4" />
          <circle cx="140" cy="70" r="18" />
        </g>
      ) : (
        <g stroke="#FFFFFF" strokeOpacity="0.045" strokeWidth="1">
          <line x1="0" y1="112" x2="280" y2="112" strokeOpacity="0.14" />
          <line x1="70" y1="0" x2="70" y2="140" />
          <line x1="140" y1="0" x2="140" y2="140" />
          <line x1="210" y1="0" x2="210" y2="140" />
          <line x1="0" y1="56" x2="280" y2="56" />
        </g>
      )}
    </>
  );
}

function renderGraphic(id: string): { svg: React.ReactNode; caption: string; isFootball?: boolean } {
  switch (id) {
    /* -------------------- APT / CORE / BREATHING -------------------- */
    case '90-90-breathing':
      return {
        caption: 'Exhale ribs down · gentle heel press',
        svg: (
          <g>
            {/* Wall */}
            <rect x="208" y="22" width="8" height="90" rx="2" fill="#1E222A" />
            {/* Body supine */}
            <line x1="72" y1="104" x2="142" y2="104" stroke={CREAM} strokeWidth="6" strokeLinecap="round" />
            <circle cx="56" cy="96" r="10" fill={CREAM} />
            {/* Breathing chest ring */}
            <ellipse cx="102" cy="96" rx="14" ry="8" fill={MINT} fillOpacity="0.22" stroke={MINT} strokeWidth="1.5">
              <animate attributeName="ry" values="6;11;6" dur="4s" repeatCount="indefinite" />
              <animate attributeName="fill-opacity" values="0.15;0.38;0.15" dur="4s" repeatCount="indefinite" />
            </ellipse>
            {/* Legs 90/90 */}
            <path d="M142 104 L148 56 L206 56" stroke={CREAM} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            {/* Pelvic tuck highlight */}
            <circle cx="142" cy="102" r="7" fill={LIME} fillOpacity="0.3">
              <animate attributeName="r" values="6;11;6" dur="4s" repeatCount="indefinite" />
            </circle>
            {/* Heel arrow */}
            <path d="M196 42 L205 50" stroke={LIME} strokeWidth="2.5" strokeLinecap="round" />
            <text x="152" y="34" fill={MINT} fontSize="10" fontFamily="monospace">4s IN · 6s OUT</text>
          </g>
        )
      };

    case 'dead-bug-ppt':
      return {
        caption: 'Opposite arm & leg · lower back glued down',
        svg: (
          <g>
            {/* Head + torso */}
            <circle cx="94" cy="96" r="9" fill={CREAM} />
            <line x1="106" y1="104" x2="164" y2="104" stroke={CREAM} strokeWidth="6" strokeLinecap="round" />
            {/* Stationary arm & leg */}
            <line x1="116" y1="102" x2="116" y2="54" stroke={MUTED} strokeWidth="5" strokeLinecap="round" />
            <path d="M164 102 L164 68 L194 68" stroke={MUTED} strokeWidth="5" strokeLinecap="round" fill="none" />
            {/* Moving arm */}
            <line x1="116" y1="102" x2="72" y2="62" stroke={CREAM} strokeWidth="5" strokeLinecap="round">
              <animate attributeName="x2" values="114;64;114" dur="3.6s" repeatCount="indefinite" />
              <animate attributeName="y2" values="54;94;54" dur="3.6s" repeatCount="indefinite" />
            </line>
            {/* Moving leg */}
            <path d="M164 102 L212 96" stroke={LIME} strokeWidth="5" strokeLinecap="round" fill="none">
              <animate attributeName="d" values="M164 102 L168 68 L196 68;M164 102 L222 98 L244 98;M164 102 L168 68 L196 68" dur="3.6s" repeatCount="indefinite" />
            </path>
            {/* Lower back anchor dot */}
            <circle cx="144" cy="108" r="4.5" fill={MINT}>
              <animate attributeName="opacity" values="0.6;1;0.6" dur="1.8s" repeatCount="indefinite" />
            </circle>
            <text x="114" y="128" fill={MINT} fontSize="9.5" fontFamily="monospace">BACK FLAT</text>
          </g>
        )
      };

    case 'heel-slide-core':
      return {
        caption: 'Slow heel glide · pelvis steady',
        svg: (
          <g>
            <circle cx="72" cy="96" r="9" fill={CREAM} />
            <line x1="84" y1="104" x2="148" y2="104" stroke={CREAM} strokeWidth="6" strokeLinecap="round" />
            {/* Bent static leg */}
            <path d="M148 104 L172 68 L196 108" stroke={MUTED} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            {/* Sliding leg */}
            <path d="M148 104 L176 74 L204 108" stroke={LIME} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none">
              <animate attributeName="d" values="M148 104 L172 70 L194 108;M148 104 L198 98 L242 108;M148 104 L172 70 L194 108" dur="3.8s" repeatCount="indefinite" />
            </path>
            <path d="M196 122 L240 122" stroke={MINT} strokeWidth="2" strokeDasharray="4 3" />
            <text x="118" y="128" fill={MINT} fontSize="9.5" fontFamily="monospace">SLOW SLIDE</text>
          </g>
        )
      };

    case 'posterior-tilt-bridge':
      return {
        caption: 'Scoop tailbone · lift hips into straight line',
        svg: (
          <g>
            <circle cx="70" cy="100" r="9" fill={CREAM} />
            {/* Bridge torso & femur */}
            <path d="M84 104 L148 70 L196 74 L212 108" stroke={CREAM} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none">
              <animate attributeName="d" values="M84 104 L148 104 L184 72 L212 108;M84 104 L148 68 L192 66 L212 108;M84 104 L148 68 L192 66 L212 108;M84 104 L148 104 L184 72 L212 108" dur="4s" repeatCount="indefinite" />
            </path>
            {/* Glute glow */}
            <circle cx="148" cy="70" r="9" fill={LIME} fillOpacity="0.35">
              <animate attributeName="cy" values="104;68;68;104" dur="4s" repeatCount="indefinite" />
              <animate attributeName="r" values="5;12;12;5" dur="4s" repeatCount="indefinite" />
            </circle>
            <text x="112" y="42" fill={LIME} fontSize="9.5" fontFamily="monospace">SQUEEZE GLUTES</text>
          </g>
        )
      };

    case 'prone-glute-squeeze':
      return {
        caption: 'Pillow under belly · 5s isometric glute squeeze',
        svg: (
          <g>
            {/* Pillow */}
            <ellipse cx="142" cy="104" rx="18" ry="6" fill={MINT} fillOpacity="0.3" stroke={MINT} strokeWidth="1.2" />
            {/* Prone body */}
            <circle cx="62" cy="98" r="9" fill={CREAM} />
            <line x1="74" y1="98" x2="152" y2="96" stroke={CREAM} strokeWidth="6" strokeLinecap="round" />
            <line x1="152" y1="96" x2="232" y2="104" stroke={CREAM} strokeWidth="5.5" strokeLinecap="round" />
            {/* Pulse rings on glutes */}
            <circle cx="152" cy="92" r="8" fill={LIME} fillOpacity="0.25" stroke={LIME} strokeWidth="1.5">
              <animate attributeName="r" values="6;15;6" dur="2.8s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.9;0.2;0.9" dur="2.8s" repeatCount="indefinite" />
            </circle>
            <text x="118" y="60" fill={LIME} fontSize="10" fontFamily="monospace">5s HOLD</text>
          </g>
        )
      };

    /* -------------------- HIP MOBILITY & STABILITY -------------------- */
    case 'half-kneeling-hip-flexor':
      return {
        caption: 'Tuck pelvis under · shift 2–3 cm forward',
        svg: (
          <g>
            {/* Cushion */}
            <rect x="96" y="106" width="28" height="7" rx="3" fill={MINT} fillOpacity="0.35" />
            {/* Torso shifting forward slightly */}
            <g>
              <animateTransform attributeName="transform" type="translate" values="0 0;10 0;0 0" dur="3.6s" repeatCount="indefinite" />
              <circle cx="132" cy="36" r="9" fill={CREAM} />
              <line x1="132" y1="47" x2="132" y2="80" stroke={CREAM} strokeWidth="6" strokeLinecap="round" />
              {/* Front hip flexor glow */}
              <circle cx="135" cy="80" r="8" fill={LIME} fillOpacity="0.4">
                <animate attributeName="r" values="6;11;6" dur="3.6s" repeatCount="indefinite" />
              </circle>
              {/* Front thigh */}
              <line x1="132" y1="80" x2="178" y2="80" stroke={CREAM} strokeWidth="5.5" strokeLinecap="round" />
            </g>
            {/* Back shin anchored */}
            <path d="M132 80 L110 105 L78 106" stroke={MUTED} strokeWidth="5" strokeLinecap="round" fill="none">
              <animate attributeName="d" values="M132 80 L110 105 L78 106;M142 80 L110 105 L78 106;M132 80 L110 105 L78 106" dur="3.6s" repeatCount="indefinite" />
            </path>
            {/* Front shin anchored */}
            <line x1="178" y1="80" x2="180" y2="108" stroke={CREAM} strokeWidth="5" strokeLinecap="round">
              <animate attributeName="x1" values="178;188;178" dur="3.6s" repeatCount="indefinite" />
            </line>
            <path d="M150 62 L166 62" stroke={MINT} strokeWidth="2" strokeLinecap="round" />
            <text x="150" y="54" fill={MINT} fontSize="9" fontFamily="monospace">2–3 CM</text>
          </g>
        )
      };

    case 'couch-stretch-light':
      return {
        caption: 'Tall split stance · squeeze back glute',
        svg: (
          <g>
            <g>
              <animateTransform attributeName="transform" type="translate" values="0 0;6 0;0 0" dur="3.6s" repeatCount="indefinite" />
              <circle cx="140" cy="28" r="9" fill={CREAM} />
              <line x1="140" y1="39" x2="140" y2="70" stroke={CREAM} strokeWidth="6" strokeLinecap="round" />
              <circle cx="142" cy="70" r="8" fill={LIME} fillOpacity="0.4" />
            </g>
            {/* Back leg */}
            <path d="M140 70 L112 94 L106 110" stroke={MUTED} strokeWidth="5" strokeLinecap="round" fill="none" />
            {/* Front leg */}
            <path d="M140 70 L166 90 L168 110" stroke={CREAM} strokeWidth="5" strokeLinecap="round" fill="none" />
            <text x="164" y="48" fill={MINT} fontSize="9.5" fontFamily="monospace">TALL POSTURE</text>
          </g>
        )
      };

    case '90-90-hip-switches':
      return {
        caption: 'Rotate both knees smoothly side to side',
        svg: (
          <g>
            {/* Seated hips top-down */}
            <ellipse cx="140" cy="90" rx="22" ry="11" fill={CREAM} fillOpacity="0.9" />
            {/* Left knee */}
            <path d="M124 88 L90 54 L66 64" stroke={LIME} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none">
              <animate attributeName="d" values="M124 88 L90 54 L66 64;M124 88 L108 42 L84 42;M124 88 L90 54 L66 64" dur="3.8s" repeatCount="indefinite" />
            </path>
            {/* Right knee */}
            <path d="M156 88 L190 54 L214 64" stroke={MINT} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none">
              <animate attributeName="d" values="M156 88 L190 54 L214 64;M156 88 L172 42 L196 42;M156 88 L190 54 L214 64" dur="3.8s" repeatCount="indefinite" />
            </path>
            {/* Arc arrows */}
            <path d="M98 30 Q140 16 182 30" stroke={MINT} strokeWidth="2" strokeDasharray="4 3" fill="none" />
            <text x="108" y="122" fill={MINT} fontSize="9.5" fontFamily="monospace">4s SWITCH</text>
          </g>
        )
      };

    case 'supine-hip-ir':
      return {
        caption: 'Drop one knee inward · pain-free arc',
        svg: (
          <g>
            <ellipse cx="140" cy="96" rx="28" ry="12" fill={CREAM} fillOpacity="0.22" stroke={CREAM} strokeWidth="1.5" />
            {/* Stationary leg */}
            <circle cx="176" cy="54" r="9" fill={MUTED} />
            <line x1="176" y1="63" x2="176" y2="96" stroke={MUTED} strokeWidth="5" strokeLinecap="round" />
            {/* Rotating inward leg */}
            <line x1="108" y1="96" x2="122" y2="54" stroke={LIME} strokeWidth="6" strokeLinecap="round">
              <animate attributeName="x2" values="102;134;102" dur="3.2s" repeatCount="indefinite" />
              <animate attributeName="y2" values="50;64;50" dur="3.2s" repeatCount="indefinite" />
            </line>
            <circle cx="122" cy="54" r="8" fill={LIME}>
              <animate attributeName="cx" values="102;134;102" dur="3.2s" repeatCount="indefinite" />
              <animate attributeName="cy" values="50;64;50" dur="3.2s" repeatCount="indefinite" />
            </circle>
            <text x="90" y="128" fill={LIME} fontSize="9.5" fontFamily="monospace">CONTROLLED IN</text>
          </g>
        )
      };

    case 'side-lying-hip-abd':
      return {
        caption: 'Heel slightly back · side-glute lift',
        svg: (
          <g>
            {/* Torso + bottom leg */}
            <circle cx="66" cy="96" r="9" fill={CREAM} />
            <line x1="78" y1="98" x2="146" y2="98" stroke={CREAM} strokeWidth="6" strokeLinecap="round" />
            <line x1="146" y1="100" x2="226" y2="104" stroke={MUTED} strokeWidth="5" strokeLinecap="round" />
            {/* Lifting top leg */}
            <line x1="146" y1="96" x2="226" y2="62" stroke={LIME} strokeWidth="6" strokeLinecap="round">
              <animate attributeName="y2" values="92;52;92" dur="3.2s" repeatCount="indefinite" />
            </line>
            <circle cx="146" cy="94" r="7" fill={MINT} fillOpacity="0.4" />
            <text x="148" y="34" fill={LIME} fontSize="9.5" fontFamily="monospace">2s UP · 3s DOWN</text>
          </g>
        )
      };

    /* -------------------- GROIN / ADDUCTORS -------------------- */
    case 'ball-squeeze-isometric':
      return {
        caption: 'Squeeze football gently at 60% effort',
        svg: (
          <g>
            {/* Knees top view */}
            <line x1="102" y1="112" x2="102" y2="64" stroke={CREAM} strokeWidth="8" strokeLinecap="round">
              <animate attributeName="x2" values="98;112;98" dur="2.4s" repeatCount="indefinite" />
            </line>
            <line x1="178" y1="112" x2="178" y2="64" stroke={CREAM} strokeWidth="8" strokeLinecap="round">
              <animate attributeName="x2" values="182;168;182" dur="2.4s" repeatCount="indefinite" />
            </line>
            {/* Ball */}
            <circle cx="140" cy="64" r="18" fill="#181B21" stroke={LIME} strokeWidth="2.5">
              <animate attributeName="rx" values="18;15;18" dur="2.4s" repeatCount="indefinite" />
            </circle>
            {/* Inward arrows */}
            <path d="M74 64 L90 64 M206 64 L190 64" stroke={MINT} strokeWidth="2.5" strokeLinecap="round" />
            <text x="98" y="30" fill={LIME} fontSize="9.5" fontFamily="monospace">ISOMETRIC SQUEEZE</text>
          </g>
        )
      };

    case 'long-lever-squeeze':
      return {
        caption: 'Long-lever ankle squeeze · ramp smoothly',
        svg: (
          <g>
            <line x1="108" y1="118" x2="122" y2="48" stroke={CREAM} strokeWidth="7" strokeLinecap="round">
              <animate attributeName="x2" values="118;126;118" dur="2.6s" repeatCount="indefinite" />
            </line>
            <line x1="172" y1="118" x2="158" y2="48" stroke={CREAM} strokeWidth="7" strokeLinecap="round">
              <animate attributeName="x2" values="162;154;162" dur="2.6s" repeatCount="indefinite" />
            </line>
            <circle cx="140" cy="52" r="14" fill="#181B21" stroke={LIME} strokeWidth="2.5" />
            <path d="M84 52 L102 52 M196 52 L178 52" stroke={MINT} strokeWidth="2.5" strokeLinecap="round" />
            <text x="94" y="26" fill={LIME} fontSize="9.5" fontFamily="monospace">STRAIGHT-LEG HOLD</text>
          </g>
        )
      };

    case 'short-lever-copenhagen':
      return {
        caption: 'Top knee on bench · hold straight plank',
        svg: (
          <g>
            {/* Bench */}
            <rect x="176" y="78" width="54" height="32" rx="4" fill="#1E222A" stroke={MUTED} strokeWidth="1" />
            {/* Side plank body */}
            <line x1="78" y1="98" x2="78" y2="74" stroke={CREAM} strokeWidth="5" strokeLinecap="round" />
            <circle cx="66" cy="64" r="8" fill={CREAM} />
            <path d="M78 74 L142 74 L196 74" stroke={LIME} strokeWidth="6" strokeLinecap="round" fill="none">
              <animate attributeName="d" values="M78 74 L142 84 L196 74;M78 74 L142 70 L196 74;M78 74 L142 70 L196 74;M78 74 L142 84 L196 74" dur="3.6s" repeatCount="indefinite" />
            </path>
            <line x1="142" y1="78" x2="184" y2="96" stroke={MUTED} strokeWidth="4.5" strokeLinecap="round" />
            <text x="94" y="42" fill={LIME} fontSize="9.5" fontFamily="monospace">20s / SIDE</text>
          </g>
        )
      };

    /* -------------------- HAMSTRING -------------------- */
    case 'supine-heel-dig-iso':
      return {
        caption: 'Drive heel softly down · calm hamstring hold',
        svg: (
          <g>
            <rect x="192" y="88" width="44" height="22" rx="4" fill="#1E222A" />
            <circle cx="66" cy="96" r="9" fill={CREAM} />
            <line x1="78" y1="104" x2="138" y2="104" stroke={CREAM} strokeWidth="6" strokeLinecap="round" />
            <path d="M138 104 L172 72 L208 86" stroke={CREAM} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            {/* Hamstring glow */}
            <ellipse cx="158" cy="92" rx="14" ry="6" fill={LIME} fillOpacity="0.35">
              <animate attributeName="fill-opacity" values="0.2;0.6;0.2" dur="2.4s" repeatCount="indefinite" />
            </ellipse>
            {/* Down arrow at heel */}
            <path d="M210 64 L210 80" stroke={MINT} strokeWidth="2.5" strokeLinecap="round">
              <animate attributeName="y1" values="58;66;58" dur="2.4s" repeatCount="indefinite" />
            </path>
            <text x="150" y="46" fill={MINT} fontSize="9.5" fontFamily="monospace">HEEL PRESS</text>
          </g>
        )
      };

    case 'long-lever-bridge':
      return {
        caption: '120° knees · lift hips 5–10 cm',
        svg: (
          <g>
            <circle cx="64" cy="100" r="9" fill={CREAM} />
            <path d="M78 104 L138 82 L198 76 L236 108" stroke={CREAM} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none">
              <animate attributeName="d" values="M78 104 L138 104 L198 78 L236 108;M78 104 L138 80 L198 74 L236 108;M78 104 L138 80 L198 74 L236 108;M78 104 L138 104 L198 78 L236 108" dur="4s" repeatCount="indefinite" />
            </path>
            <circle cx="170" cy="84" r="9" fill={LIME} fillOpacity="0.38">
              <animate attributeName="fill-opacity" values="0.15;0.55;0.55;0.15" dur="4s" repeatCount="indefinite" />
            </circle>
            <text x="116" y="48" fill={LIME} fontSize="9.5" fontFamily="monospace">LONG-LEVER HOLD</text>
          </g>
        )
      };

    case 'b-stance-rdl-bw':
      return {
        caption: 'Slide hips back · flat neutral spine',
        svg: (
          <g>
            {/* Front leg anchored */}
            <line x1="140" y1="68" x2="146" y2="110" stroke={CREAM} strokeWidth="6" strokeLinecap="round" />
            {/* Kickstand back leg */}
            <line x1="138" y1="68" x2="116" y2="110" stroke={MUTED} strokeWidth="4.5" strokeLinecap="round" />
            {/* Torso hinging */}
            <g>
              <line x1="140" y1="68" x2="184" y2="34" stroke={LIME} strokeWidth="6" strokeLinecap="round">
                <animate attributeName="x2" values="146;196;146" dur="3.8s" repeatCount="indefinite" />
                <animate attributeName="y2" values="28;56;28" dur="3.8s" repeatCount="indefinite" />
              </line>
              <circle cx="188" cy="30" r="8" fill={CREAM}>
                <animate attributeName="cx" values="146;204;146" dur="3.8s" repeatCount="indefinite" />
                <animate attributeName="cy" values="20;52;20" dur="3.8s" repeatCount="indefinite" />
              </circle>
            </g>
            <path d="M126 68 L104 68" stroke={MINT} strokeWidth="2" strokeDasharray="3 3" />
            <text x="72" y="42" fill={MINT} fontSize="9.5" fontFamily="monospace">HIPS BACK</text>
          </g>
        )
      };

    case 'gentle-nerve-glide':
      return {
        caption: 'Smooth knee pump · zero sharp stretch',
        svg: (
          <g>
            <circle cx="68" cy="98" r="9" fill={CREAM} />
            <line x1="80" y1="104" x2="142" y2="104" stroke={CREAM} strokeWidth="6" strokeLinecap="round" />
            {/* Thigh held vertical */}
            <line x1="142" y1="104" x2="146" y2="62" stroke={CREAM} strokeWidth="6" strokeLinecap="round" />
            {/* Lower leg gently extending */}
            <line x1="146" y1="62" x2="196" y2="34" stroke={LIME} strokeWidth="5.5" strokeLinecap="round">
              <animate attributeName="x2" values="176;192;176" dur="3.2s" repeatCount="indefinite" />
              <animate attributeName="y2" values="62;26;62" dur="3.2s" repeatCount="indefinite" />
            </line>
            <text x="164" y="90" fill={MINT} fontSize="9.5" fontFamily="monospace">EASY GLIDE</text>
          </g>
        )
      };

    /* -------------------- FOOTBALL DRILLS -------------------- */
    case 'sole-roll-rhythm':
      return {
        isFootball: true,
        caption: 'Ball rolling smoothly foot-to-foot',
        svg: (
          <g>
            {/* Feet */}
            <ellipse cx="96" cy="82" rx="14" ry="8" fill={CREAM} />
            <ellipse cx="184" cy="82" rx="14" ry="8" fill={CREAM} />
            {/* Rolling ball */}
            <circle cx="140" cy="64" r="10" fill={LIME}>
              <animate attributeName="cx" values="102;178;102" dur="2.2s" repeatCount="indefinite" />
            </circle>
            <line x1="102" y1="64" x2="178" y2="64" stroke={MINT} strokeWidth="1.5" strokeDasharray="4 4" />
            <text x="92" y="34" fill={MINT} fontSize="9.5" fontFamily="monospace">SOLE ROLL RHYTHM</text>
          </g>
        )
      };

    case 'wall-one-touch-rhythm':
      return {
        isFootball: true,
        caption: 'Firm pass into wall · cushioned first touch',
        svg: (
          <g>
            {/* Wall */}
            <rect x="46" y="24" width="12" height="92" rx="3" fill="#2A303C" stroke={MUTED} strokeWidth="1" />
            {/* Player */}
            <circle cx="212" cy="70" r="12" fill={CREAM} />
            {/* Pass line */}
            <line x1="62" y1="70" x2="196" y2="70" stroke={MINT} strokeWidth="1.5" strokeDasharray="4 4" />
            {/* Ball moving back & forth */}
            <circle cx="130" cy="70" r="9" fill={LIME}>
              <animate attributeName="cx" values="194;66;194" dur="2s" repeatCount="indefinite" />
            </circle>
            <text x="92" y="34" fill={MINT} fontSize="9.5" fontFamily="monospace">1–2 TOUCH WALL</text>
          </g>
        )
      };

    case 'two-touch-scan':
      return {
        isFootball: true,
        caption: 'Wall pass → scan → escape through gate',
        svg: (
          <g>
            <rect x="34" y="24" width="10" height="92" rx="2" fill="#2A303C" />
            {/* Escape gates */}
            <polygon points="184,32 194,46 174,46" fill={MINT} />
            <polygon points="184,108 194,94 174,94" fill={MINT} />
            {/* Player */}
            <circle cx="164" cy="70" r="10" fill={CREAM} />
            {/* Ball path */}
            <path d="M156 70 L50 70 L156 70 L204 42" stroke={MINT} strokeWidth="1.5" strokeDasharray="4 4" fill="none" />
            <circle r="8" fill={LIME}>
              <animateMotion dur="3s" repeatCount="indefinite" path="M156 70 L50 70 L156 70 L206 40" />
            </circle>
            <text x="96" y="30" fill={MINT} fontSize="9.5" fontFamily="monospace">SCAN &amp; ESCAPE</text>
          </g>
        )
      };

    case 'cone-weave-controlled':
      return {
        isFootball: true,
        caption: 'Close inside-outside weave through 5 cones',
        svg: (
          <g>
            {[60, 100, 140, 180, 220].map((x) => (
              <polygon key={x} points={`${x},62 ${x - 7},78 ${x + 7},78`} fill="#F4B942" />
            ))}
            <path
              d="M36 70 Q60 40 80 70 Q100 100 120 70 Q140 40 160 70 Q180 100 200 70 Q220 40 244 70"
              stroke={MINT}
              strokeWidth="1.5"
              strokeDasharray="4 3"
              fill="none"
            />
            <circle r="8" fill={LIME}>
              <animateMotion
                dur="3.6s"
                repeatCount="indefinite"
                path="M36 70 Q60 40 80 70 Q100 100 120 70 Q140 40 160 70 Q180 100 200 70 Q220 40 244 70"
              />
            </circle>
          </g>
        )
      };

    case 'pass-tempo-diamond':
      return {
        isFootball: true,
        caption: 'Pass → shuffle cone → receive on half-turn',
        svg: (
          <g>
            <rect x="34" y="24" width="10" height="92" rx="2" fill="#2A303C" />
            <polygon points="160,36 153,48 167,48" fill="#F4B942" />
            <polygon points="160,104 153,92 167,92" fill="#F4B942" />
            <polygon points="212,70 205,82 219,82" fill="#F4B942" />
            <path d="M160 44 L48 70 L160 96 L208 70 Z" stroke={MINT} strokeWidth="1.5" strokeDasharray="4 4" fill="none" />
            <circle r="8" fill={LIME}>
              <animateMotion dur="3.4s" repeatCount="indefinite" path="M160 44 L48 70 L160 96 L208 70 L160 44" />
            </circle>
          </g>
        )
      };

    case 'lateral-cut-agility':
      return {
        isFootball: true,
        caption: 'Brake smoothly over 3 steps · 45° cut',
        svg: (
          <g>
            <polygon points="130,62 122,78 138,78" fill="#F4B942" />
            <polygon points="218,30 212,42 224,42" fill={MINT} />
            <polygon points="218,110 212,98 224,98" fill={MINT} />
            <path d="M40 70 L130 70 L214 36" stroke={MINT} strokeWidth="2" strokeDasharray="4 4" fill="none" />
            <circle r="9" fill={LIME}>
              <animateMotion dur="2.8s" repeatCount="indefinite" path="M40 70 L130 70 L214 36" />
            </circle>
            <text x="58" y="34" fill={LIME} fontSize="9.5" fontFamily="monospace">BRAKE &amp; CUT</text>
          </g>
        )
      };

    case 'cut-and-strike':
      return {
        isFootball: true,
        caption: 'Inside cut → set touch → corner finish',
        svg: (
          <g>
            {/* Goal */}
            <path d="M244 36 L256 36 L256 104 L244 104" stroke={CREAM} strokeWidth="3" fill="none" />
            <polygon points="122,68 115,80 129,80" fill="#F4B942" />
            <path d="M46 92 L122 52 L248 48" stroke={MINT} strokeWidth="2" strokeDasharray="4 4" fill="none" />
            <circle r="8" fill={LIME}>
              <animateMotion dur="2.6s" repeatCount="indefinite" path="M46 92 L122 52 L248 48" />
            </circle>
            <text x="56" y="32" fill={LIME} fontSize="9.5" fontFamily="monospace">CUT &amp; STRIKE</text>
          </g>
        )
      };

    case 'placed-curlers':
      return {
        isFootball: true,
        caption: 'Smooth inside-foot curl to far corner',
        svg: (
          <g>
            <path d="M244 32 L256 32 L256 108 L244 108" stroke={CREAM} strokeWidth="3" fill="none" />
            <circle cx="246" cy="42" r="5" fill="#F26D6D" />
            <circle cx="246" cy="98" r="5" fill="#F26D6D" />
            <path d="M52 84 Q162 20 246 42" stroke={MINT} strokeWidth="2" strokeDasharray="5 4" fill="none" />
            <circle r="8" fill={LIME}>
              <animateMotion dur="2.4s" repeatCount="indefinite" path="M52 84 Q162 20 246 42" />
            </circle>
            <text x="56" y="30" fill={MINT} fontSize="9.5" fontFamily="monospace">PLACED CURLER</text>
          </g>
        )
      };

    default:
      return {
        caption: 'Controlled movement demo',
        svg: (
          <g>
            <circle cx="140" cy="70" r="18" fill={LIME} fillOpacity="0.25" stroke={LIME} strokeWidth="2">
              <animate attributeName="r" values="14;22;14" dur="2.6s" repeatCount="indefinite" />
            </circle>
          </g>
        )
      };
  }
}

export function ExerciseVisual({ id, title, kind, compact }: Props) {
  const { svg, caption, isFootball } = renderGraphic(id);
  const footballMode = kind === 'football' || Boolean(isFootball);

  return (
    <div
      className={`relative rounded-xl overflow-hidden bg-[#0B0C0E] border border-white/[0.08] ${
        compact ? 'h-[104px]' : 'h-[156px]'
      }`}
    >
      <svg
        viewBox="0 0 280 140"
        className="w-full h-full"
        role="img"
        aria-label={title ? `Animated demonstration of ${title}` : caption}
      >
        <GridBg isFootball={footballMode} />
        {svg}
      </svg>
      <div className="pointer-events-none absolute bottom-1.5 right-2 px-2 py-0.5 rounded bg-black/70 text-[9px] font-mono-num uppercase tracking-wider text-[#9A9CA3]">
        {caption}
      </div>
    </div>
  );
}
