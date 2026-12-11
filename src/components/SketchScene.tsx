import React from 'react';

export type SceneKey =
  | 's1-start'
  | 's1-incident'
  | 's1-climax-a'
  | 's1-climax-b'
  | 's1-res-a'
  | 's1-res-b'
  | 's1-end-a'
  | 's1-end-b'
  | 's2-start'
  | 's2-incident'
  | 's2-climax-a'
  | 's2-climax-b'
  | 's2-res-a'
  | 's2-res-b'
  | 's2-end-a'
  | 's2-end-b'
  | 's3-start'
  | 's3-incident'
  | 's3-climax-a'
  | 's3-climax-b'
  | 's3-res-a'
  | 's3-res-b'
  | 's3-end-a'
  | 's3-end-b';

interface Props {
  scene: SceneKey;
  className?: string;
}

const INK = '#262322';

/** Reusable sketchy character helper (semi-pro indie comic sketchbook style) */
const Person: React.FC<{
  x: number;
  y: number;
  scale?: number;
  shirt: string;
  hijab?: string;
  mood?: 'happy' | 'worried' | 'sad' | 'relieved' | 'shocked';
  armPose?: 'wave' | 'down' | 'head' | 'reach' | 'hug';
}> = ({
  x,
  y,
  scale = 1,
  shirt,
  hijab,
  mood = 'happy',
  armPose = 'down',
}) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    {/* Body watercolor wash */}
    <path
      d="M -18 22 Q -22 65 -14 82 L 14 82 Q 22 65 18 22 Q 0 14 -18 22 Z"
      fill={shirt}
      opacity="0.88"
    />
    {/* Hijab / Hair */}
    {hijab ? (
      <path
        d="M -18 -6 Q -22 -28 0 -28 Q 22 -28 18 -4 Q 24 18 16 32 Q 0 38 -16 32 Q -24 16 -18 -6 Z"
        fill={hijab}
        opacity="0.92"
        stroke={INK}
        strokeWidth="2.2"
      />
    ) : (
      <path
        d="M -15 -14 Q -12 -28 2 -27 Q 17 -26 15 -12 Q 8 -18 -4 -17 Z"
        fill="#3b3330"
        stroke={INK}
        strokeWidth="1.8"
      />
    )}
    {/* Head */}
    <circle
      cx="0"
      cy="-8"
      r="14"
      fill="#f5d5b8"
      stroke={INK}
      strokeWidth="2.2"
    />
    {/* Eyes */}
    {mood === 'sad' || mood === 'worried' ? (
      <>
        <path d="M -7 -10 Q -4 -8 -2 -10" fill="none" stroke={INK} strokeWidth="2" />
        <path d="M 2 -10 Q 5 -8 8 -10" fill="none" stroke={INK} strokeWidth="2" />
      </>
    ) : mood === 'shocked' ? (
      <>
        <circle cx="-5" cy="-10" r="2.4" fill={INK} />
        <circle cx="5" cy="-10" r="2.4" fill={INK} />
      </>
    ) : (
      <>
        <circle cx="-5" cy="-10" r="1.8" fill={INK} />
        <circle cx="5" cy="-10" r="1.8" fill={INK} />
      </>
    )}
    {/* Mouth */}
    {mood === 'happy' || mood === 'relieved' ? (
      <path d="M -5 -2 Q 0 3 5 -2" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
    ) : mood === 'shocked' ? (
      <ellipse cx="0" cy="-1" rx="3" ry="4" fill="none" stroke={INK} strokeWidth="2" />
    ) : (
      <path d="M -5 1 Q 0 -3 5 1" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
    )}
    {/* Body Ink Outline */}
    <path
      d="M -17 20 Q -21 62 -14 82 L 14 82 Q 21 62 17 20 Q 0 13 -17 20 Z"
      fill="none"
      stroke={INK}
      strokeWidth="2.3"
      strokeLinecap="round"
    />
    {/* Arms */}
    {armPose === 'wave' && (
      <>
        <path d="M 16 26 Q 34 10 38 -8" fill="none" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
        <path d="M -16 26 Q -24 48 -18 62" fill="none" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
      </>
    )}
    {armPose === 'head' && (
      <>
        <path d="M -16 26 Q -30 14 -14 -4" fill="none" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
        <path d="M 16 26 Q 28 16 14 -2" fill="none" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
      </>
    )}
    {armPose === 'reach' && (
      <>
        <path d="M 16 28 Q 36 32 48 26" fill="none" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
        <path d="M -16 28 Q -24 46 -18 60" fill="none" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
      </>
    )}
    {armPose === 'hug' && (
      <>
        <path d="M -16 28 Q -28 42 -8 46" fill="none" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
        <path d="M 16 28 Q 28 42 8 46" fill="none" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
      </>
    )}
    {armPose === 'down' && (
      <>
        <path d="M -16 26 Q -24 48 -18 64" fill="none" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
        <path d="M 16 26 Q 24 48 18 64" fill="none" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
      </>
    )}
    {/* Legs */}
    <path d="M -8 82 L -10 112" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
    <path d="M 8 82 L 10 112" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
  </g>
);

const TerraceHouse: React.FC<{ x: number; y: number; warm?: boolean }> = ({
  x,
  y,
  warm = true,
}) => (
  <g transform={`translate(${x}, ${y})`}>
    {/* Wall */}
    <rect
      x="0"
      y="40"
      width="175"
      height="110"
      fill={warm ? '#fff3d6' : '#dfe5ec'}
      stroke={INK}
      strokeWidth="2.4"
      rx="3"
    />
    {/* Pitched Malaysian Terrace Roof */}
    <path
      d="M -14 44 L 88 -12 L 190 44 Z"
      fill={warm ? '#d97757' : '#7b8794'}
      stroke={INK}
      strokeWidth="2.5"
      strokeLinejoin="round"
    />
    {/* Porch Awning */}
    <path
      d="M 12 90 L 122 90 L 112 72 L 22 72 Z"
      fill={warm ? '#b45309' : '#64748b'}
      opacity="0.85"
      stroke={INK}
      strokeWidth="2"
    />
    {/* Door */}
    <rect
      x="28"
      y="94"
      width="32"
      height="56"
      fill={warm ? '#9a5b32' : '#52606d'}
      stroke={INK}
      strokeWidth="2.2"
    />
    {/* Window */}
    <rect
      x="82"
      y="96"
      width="62"
      height="36"
      fill={warm ? '#fde68a' : '#cbd5e1'}
      stroke={INK}
      strokeWidth="2.2"
    />
    <line x1="113" y1="96" x2="113" y2="132" stroke={INK} strokeWidth="1.8" />
    <line x1="82" y1="114" x2="144" y2="114" stroke={INK} strokeWidth="1.8" />
  </g>
);

const RainLines: React.FC<{ count?: number }> = ({ count = 24 }) => (
  <g stroke="#64748b" strokeWidth="1.5" opacity="0.55" strokeLinecap="round">
    {Array.from({ length: count }).map((_, i) => {
      const rx = ((i * 47) % 580) + 15;
      const ry = ((i * 63) % 260) + 10;
      return <line key={i} x1={rx} y1={ry} x2={rx - 14} y2={ry + 32} />;
    })}
  </g>
);

export const SketchScene: React.FC<Props> = ({ scene, className = '' }) => {
  const uid = `sk-${scene}`;

  const renderArtwork = () => {
    switch (scene) {
      /* ================= STORY 1: BREADWINNER'S SUDDEN EXIT ================= */
      case 's1-start':
        return (
          <g>
            {/* Morning Golden Watercolor Wash */}
            <ellipse cx="470" cy="70" rx="140" ry="95" fill="#fde68a" opacity="0.65" />
            <ellipse cx="140" cy="295" rx="220" ry="60" fill="#bbf7d0" opacity="0.45" />
            <circle cx="485" cy="64" r="34" fill="#fbbf24" opacity="0.8" />
            {/* House */}
            <TerraceHouse x={36} y={115} warm />
            {/* Wife & 2 kids waving at porch */}
            <Person x={245} y={196} scale={0.78} shirt="#6ee7b7" hijab="#0f766e" mood="happy" armPose="wave" />
            <Person x={288} y={228} scale={0.52} shirt="#93c5fd" mood="happy" armPose="wave" />
            <Person x={316} y={232} scale={0.48} shirt="#fda4af" mood="happy" />
            {/* Dad smiling waving goodbye with work bag */}
            <Person x={410} y={185} scale={0.92} shirt="#3b82f6" mood="happy" armPose="wave" />
            <rect x="372" y="242" width="26" height="20" rx="3" fill="#78350f" stroke={INK} strokeWidth="2" />
            {/* Simple car nose */}
            <path d="M 480 258 Q 505 224 560 226 L 600 226 L 600 286 L 478 286 Z" fill="#94a3b8" stroke={INK} strokeWidth="2.3" />
            <circle cx="515" cy="286" r="14" fill="#334155" stroke={INK} strokeWidth="2.2" />
            {/* Ground line */}
            <path d="M 15 292 Q 300 286 585 294" fill="none" stroke={INK} strokeWidth="2.2" />
          </g>
        );

      case 's1-incident':
        return (
          <g>
            {/* Stormy Dusk Wash */}
            <rect x="0" y="0" width="600" height="340" fill="#cbd5e1" opacity="0.45" />
            <ellipse cx="180" cy="140" rx="180" ry="110" fill="#94a3b8" opacity="0.45" />
            <ellipse cx="220" cy="175" rx="65" ry="42" fill="#fb7185" opacity="0.38" />
            <RainLines count={26} />
            {/* Split Sketch Divider */}
            <path d="M 328 18 Q 316 170 330 324" fill="none" stroke={INK} strokeWidth="2.4" strokeDasharray="7 5" />
            {/* Left Side: Roadside Ambulance */}
            <path d="M 20 262 Q 170 254 310 264" fill="none" stroke={INK} strokeWidth="2.4" />
            <rect x="64" y="180" width="150" height="72" rx="8" fill="#ffffff" stroke={INK} strokeWidth="2.5" />
            <path d="M 214 200 L 252 204 L 266 232 L 266 252 L 214 252 Z" fill="#e2e8f0" stroke={INK} strokeWidth="2.4" />
            {/* Red Cross & Flashing Siren */}
            <path d="M 128 202 L 128 232 M 113 217 L 143 217" stroke="#e11d48" strokeWidth="7" strokeLinecap="round" />
            <rect x="194" y="168" width="22" height="12" rx="4" fill="#e11d48" stroke={INK} strokeWidth="1.8" />
            <path d="M 205 150 L 205 162 M 182 158 L 192 166 M 228 158 L 218 166" stroke="#e11d48" strokeWidth="2.6" strokeLinecap="round" />
            <circle cx="105" cy="256" r="16" fill="#334155" stroke={INK} strokeWidth="2.3" />
            <circle cx="238" cy="256" r="16" fill="#334155" stroke={INK} strokeWidth="2.3" />
            {/* Right Side: Shocked Wife Receiving Phone Call */}
            <ellipse cx="470" cy="180" rx="105" ry="95" fill="#fecdd3" opacity="0.35" />
            <Person x={465} y={168} scale={1.08} shirt="#6ee7b7" hijab="#0f766e" mood="shocked" armPose="head" />
            {/* Glowing phone */}
            <rect x="480" y="144" width="14" height="24" rx="3" fill="#fef08a" stroke={INK} strokeWidth="2" />
            {/* Worried child tugging */}
            <Person x={392} y={222} scale={0.58} shirt="#93c5fd" mood="worried" />
          </g>
        );

      case 's1-climax-a':
        return (
          <g>
            {/* Cold Anxious Wash */}
            <ellipse cx="300" cy="170" rx="260" ry="135" fill="#cbd5e1" opacity="0.55" />
            <ellipse cx="430" cy="135" rx="105" ry="75" fill="#fda4af" opacity="0.4" />
            {/* Dining Table */}
            <rect x="60" y="218" width="480" height="18" rx="4" fill="#cbd5e1" stroke={INK} strokeWidth="2.4" />
            <line x1="95" y1="236" x2="95" y2="315" stroke={INK} strokeWidth="3" />
            <line x1="505" y1="236" x2="505" y2="315" stroke={INK} strokeWidth="3" />
            {/* Distressed Mom Head in Hands */}
            <Person x={185} y={145} scale={1.0} shirt="#94a3b8" hijab="#475569" mood="sad" armPose="head" />
            {/* Stack of Unpaid Bills */}
            <g transform="translate(275, 175)">
              <rect x="0" y="18" width="66" height="26" fill="#fff1f2" stroke={INK} strokeWidth="2" transform="rotate(-6)" />
              <rect x="10" y="8" width="66" height="26" fill="#ffe4e6" stroke={INK} strokeWidth="2" transform="rotate(4)" />
              <line x1="20" y1="18" x2="62" y2="18" stroke="#e11d48" strokeWidth="2.5" />
              <line x1="20" y1="26" x2="52" y2="26" stroke="#94a3b8" strokeWidth="2" />
            </g>
            {/* Bank Passbook with Heavy Padlock Metaphor */}
            <g transform="translate(390, 128)">
              <rect x="0" y="42" width="108" height="46" rx="5" fill="#e2e8f0" stroke={INK} strokeWidth="2.4" />
              <line x1="14" y1="58" x2="90" y2="58" stroke="#64748b" strokeWidth="2.5" />
              <line x1="14" y1="72" x2="64" y2="72" stroke="#64748b" strokeWidth="2" />
              {/* Big Heavy Lock */}
              <path d="M 38 42 L 38 22 Q 54 4 70 22 L 70 42" fill="none" stroke={INK} strokeWidth="5.5" strokeLinecap="round" />
              <rect x="26" y="38" width="56" height="44" rx="7" fill="#e11d48" opacity="0.9" stroke={INK} strokeWidth="2.6" />
              <circle cx="54" cy="57" r="6" fill="#fff1f2" />
              <line x1="54" y1="63" x2="54" y2="72" stroke="#fff1f2" strokeWidth="3.5" strokeLinecap="round" />
            </g>
            {/* Stress Scribble Cloud */}
            <path d="M 155 82 Q 168 62 184 78 Q 202 60 212 82 Q 192 94 166 90 Z" fill="none" stroke="#be123c" strokeWidth="2.2" />
          </g>
        );

      case 's1-climax-b':
        return (
          <g>
            {/* Warm Comforting Amber + Emerald Wash */}
            <ellipse cx="300" cy="175" rx="260" ry="135" fill="#d1fae5" opacity="0.55" />
            <ellipse cx="300" cy="150" rx="135" ry="90" fill="#fef3c7" opacity="0.7" />
            {/* Dining Table */}
            <rect x="70" y="220" width="460" height="18" rx="4" fill="#fde68a" stroke={INK} strokeWidth="2.4" />
            <line x1="105" y1="238" x2="105" y2="315" stroke={INK} strokeWidth="3" />
            <line x1="495" y1="238" x2="495" y2="315" stroke={INK} strokeWidth="3" />
            {/* Relieved Mom */}
            <Person x={175} y={146} scale={1.0} shirt="#6ee7b7" hijab="#0f766e" mood="relieved" armPose="reach" />
            {/* Empathetic Advisor Across Table */}
            <Person x={425} y={146} scale={1.0} shirt="#1d4ed8" mood="happy" armPose="down" />
            {/* Glowing Protected Envelope + Shield */}
            <g transform="translate(262, 132)">
              <path
                d="M 38 0 L 74 14 L 74 44 Q 74 72 38 86 Q 2 72 2 44 L 2 14 Z"
                fill="#10b981"
                opacity="0.9"
                stroke={INK}
                strokeWidth="2.5"
              />
              <path d="M 22 44 L 34 56 L 56 30" fill="none" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
            </g>
            {/* Warm Rays */}
            <path d="M 300 105 L 300 84 M 255 120 L 238 106 M 345 120 L 362 106" stroke="#f59e0b" strokeWidth="3" strokeLinecap="round" />
          </g>
        );

      case 's1-res-a':
        return (
          <g>
            {/* Muted Somber Wash */}
            <ellipse cx="290" cy="180" rx="250" ry="130" fill="#cbd5e1" opacity="0.5" />
            {/* Doorframe */}
            <rect x="335" y="54" width="125" height="236" fill="#e2e8f0" stroke={INK} strokeWidth="2.6" />
            {/* Moving Cardboard Boxes Stacked */}
            <rect x="44" y="214" width="84" height="74" fill="#d6b895" stroke={INK} strokeWidth="2.4" />
            <line x1="44" y1="234" x2="128" y2="234" stroke={INK} strokeWidth="1.8" />
            <rect x="64" y="152" width="70" height="62" fill="#e5cba8" stroke={INK} strokeWidth="2.4" />
            <rect x="134" y="232" width="68" height="56" fill="#c7a57c" stroke={INK} strokeWidth="2.4" />
            {/* Exhausted Mom Asking Relative for Help */}
            <Person x={275} y={176} scale={0.95} shirt="#94a3b8" hijab="#475569" mood="sad" armPose="reach" />
            <Person x={392} y={174} scale={0.96} shirt="#cbd5e1" mood="worried" armPose="down" />
            <path d="M 18 292 L 582 292" stroke={INK} strokeWidth="2.4" />
          </g>
        );

      case 's1-res-b':
        return (
          <g>
            {/* Sunny Morning Kitchen Wash */}
            <ellipse cx="320" cy="160" rx="260" ry="130" fill="#fef3c7" opacity="0.6" />
            <ellipse cx="160" cy="240" rx="140" ry="75" fill="#bbf7d0" opacity="0.45" />
            {/* Bright Window */}
            <rect x="415" y="42" width="120" height="96" fill="#bae6fd" stroke={INK} strokeWidth="2.4" />
            <circle cx="505" cy="70" r="18" fill="#fbbf24" />
            <line x1="475" y1="42" x2="475" y2="138" stroke={INK} strokeWidth="2" />
            {/* Kitchen Counter */}
            <rect x="45" y="218" width="240" height="72" fill="#fde68a" opacity="0.7" stroke={INK} strokeWidth="2.4" />
            {/* Paid Receipt Checkmark on Counter */}
            <rect x="72" y="188" width="44" height="30" fill="#ffffff" stroke={INK} strokeWidth="2" />
            <path d="M 84 203 L 92 211 L 106 195" fill="none" stroke="#059669" strokeWidth="3.5" strokeLinecap="round" />
            {/* Smiling Mom Packing Lunch */}
            <Person x={210} y={168} scale={0.92} shirt="#34d399" hijab="#0f766e" mood="happy" armPose="reach" />
            {/* Two Happy Kids in School Uniforms */}
            <Person x={350} y={208} scale={0.65} shirt="#ffffff" mood="happy" armPose="wave" />
            <rect x="330" y="232" width="14" height="24" rx="3" fill="#2563eb" stroke={INK} strokeWidth="1.8" />
            <Person x={425} y={214} scale={0.6} shirt="#ffffff" mood="happy" />
            <rect x="438" y="236" width="14" height="22" rx="3" fill="#e11d48" stroke={INK} strokeWidth="1.8" />
            <path d="M 18 292 L 582 292" stroke={INK} strokeWidth="2.4" />
          </g>
        );

      case 's1-end-a':
        return (
          <g>
            {/* Cloudy Sad Wash */}
            <rect x="0" y="0" width="600" height="340" fill="#e2e8f0" opacity="0.55" />
            <ellipse cx="180" cy="75" rx="95" ry="34" fill="#94a3b8" opacity="0.6" />
            <ellipse cx="420" cy="65" rx="115" ry="36" fill="#94a3b8" opacity="0.5" />
            {/* Former Terrace House in Background */}
            <TerraceHouse x={50} y={118} warm={false} />
            {/* Wooden Sign in Yard */}
            <line x1="254" y1="220" x2="254" y2="290" stroke={INK} strokeWidth="3" />
            <rect x="224" y="200" width="62" height="34" fill="#fca5a5" stroke={INK} strokeWidth="2.2" />
            <line x1="234" y1="214" x2="276" y2="214" stroke="#991b1b" strokeWidth="3" />
            <line x1="240" y1="224" x2="270" y2="224" stroke="#991b1b" strokeWidth="2.4" />
            {/* Family Walking Away with Suitcases */}
            <Person x={375} y={180} scale={0.92} shirt="#64748b" hijab="#334155" mood="sad" />
            <rect x="330" y="250" width="32" height="38" rx="4" fill="#78716c" stroke={INK} strokeWidth="2.2" />
            <Person x={450} y={214} scale={0.62} shirt="#94a3b8" mood="sad" />
            <Person x={500} y={222} scale={0.54} shirt="#cbd5e1" mood="sad" />
            <path d="M 18 292 L 582 292" stroke={INK} strokeWidth="2.4" />
          </g>
        );

      case 's1-end-b':
        return (
          <g>
            {/* Golden Sunset + Emerald Peace Wash */}
            <ellipse cx="460" cy="88" rx="170" ry="105" fill="#fde68a" opacity="0.72" />
            <ellipse cx="220" cy="270" rx="230" ry="75" fill="#bbf7d0" opacity="0.55" />
            <circle cx="485" cy="84" r="40" fill="#f59e0b" opacity="0.75" />
            {/* Same Warm Cozy Terrace House */}
            <TerraceHouse x={45} y={114} warm />
            {/* Porch Bench & Family Together */}
            <rect x="275" y="254" width="215" height="14" rx="4" fill="#b45309" stroke={INK} strokeWidth="2.2" />
            <Person x={330} y={182} scale={0.92} shirt="#34d399" hijab="#0f766e" mood="happy" armPose="hug" />
            <Person x={402} y={208} scale={0.64} shirt="#60a5fa" mood="happy" armPose="wave" />
            <Person x={452} y={214} scale={0.58} shirt="#fb7185" mood="happy" />
            {/* Warm Heart Above Home */}
            <path
              d="M 134 74 C 134 62 116 62 116 74 C 116 86 134 96 134 96 C 134 96 152 86 152 74 C 152 62 134 62 134 74 Z"
              fill="#fb7185"
              stroke={INK}
              strokeWidth="2"
            />
            <path d="M 18 292 L 582 292" stroke={INK} strokeWidth="2.4" />
          </g>
        );

      /* ================= STORY 2: THE COMPANY UMBRELLA ================= */
      case 's2-start':
        return (
          <g>
            <ellipse cx="310" cy="145" rx="240" ry="115" fill="#dbeafe" opacity="0.65" />
            <ellipse cx="470" cy="80" rx="100" ry="70" fill="#fef3c7" opacity="0.7" />
            {/* KL Office Window Skyline */}
            <rect x="355" y="34" width="195" height="130" fill="#e0f2fe" stroke={INK} strokeWidth="2.4" />
            <rect x="380" y="76" width="28" height="88" fill="#93c5fd" stroke={INK} strokeWidth="1.8" />
            <rect x="424" y="54" width="34" height="110" fill="#60a5fa" stroke={INK} strokeWidth="1.8" />
            <rect x="478" y="88" width="42" height="76" fill="#93c5fd" stroke={INK} strokeWidth="1.8" />
            {/* Office Desk */}
            <rect x="65" y="220" width="315" height="18" fill="#fde68a" stroke={INK} strokeWidth="2.4" />
            <line x1="95" y1="238" x2="95" y2="310" stroke={INK} strokeWidth="3" />
            <line x1="350" y1="238" x2="350" y2="310" stroke={INK} strokeWidth="3" />
            {/* Confident Executive Holding Corporate Card */}
            <Person x={200} y={148} scale={0.98} shirt="#1d4ed8" mood="happy" armPose="wave" />
            {/* Company Card */}
            <rect x="242" y="122" width="46" height="30" rx="4" fill="#fbbf24" stroke={INK} strokeWidth="2.2" />
            <line x1="250" y1="133" x2="280" y2="133" stroke={INK} strokeWidth="2" />
            <line x1="250" y1="142" x2="270" y2="142" stroke={INK} strokeWidth="2" />
          </g>
        );

      case 's2-incident':
        return (
          <g>
            <ellipse cx="300" cy="170" rx="250" ry="130" fill="#fee2e2" opacity="0.5" />
            {/* Clinic Wall ECG Monitor */}
            <rect x="315" y="42" width="215" height="96" rx="8" fill="#0f172a" stroke={INK} strokeWidth="2.5" />
            <path
              d="M 330 94 L 372 94 L 386 64 L 402 124 L 418 76 L 434 94 L 515 94"
              fill="none"
              stroke="#fb7185"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Clinic Desk */}
            <rect x="190" y="216" width="270" height="16" fill="#e2e8f0" stroke={INK} strokeWidth="2.4" />
            {/* Shocked Man */}
            <Person x={145} y={158} scale={0.95} shirt="#3b82f6" mood="shocked" armPose="head" />
            {/* Doctor */}
            <Person x={410} y={152} scale={0.96} shirt="#ffffff" mood="worried" armPose="reach" />
            {/* Stethoscope loop */}
            <path d="M 398 176 Q 410 202 422 176" fill="none" stroke="#475569" strokeWidth="2.5" />
            <path d="M 20 292 L 580 292" stroke={INK} strokeWidth="2.4" />
          </g>
        );

      case 's2-climax-a':
        return (
          <g>
            <rect x="0" y="0" width="600" height="340" fill="#cbd5e1" opacity="0.5" />
            <RainLines count={34} />
            {/* Corporate Glass Lobby Left */}
            <rect x="28" y="54" width="190" height="236" fill="#fef3c7" opacity="0.7" stroke={INK} strokeWidth="2.6" />
            <line x1="120" y1="54" x2="120" y2="290" stroke={INK} strokeWidth="2.2" />
            {/* Company Umbrella Left Inside Lobby! */}
            <g transform="translate(152, 175)">
              <path d="M -32 24 Q 0 -18 32 24 Z" fill="#1e40af" stroke={INK} strokeWidth="2.2" />
              <path d="M 0 24 L 0 78 Q 0 90 12 90" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
            </g>
            {/* Man Soaked Outside Holding Desk Box */}
            <Person x={375} y={172} scale={0.98} shirt="#64748b" mood="sad" armPose="hug" />
            <rect x="348" y="206" width="56" height="40" fill="#d6b895" stroke={INK} strokeWidth="2.3" />
            <path d="M 20 292 L 580 292" stroke={INK} strokeWidth="2.4" />
          </g>
        );

      case 's2-climax-b':
        return (
          <g>
            <rect x="0" y="0" width="600" height="340" fill="#cbd5e1" opacity="0.38" />
            <ellipse cx="385" cy="195" rx="135" ry="115" fill="#d1fae5" opacity="0.75" />
            <RainLines count={26} />
            {/* Office Building Left */}
            <rect x="28" y="54" width="175" height="236" fill="#e2e8f0" stroke={INK} strokeWidth="2.4" />
            {/* Man Stepping Out Calmly Under His OWN Strong Umbrella */}
            <Person x={375} y={176} scale={0.96} shirt="#0f766e" mood="relieved" armPose="hug" />
            <rect x="350" y="210" width="52" height="36" fill="#d6b895" stroke={INK} strokeWidth="2.2" />
            {/* Big Protective Personal Umbrella */}
            <g transform="translate(375, 118)">
              <path d="M -98 18 Q 0 -64 98 18 Q 52 6 0 18 Q -52 6 -98 18 Z" fill="#059669" stroke={INK} strokeWidth="2.8" />
              <line x1="0" y1="18" x2="0" y2="104" stroke={INK} strokeWidth="3.2" />
            </g>
            <path d="M 20 292 L 580 292" stroke={INK} strokeWidth="2.4" />
          </g>
        );

      case 's2-res-a':
        return (
          <g>
            <ellipse cx="300" cy="170" rx="250" ry="130" fill="#ffe4e6" opacity="0.55" />
            {/* Medical Exclusion File */}
            <rect x="305" y="74" width="185" height="145" rx="6" fill="#ffffff" stroke={INK} strokeWidth="2.5" />
            {/* Heart with Big Red Exclusion X */}
            <path
              d="M 398 122 C 398 106 374 106 374 122 C 374 140 398 154 398 154 C 398 154 422 140 422 122 C 422 106 398 106 398 122 Z"
              fill="#fecdd3"
              stroke={INK}
              strokeWidth="2.2"
            />
            <path d="M 362 96 L 436 170 M 436 96 L 362 170" stroke="#e11d48" strokeWidth="7" strokeLinecap="round" />
            {/* Huge Bill Stack */}
            <rect x="318" y="226" width="160" height="44" fill="#fff1f2" stroke={INK} strokeWidth="2.2" />
            {/* Worried Man */}
            <Person x={175} y={168} scale={0.98} shirt="#64748b" mood="sad" armPose="head" />
            <path d="M 20 292 L 580 292" stroke={INK} strokeWidth="2.4" />
          </g>
        );

      case 's2-res-b':
        return (
          <g>
            <ellipse cx="310" cy="170" rx="255" ry="130" fill="#d1fae5" opacity="0.55" />
            {/* Peaceful Private Hospital Bed */}
            <rect x="95" y="210" width="265" height="42" rx="6" fill="#ffffff" stroke={INK} strokeWidth="2.5" />
            <rect x="95" y="168" width="24" height="106" rx="4" fill="#94a3b8" stroke={INK} strokeWidth="2.3" />
            <rect x="342" y="192" width="18" height="82" rx="4" fill="#94a3b8" stroke={INK} strokeWidth="2.3" />
            {/* Resting Smiling Patient */}
            <circle cx="152" cy="194" r="18" fill="#f5d5b8" stroke={INK} strokeWidth="2.3" />
            <path d="M 145 198 Q 152 204 159 198" fill="none" stroke={INK} strokeWidth="2" />
            <path d="M 176 210 Q 250 185 338 210 Z" fill="#bae6fd" stroke={INK} strokeWidth="2.2" />
            {/* Wife Sitting Beside Holding Hand */}
            <Person x={418} y={168} scale={0.92} shirt="#fbbf24" hijab="#0f766e" mood="relieved" armPose="reach" />
            {/* Glowing Green Approved Shield */}
            <g transform="translate(476, 86)">
              <path d="M 32 0 L 64 12 L 64 38 Q 64 62 32 74 Q 0 62 0 38 L 0 12 Z" fill="#10b981" stroke={INK} strokeWidth="2.4" />
              <path d="M 18 38 L 28 48 L 48 26" fill="none" stroke="#ffffff" strokeWidth="4.5" strokeLinecap="round" />
            </g>
            <path d="M 20 292 L 580 292" stroke={INK} strokeWidth="2.4" />
          </g>
        );

      case 's2-end-a':
        return (
          <g>
            <ellipse cx="300" cy="175" rx="250" ry="125" fill="#e2e8f0" opacity="0.6" />
            {/* Kitchen Table */}
            <rect x="90" y="218" width="420" height="16" fill="#cbd5e1" stroke={INK} strokeWidth="2.4" />
            {/* Couple Stressed Over Empty Piggy Bank */}
            <Person x={180} y={150} scale={0.94} shirt="#64748b" mood="sad" armPose="head" />
            <Person x={420} y={154} scale={0.9} shirt="#94a3b8" hijab="#475569" mood="worried" />
            {/* Cracked Empty Piggy Bank */}
            <ellipse cx="300" cy="196" rx="34" ry="24" fill="#fda4af" opacity="0.7" stroke={INK} strokeWidth="2.4" />
            <path d="M 294 172 L 304 190 L 296 202 L 308 218" fill="none" stroke={INK} strokeWidth="2.4" />
          </g>
        );

      case 's2-end-b':
        return (
          <g>
            <ellipse cx="310" cy="140" rx="250" ry="125" fill="#fef3c7" opacity="0.7" />
            <ellipse cx="180" cy="275" rx="210" ry="60" fill="#bbf7d0" opacity="0.5" />
            {/* Cozy Own Shop / Café */}
            <rect x="65" y="102" width="235" height="188" fill="#fffbeb" stroke={INK} strokeWidth="2.5" />
            {/* Striped Awning */}
            <path d="M 50 110 L 315 110 L 300 76 L 65 76 Z" fill="#0f766e" stroke={INK} strokeWidth="2.4" />
            <rect x="100" y="160" width="70" height="130" fill="#92400e" stroke={INK} strokeWidth="2.2" />
            <rect x="194" y="160" width="84" height="72" fill="#bae6fd" stroke={INK} strokeWidth="2.2" />
            {/* Happy Couple Celebrating Freedom */}
            <Person x={392} y={176} scale={0.96} shirt="#10b981" mood="happy" armPose="wave" />
            <Person x={468} y={182} scale={0.9} shirt="#fbbf24" hijab="#0f766e" mood="happy" armPose="wave" />
            <circle cx="515" cy="64" r="32" fill="#fbbf24" opacity="0.85" />
            <path d="M 18 292 L 582 292" stroke={INK} strokeWidth="2.4" />
          </g>
        );

      /* ================= STORY 3: ONE RAINY NIGHT AT 27 (TPD) ================= */
      case 's3-start':
        return (
          <g>
            <ellipse cx="300" cy="145" rx="250" ry="120" fill="#dbeafe" opacity="0.6" />
            <ellipse cx="475" cy="78" rx="95" ry="68" fill="#fde68a" opacity="0.75" />
            <circle cx="485" cy="74" r="30" fill="#fbbf24" />
            {/* Open Road Horizon */}
            <path d="M 16 292 L 584 292" stroke={INK} strokeWidth="2.4" />
            <path d="M 380 292 L 455 210 L 520 210 L 580 292" fill="#cbd5e1" stroke={INK} strokeWidth="2" />
            {/* Energetic Young 27yo Woman with Coffee */}
            <Person x={225} y={172} scale={1.0} shirt="#ec4899" hijab="#7e22ce" mood="happy" armPose="wave" />
            {/* Coffee Cup */}
            <rect x="266" y="156" width="16" height="22" rx="2" fill="#ffffff" stroke={INK} strokeWidth="2" />
            <rect x="264" y="152" width="20" height="5" fill="#78350f" />
            {/* Sparkles of Youth */}
            <path d="M 162 125 L 172 135 M 172 125 L 162 135" stroke="#f59e0b" strokeWidth="2.8" strokeLinecap="round" />
            <path d="M 310 112 L 320 122 M 320 112 L 310 122" stroke="#f59e0b" strokeWidth="2.8" strokeLinecap="round" />
          </g>
        );

      case 's3-incident':
        return (
          <g>
            {/* Dark Stormy Highway Night */}
            <rect x="0" y="0" width="600" height="340" fill="#1e293b" opacity="0.82" />
            <RainLines count={40} />
            {/* Highway */}
            <path d="M 0 285 L 220 190 L 380 190 L 600 285 Z" fill="#334155" stroke="#94a3b8" strokeWidth="2" />
            {/* Skidding Headlight Beams */}
            <path d="M 245 215 L 430 175 L 430 255 Z" fill="#fef08a" opacity="0.4" />
            {/* Tilted Car */}
            <g transform="translate(155, 185) rotate(-14)">
              <rect x="0" y="18" width="110" height="42" rx="10" fill="#f43f5e" stroke="#ffffff" strokeWidth="2.4" />
              <path d="M 20 18 L 36 0 L 80 0 L 96 18 Z" fill="#fda4af" stroke="#ffffff" strokeWidth="2.2" />
              <circle cx="24" cy="60" r="13" fill="#0f172a" stroke="#ffffff" strokeWidth="2.2" />
              <circle cx="86" cy="60" r="13" fill="#0f172a" stroke="#ffffff" strokeWidth="2.2" />
            </g>
            {/* Impact Starburst */}
            <path
              d="M 325 162 L 340 132 L 352 162 L 385 152 L 360 178 L 382 204 L 348 192 L 332 222 L 326 188 L 294 190 Z"
              fill="#fbbf24"
              stroke="#ffffff"
              strokeWidth="2.2"
            />
          </g>
        );

      case 's3-climax-a':
        return (
          <g>
            <ellipse cx="300" cy="175" rx="255" ry="130" fill="#e2e8f0" opacity="0.6" />
            <ellipse cx="445" cy="150" rx="95" ry="70" fill="#fecdd3" opacity="0.45" />
            {/* Hospital Window */}
            <rect x="55" y="42" width="130" height="135" fill="#cbd5e1" stroke={INK} strokeWidth="2.4" />
            {/* Woman in Wheelchair */}
            <g transform="translate(215, 195)">
              <circle cx="0" cy="62" r="32" fill="none" stroke={INK} strokeWidth="4" />
              <circle cx="0" cy="62" r="6" fill={INK} />
              <path d="M -22 18 L -22 52 L 32 52 L 38 86" fill="none" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
            </g>
            <Person x={215} y={162} scale={0.85} shirt="#94a3b8" hijab="#475569" mood="sad" />
            {/* Aging Parents Looking Worried at Emptying Savings Book */}
            <Person x={375} y={168} scale={0.94} shirt="#cbd5e1" mood="worried" armPose="head" />
            <Person x={458} y={174} scale={0.9} shirt="#94a3b8" hijab="#64748b" mood="sad" />
            <path d="M 20 292 L 580 292" stroke={INK} strokeWidth="2.4" />
          </g>
        );

      case 's3-climax-b':
        return (
          <g>
            <ellipse cx="300" cy="175" rx="255" ry="130" fill="#d1fae5" opacity="0.55" />
            <ellipse cx="145" cy="125" rx="115" ry="85" fill="#fef3c7" opacity="0.7" />
            {/* Sunlit Window */}
            <rect x="55" y="42" width="130" height="135" fill="#bae6fd" stroke={INK} strokeWidth="2.4" />
            <circle cx="145" cy="76" r="20" fill="#fbbf24" />
            {/* Woman in Wheelchair Smiling Relieved */}
            <g transform="translate(230, 195)">
              <circle cx="0" cy="62" r="32" fill="none" stroke={INK} strokeWidth="4" />
              <path d="M -22 18 L -22 52 L 32 52 L 38 86" fill="none" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
            </g>
            <Person x={230} y={162} scale={0.85} shirt="#ec4899" hijab="#7e22ce" mood="relieved" />
            {/* Parents Hugging With Relief */}
            <Person x={342} y={168} scale={0.94} shirt="#60a5fa" mood="relieved" armPose="hug" />
            <Person x={418} y={174} scale={0.9} shirt="#34d399" hijab="#0f766e" mood="relieved" armPose="hug" />
            {/* Glowing TPD Shield */}
            <g transform="translate(476, 86)">
              <path d="M 36 0 L 72 14 L 72 44 Q 72 70 36 84 Q 0 70 0 44 L 0 14 Z" fill="#10b981" stroke={INK} strokeWidth="2.5" />
              <path d="M 20 44 L 32 56 L 54 30" fill="none" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" />
            </g>
            <path d="M 20 292 L 580 292" stroke={INK} strokeWidth="2.4" />
          </g>
        );

      case 's3-res-a':
        return (
          <g>
            <ellipse cx="300" cy="175" rx="245" ry="125" fill="#ffe4e6" opacity="0.45" />
            <rect x="95" y="218" width="410" height="16" fill="#cbd5e1" stroke={INK} strokeWidth="2.4" />
            {/* Donation Jar & Empty Envelopes */}
            <rect x="275" y="156" width="56" height="62" rx="8" fill="#ffffff" stroke={INK} strokeWidth="2.4" />
            <rect x="283" y="148" width="40" height="10" fill="#94a3b8" stroke={INK} strokeWidth="2" />
            <circle cx="296" cy="206" r="5" fill="#fbbf24" />
            <circle cx="312" cy="208" r="5" fill="#fbbf24" />
            {/* Strained Family */}
            <Person x={182} y={154} scale={0.92} shirt="#64748b" hijab="#334155" mood="sad" armPose="head" />
            <Person x={422} y={152} scale={0.94} shirt="#94a3b8" mood="worried" />
          </g>
        );

      case 's3-res-b':
        return (
          <g>
            <ellipse cx="300" cy="170" rx="255" ry="130" fill="#ccfbf1" opacity="0.55" />
            {/* Modern Physiotherapy Parallel Bars */}
            <line x1="120" y1="215" x2="480" y2="215" stroke="#0f766e" strokeWidth="5" strokeLinecap="round" />
            <line x1="145" y1="215" x2="145" y2="292" stroke={INK} strokeWidth="3.5" />
            <line x1="455" y1="215" x2="455" y2="292" stroke={INK} strokeWidth="3.5" />
            {/* Determined Nadia in Quality Rehab */}
            <Person x={265} y={170} scale={0.94} shirt="#ec4899" hijab="#7e22ce" mood="happy" armPose="reach" />
            {/* Supportive Physiotherapist */}
            <Person x={368} y={168} scale={0.95} shirt="#38bdf8" mood="happy" armPose="hug" />
            <path d="M 20 292 L 580 292" stroke={INK} strokeWidth="2.4" />
          </g>
        );

      case 's3-end-a':
        return (
          <g>
            <rect x="0" y="0" width="600" height="340" fill="#cbd5e1" opacity="0.5" />
            <RainLines count={18} />
            <rect x="65" y="48" width="145" height="135" fill="#94a3b8" stroke={INK} strokeWidth="2.4" />
            {/* Tired Parents Carrying Heavy Bags */}
            <Person x={275} y={175} scale={0.92} shirt="#64748b" mood="sad" />
            <Person x={365} y={180} scale={0.88} shirt="#94a3b8" hijab="#475569" mood="sad" />
            <rect x="415" y="238" width="44" height="50" rx="4" fill="#a8a29e" stroke={INK} strokeWidth="2.2" />
            <path d="M 20 292 L 580 292" stroke={INK} strokeWidth="2.4" />
          </g>
        );

      case 's3-end-b':
        return (
          <g>
            <ellipse cx="320" cy="150" rx="255" ry="130" fill="#fef3c7" opacity="0.65" />
            <ellipse cx="470" cy="240" rx="140" ry="85" fill="#bbf7d0" opacity="0.5" />
            {/* Sunlit Home Desk & Laptop */}
            <rect x="115" y="218" width="230" height="16" fill="#fde68a" stroke={INK} strokeWidth="2.4" />
            <line x1="138" y1="234" x2="138" y2="294" stroke={INK} strokeWidth="3" />
            <line x1="322" y1="234" x2="322" y2="294" stroke={INK} strokeWidth="3" />
            {/* Laptop */}
            <path d="M 245 218 L 258 184 L 315 184 L 302 218 Z" fill="#3b82f6" stroke={INK} strokeWidth="2.2" />
            {/* Independent Smiling Nadia Working Remotely */}
            <Person x={192} y={154} scale={0.92} shirt="#ec4899" hijab="#7e22ce" mood="happy" armPose="reach" />
            {/* Parents Smiling Peacefully Through Garden Window */}
            <rect x="395" y="54" width="155" height="130" fill="#bae6fd" stroke={INK} strokeWidth="2.4" />
            <circle cx="515" cy="84" r="18" fill="#fbbf24" />
            <Person x={442} y={138} scale={0.58} shirt="#60a5fa" mood="happy" />
            <Person x={492} y={142} scale={0.55} shirt="#34d399" hijab="#0f766e" mood="happy" />
            <path d="M 20 294 L 580 294" stroke={INK} strokeWidth="2.4" />
          </g>
        );
    }
  };

  return (
    <div
      className={`relative overflow-hidden rounded-xl border border-slate-200 bg-[#fdfaf3] shadow-inner ${className}`}
    >
      <svg
        viewBox="0 0 600 340"
        className="w-full h-full block"
        role="img"
        aria-label={scene}
      >
        <defs>
          {/* Organic hand-drawn pen wobble filter */}
          <filter id={`${uid}-ink`} x="-5%" y="-5%" width="110%" height="110%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.025"
              numOctaves="2"
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale="2.1"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
          {/* Subtle paper dot grain */}
          <pattern
            id={`${uid}-paper`}
            width="24"
            height="24"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="4" cy="6" r="0.6" fill="#a8a29e" opacity="0.22" />
            <circle cx="16" cy="18" r="0.5" fill="#a8a29e" opacity="0.18" />
          </pattern>
        </defs>

        {/* Warm Cream Sketchbook Paper */}
        <rect x="0" y="0" width="600" height="340" fill="#fdfaf3" />
        <rect x="0" y="0" width="600" height="340" fill={`url(#${uid}-paper)`} />

        {/* Hand-Inked Artwork Layer */}
        <g filter={`url(#${uid}-ink)`}>{renderArtwork()}</g>

        {/* Sketchy Notebook Border Frame */}
        <rect
          x="10"
          y="10"
          width="580"
          height="320"
          rx="8"
          fill="none"
          stroke="#78716c"
          strokeWidth="1.5"
          strokeDasharray="18 5 40 4"
          opacity="0.45"
        />
      </svg>
    </div>
  );
};
