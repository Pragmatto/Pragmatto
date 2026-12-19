import React from "react";

/**
 * Delicate modern Christmas fairy-light & pine garland for white/light backgrounds.
 * Sits cleanly along the top edge of a section without interfering with content.
 */
export function ChristmasGarlandAccent() {
  const bulbs = [
    { x: 60, y: 16, color: "#F59E0B" },
    { x: 145, y: 22, color: "#0EA5E9" },
    { x: 235, y: 18, color: "#E11D48" },
    { x: 325, y: 23, color: "#10B981" },
    { x: 420, y: 16, color: "#F59E0B" },
    { x: 515, y: 22, color: "#2563EB" },
    { x: 610, y: 17, color: "#E11D48" },
    { x: 705, y: 23, color: "#0EA5E9" },
    { x: 800, y: 16, color: "#10B981" },
    { x: 895, y: 22, color: "#F59E0B" },
    { x: 990, y: 17, color: "#E11D48" },
    { x: 1085, y: 23, color: "#2563EB" },
    { x: 1180, y: 16, color: "#0EA5E9" },
    { x: 1275, y: 22, color: "#10B981" },
    { x: 1370, y: 16, color: "#F59E0B" },
  ];

  return (
    <div
      aria-hidden="true"
      className="absolute top-0 inset-x-0 h-10 pointer-events-none select-none overflow-hidden z-0"
    >
      <svg
        viewBox="0 0 1440 40"
        preserveAspectRatio="none"
        className="w-full h-full"
      >
        {/* Subtle swag wire */}
        <path
          d="M0,4 Q180,26 360,6 T720,6 T1080,6 T1440,4"
          fill="none"
          stroke="#CBD5E1"
          strokeWidth="1.25"
        />
        {bulbs.map((b, idx) => (
          <g key={idx}>
            {/* Soft glow */}
            <circle cx={b.x} cy={b.y} r="6" fill={b.color} opacity="0.16" />
            {/* Socket */}
            <rect
              x={b.x - 1.5}
              y={b.y - 5}
              width="3"
              height="3"
              rx="0.5"
              fill="#64748B"
            />
            {/* Bulb */}
            <circle cx={b.x} cy={b.y} r="2.7" fill={b.color} opacity="0.88" />
          </g>
        ))}
      </svg>
    </div>
  );
}

/**
 * Clean, modern white-theme Hero bottom winter scene:
 * Left: Snow-dusted Christmas pine trees + standing Reindeer/Deer with festive scarf.
 * Right: Winter Skateboarder cruising past Christmas tree & gifts.
 */
export function WinterHeroScene() {
  return (
    <div
      aria-hidden="true"
      className="absolute bottom-0 inset-x-0 pointer-events-none select-none z-0 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-end justify-between">
        {/* Left Scene: Christmas Pine Trees + Graceful Deer */}
        <svg
          viewBox="0 0 260 110"
          className="w-44 sm:w-56 md:w-64 h-auto overflow-visible"
        >
          {/* Soft snow ground */}
          <path
            d="M0,108 Q65,96 130,104 T255,106 L255,112 L0,112 Z"
            fill="#E2E8F0"
            opacity="0.55"
          />

          {/* Back Pine Tree */}
          <g transform="translate(14, 18)">
            <rect x="18" y="66" width="6" height="16" rx="1" fill="#64748B" />
            <polygon points="21,8 4,38 38,38" fill="#0F766E" opacity="0.85" />
            <polygon points="21,24 2,54 40,54" fill="#0D9488" opacity="0.9" />
            <polygon points="21,40 0,70 42,70" fill="#0F766E" />
            {/* Snow caps */}
            <polygon points="21,8 13,22 29,22" fill="#FFFFFF" opacity="0.92" />
            {/* Ornaments */}
            <circle cx="16" cy="46" r="2.2" fill="#E11D48" />
            <circle cx="27" cy="58" r="2.2" fill="#F59E0B" />
            <circle cx="14" cy="63" r="2" fill="#38BDF8" />
            {/* Tree Top Star */}
            <polygon
              points="21,0 23,5 28,5 24,8 25,13 21,10 17,13 18,8 14,5 19,5"
              fill="#F59E0B"
            />
          </g>

          {/* Small Pine Tree */}
          <g transform="translate(56, 44)">
            <rect x="11" y="44" width="4" height="10" fill="#64748B" />
            <polygon points="13,6 2,28 24,28" fill="#10B981" opacity="0.85" />
            <polygon points="13,18 0,45 26,45" fill="#059669" />
            <polygon points="13,6 8,16 18,16" fill="#FFFFFF" opacity="0.9" />
          </g>

          {/* Graceful Winter Deer / Reindeer */}
          <g transform="translate(96, 36)">
            {/* Shadow on snow */}
            <ellipse cx="32" cy="68" rx="22" ry="3.5" fill="#CBD5E1" opacity="0.7" />
            {/* Back legs */}
            <path d="M22,42 L19,65 M42,42 L45,65" stroke="#78350F" strokeWidth="3.2" strokeLinecap="round" />
            {/* Front legs */}
            <path d="M26,42 L26,66 M38,42 L36,66" stroke="#92400E" strokeWidth="3.4" strokeLinecap="round" />
            {/* Body */}
            <ellipse cx="32" cy="37" rx="16" ry="9.5" fill="#B45309" />
            {/* Tail */}
            <ellipse cx="16" cy="33" rx="3.2" ry="2.2" fill="#FEF3C7" />
            {/* Neck */}
            <path d="M40,34 L46,18 L52,20 L46,38 Z" fill="#B45309" />
            {/* Festive Red & Cyan Scarf */}
            <path d="M41,28 Q47,31 50,27" stroke="#E11D48" strokeWidth="4" strokeLinecap="round" fill="none" />
            <path d="M42,30 L36,39" stroke="#E11D48" strokeWidth="3.2" strokeLinecap="round" />
            {/* Head */}
            <ellipse cx="51" cy="17" rx="7.5" ry="4.8" fill="#B45309" />
            {/* Ear */}
            <ellipse cx="45" cy="13" rx="2.5" ry="4" transform="rotate(-20 45 13)" fill="#92400E" />
            {/* Rudolph / Winter Nose */}
            <circle cx="58.5" cy="17" r="2.1" fill="#E11D48" />
            {/* Eye */}
            <circle cx="52.5" cy="15.8" r="1.1" fill="#0F172A" />
            {/* Antlers */}
            <path
              d="M47,13 L44,2 M44,8 L39,6 M45,5 L48,1 M50,13 L53,2 M52,7 L57,5"
              stroke="#78350F"
              strokeWidth="1.9"
              strokeLinecap="round"
              fill="none"
            />
          </g>
        </svg>

        {/* Right Scene: Winter Skateboarder + Christmas Tree & Gifts */}
        <svg
          viewBox="0 0 260 110"
          className="w-44 sm:w-56 md:w-64 h-auto overflow-visible"
        >
          {/* Soft snow ground */}
          <path
            d="M5,106 Q70,96 140,104 T260,108 L260,112 L5,112 Z"
            fill="#E2E8F0"
            opacity="0.55"
          />

          {/* Skateboarder cruising on snow */}
          <g transform="translate(36, 26)">
            {/* Motion snow spray */}
            <path
              d="M-4,69 Q-14,68 -20,63 M-2,73 Q-12,74 -17,71"
              stroke="#BAE6FD"
              strokeWidth="2"
              strokeLinecap="round"
              fill="none"
            />
            {/* Shadow */}
            <ellipse cx="26" cy="77" rx="22" ry="3" fill="#CBD5E1" opacity="0.7" />
            {/* Skateboard Deck */}
            <path
              d="M4,66 Q26,69 48,66"
              stroke="#0F172A"
              strokeWidth="4.2"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M8,66 Q26,68.5 44,66"
              stroke="#2563EB"
              strokeWidth="1.8"
              strokeLinecap="round"
              fill="none"
            />
            {/* Skateboard Wheels */}
            <circle cx="13" cy="72.5" r="3.4" fill="#0EA5E9" stroke="#0F172A" strokeWidth="1.2" />
            <circle cx="39" cy="72.5" r="3.4" fill="#0EA5E9" stroke="#0F172A" strokeWidth="1.2" />

            {/* Rider Legs */}
            <path d="M22,45 L16,65 M29,45 L36,65" stroke="#1E293B" strokeWidth="4.2" strokeLinecap="round" />
            {/* Rider Torso (Navy Winter Jacket) */}
            <path d="M19,25 L32,25 L31,46 L20,46 Z" fill="#071328" rx="4" />
            {/* Rider Arms for balance */}
            <path d="M20,28 L10,35 M31,28 L42,24" stroke="#2563EB" strokeWidth="3.5" strokeLinecap="round" />
            {/* Festive Scarf flying in wind */}
            <path d="M22,25 Q10,23 5,28" stroke="#E11D48" strokeWidth="3.5" strokeLinecap="round" fill="none" />
            {/* Head */}
            <circle cx="26" cy="17" r="6" fill="#FDBA74" />
            {/* Santa / Winter Beanie */}
            <path d="M19.5,15 Q26,6 32.5,15 Z" fill="#E11D48" />
            <rect x="19" y="13.5" width="14" height="3" rx="1.5" fill="#FFFFFF" />
            <circle cx="26" cy="6.5" r="2.2" fill="#FFFFFF" />
          </g>

          {/* Christmas Gift Boxes */}
          <g transform="translate(132, 74)">
            <rect x="0" y="10" width="16" height="16" rx="2" fill="#E11D48" />
            <rect x="6.5" y="10" width="3" height="16" fill="#FDE047" />
            <rect x="0" y="16.5" width="16" height="3" fill="#FDE047" />

            <rect x="20" y="14" width="13" height="12" rx="2" fill="#2563EB" />
            <rect x="25.5" y="14" width="2" height="12" fill="#FFFFFF" />
          </g>

          {/* Right Decorated Christmas Tree */}
          <g transform="translate(178, 12)">
            <rect x="23" y="72" width="7" height="18" rx="1" fill="#78350F" />
            <polygon points="26.5,10 6,42 47,42" fill="#0D9488" />
            <polygon points="26.5,28 3,60 50,60" fill="#0F766E" />
            <polygon points="26.5,46 0,76 53,76" fill="#115E59" />
            {/* Snow tips */}
            <polygon points="26.5,10 17,24 36,24" fill="#FFFFFF" opacity="0.92" />
            {/* Ornaments */}
            <circle cx="20" cy="48" r="2.5" fill="#E11D48" />
            <circle cx="34" cy="54" r="2.5" fill="#F59E0B" />
            <circle cx="17" cy="68" r="2.5" fill="#38BDF8" />
            <circle cx="35" cy="70" r="2.5" fill="#E11D48" />
            {/* Star */}
            <polygon
              points="26.5,1 28.5,6.5 34,6.5 29.5,10 31,15.5 26.5,12 22,15.5 23.5,10 19,6.5 24.5,6.5"
              fill="#F59E0B"
            />
          </g>
        </svg>
      </div>
    </div>
  );
}

/**
 * Clean Winter & Christmas Showcase Strip for white-background sections (e.g. WhyChooseUs).
 * Features two Deers, decorated Christmas Pines, and a Winter Skateboarder + leaning Skateboard.
 */
export function WinterWhiteBannerScene() {
  return (
    <div
      aria-hidden="true"
      className="mt-12 sm:mt-16 pt-6 border-t border-slate-100 pointer-events-none select-none"
    >
      <div className="max-w-5xl mx-auto px-2">
        <svg
          viewBox="0 0 960 110"
          className="w-full h-auto overflow-visible"
        >
          {/* Crisp white-to-ice snow horizon */}
          <path
            d="M0,100 Q160,86 320,97 T640,95 T960,99 L960,110 L0,110 Z"
            fill="#F1F5F9"
          />
          <path
            d="M0,100 Q160,86 320,97 T640,95 T960,99"
            fill="none"
            stroke="#CBD5E1"
            strokeWidth="1.2"
          />

          {/* Left: Snow Pines & Leaping Reindeer */}
          <g transform="translate(36, 18)">
            <rect x="16" y="64" width="5" height="14" fill="#64748B" />
            <polygon points="18.5,8 3,38 34,38" fill="#0D9488" opacity="0.88" />
            <polygon points="18.5,24 0,66 37,66" fill="#0F766E" />
            <polygon points="18.5,8 11,22 26,22" fill="#FFFFFF" opacity="0.92" />
            <circle cx="15" cy="48" r="2" fill="#F59E0B" />
            <circle cx="24" cy="56" r="2" fill="#E11D48" />
          </g>

          {/* Deer 1 (Standing gracefully) */}
          <g transform="translate(115, 34)">
            <ellipse cx="28" cy="64" rx="18" ry="3" fill="#CBD5E1" opacity="0.6" />
            <path d="M18,40 L16,62 M36,40 L39,62" stroke="#78350F" strokeWidth="2.8" strokeLinecap="round" />
            <path d="M22,40 L22,63 M32,40 L31,63" stroke="#92400E" strokeWidth="3" strokeLinecap="round" />
            <ellipse cx="27" cy="36" rx="14" ry="8.5" fill="#B45309" />
            <path d="M34,32 L40,17 L45,19 L40,36 Z" fill="#B45309" />
            <path d="M35,27 Q41,30 44,26" stroke="#2563EB" strokeWidth="3.5" strokeLinecap="round" fill="none" />
            <ellipse cx="45" cy="16" rx="6.5" ry="4.2" fill="#B45309" />
            <circle cx="51" cy="16" r="1.8" fill="#E11D48" />
            <path
              d="M41,12 L38,2 M38,7 L34,5 M44,12 L47,2 M46,6 L51,4"
              stroke="#78350F"
              strokeWidth="1.6"
              strokeLinecap="round"
              fill="none"
            />
          </g>

          {/* Center-Left: Skateboarder gliding */}
          <g transform="translate(275, 22)">
            <ellipse cx="28" cy="76" rx="22" ry="3" fill="#CBD5E1" opacity="0.6" />
            {/* Snow trail */}
            <path d="M2,71 Q-12,70 -22,66" stroke="#BAE6FD" strokeWidth="2" strokeLinecap="round" fill="none" />
            {/* Board */}
            <path d="M6,65 Q28,68 50,65" stroke="#071328" strokeWidth="4" strokeLinecap="round" fill="none" />
            <circle cx="15" cy="71" r="3.2" fill="#0EA5E9" stroke="#071328" strokeWidth="1.2" />
            <circle cx="41" cy="71" r="3.2" fill="#0EA5E9" stroke="#071328" strokeWidth="1.2" />
            {/* Rider */}
            <path d="M23,44 L18,64 M31,44 L37,64" stroke="#1E293B" strokeWidth="4" strokeLinecap="round" />
            <rect x="20" y="25" width="13" height="20" rx="3" fill="#2563EB" />
            <path d="M21,28 L10,33 M32,28 L43,23" stroke="#071328" strokeWidth="3.3" strokeLinecap="round" />
            <path d="M23,25 Q12,23 7,28" stroke="#E11D48" strokeWidth="3" strokeLinecap="round" fill="none" />
            <circle cx="26.5" cy="17" r="5.5" fill="#FDBA74" />
            <path d="M20.5,15 Q26.5,6 32.5,15 Z" fill="#071328" />
            <circle cx="26.5" cy="7" r="2" fill="#38BDF8" />
          </g>

          {/* Center: Tall Christmas Tree + Festive Skateboard Leaning + Gifts */}
          <g transform="translate(445, 6)">
            <rect x="30" y="76" width="7" height="16" fill="#78350F" />
            <polygon points="33.5,10 10,44 57,44" fill="#0D9488" />
            <polygon points="33.5,28 5,62 62,62" fill="#0F766E" />
            <polygon points="33.5,48 0,80 67,80" fill="#115E59" />
            <polygon points="33.5,10 23,25 44,25" fill="#FFFFFF" opacity="0.9" />
            {/* Fairy lights on tree */}
            <circle cx="24" cy="40" r="2.2" fill="#F59E0B" />
            <circle cx="42" cy="46" r="2.2" fill="#E11D48" />
            <circle cx="21" cy="60" r="2.4" fill="#38BDF8" />
            <circle cx="45" cy="64" r="2.4" fill="#F59E0B" />
            <circle cx="32" cy="72" r="2.4" fill="#E11D48" />
            {/* Gold Star */}
            <polygon
              points="33.5,0 35.5,5.5 41,5.5 36.5,9 38,14.5 33.5,11 29,14.5 30.5,9 26,5.5 31.5,5.5"
              fill="#F59E0B"
            />
          </g>

          {/* Standalone Festive Skateboard leaning against tree */}
          <g transform="translate(514, 58) rotate(14)">
            <rect x="0" y="0" width="10" height="36" rx="5" fill="#E11D48" stroke="#071328" strokeWidth="1.5" />
            <line x1="5" y1="6" x2="5" y2="30" stroke="#FFFFFF" strokeWidth="1.8" strokeDasharray="3 3" />
            <circle cx="1.5" cy="9" r="2.5" fill="#0EA5E9" />
            <circle cx="1.5" cy="27" r="2.5" fill="#0EA5E9" />
          </g>

          {/* Gift Boxes */}
          <g transform="translate(534, 72)">
            <rect x="0" y="8" width="15" height="15" rx="2" fill="#2563EB" />
            <rect x="6" y="8" width="3" height="15" fill="#FFFFFF" />
            <rect x="18" y="12" width="12" height="11" rx="2" fill="#F59E0B" />
            <rect x="23" y="12" width="2" height="11" fill="#E11D48" />
          </g>

          {/* Center-Right: Second Deer looking toward the tree */}
          <g transform="translate(650, 34) scale(-1, 1) translate(-60, 0)">
            <ellipse cx="28" cy="64" rx="18" ry="3" fill="#CBD5E1" opacity="0.6" />
            <path d="M18,40 L16,62 M36,40 L39,62" stroke="#78350F" strokeWidth="2.8" strokeLinecap="round" />
            <path d="M22,40 L22,63 M32,40 L31,63" stroke="#92400E" strokeWidth="3" strokeLinecap="round" />
            <ellipse cx="27" cy="36" rx="14" ry="8.5" fill="#D97706" />
            <path d="M34,32 L40,17 L45,19 L40,36 Z" fill="#D97706" />
            <path d="M35,27 Q41,30 44,26" stroke="#E11D48" strokeWidth="3.5" strokeLinecap="round" fill="none" />
            <ellipse cx="45" cy="16" rx="6.5" ry="4.2" fill="#D97706" />
            <circle cx="51" cy="16" r="1.6" fill="#0F172A" />
            <path
              d="M41,12 L38,2 M38,7 L34,5 M44,12 L47,2 M46,6 L51,4"
              stroke="#78350F"
              strokeWidth="1.6"
              strokeLinecap="round"
              fill="none"
            />
          </g>

          {/* Right: Winter Pines */}
          <g transform="translate(835, 20)">
            <rect x="18" y="64" width="5" height="14" fill="#64748B" />
            <polygon points="20.5,10 5,40 36,40" fill="#10B981" opacity="0.88" />
            <polygon points="20.5,26 0,66 41,66" fill="#059669" />
            <polygon points="20.5,10 12,24 29,24" fill="#FFFFFF" opacity="0.92" />
          </g>
          <g transform="translate(882, 36)">
            <rect x="12" y="48" width="4" height="12" fill="#64748B" />
            <polygon points="14,6 2,30 26,30" fill="#0D9488" />
            <polygon points="14,20 0,50 28,50" fill="#0F766E" />
            <polygon points="14,6 9,16 19,16" fill="#FFFFFF" opacity="0.92" />
          </g>
        </svg>
      </div>
    </div>
  );
}
