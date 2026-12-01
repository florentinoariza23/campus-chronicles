import React from 'react';
import { BuildingArchetype, BuildingStage } from '../../types';

interface BuildingArtworkProps {
  archetype: BuildingArchetype;
  stage: BuildingStage;
  size?: number;
  bannerColor?: string;
}

/**
 * Hand-crafted 2.5D Isometric Medieval Fantasy Campus Architecture Renderer.
 * Every archetype has 4 distinct visual stages:
 * - Stage 0: Mysterious mist-shrouded silhouette + rune question seal
 * - Stage 1: Carved pale limestone/stonework 2.5D structure, unlit windows
 * - Stage 2: Warm glowing amber windows, rising chimney smoke / fluttering banners / lanterns
 * - Stage 3: Full vibrant storybook colors + gardens + magical astrolabes / fountains / festival lights
 */
export const BuildingArtwork: React.FC<BuildingArtworkProps> = ({
  archetype,
  stage,
  size = 110,
  bannerColor = '#8C3333',
}) => {
  const isFog = stage === 0;
  const isLit = stage >= 2;
  const isMax = stage === 3;

  // Palette based on stage
  const wallLeft = isFog
    ? '#6E6D66'
    : stage === 1
    ? '#B7B2A6'
    : stage === 2
    ? '#D7C7A9'
    : '#EAD9B7';
  const wallRight = isFog
    ? '#575650'
    : stage === 1
    ? '#969185'
    : stage === 2
    ? '#B9A381'
    : '#CDB38B';
  const roofMain = isFog
    ? '#4D4D49'
    : stage === 1
    ? '#757168'
    : archetype === 'library' || archetype === 'tower'
    ? isMax
      ? '#35547A'
      : '#4A5F78'
    : archetype === 'tavern' || archetype === 'hall'
    ? isMax
      ? '#9E4230'
      : '#824638'
    : archetype === 'lake' || archetype === 'observatory'
    ? isMax
      ? '#3F6B58'
      : '#4F6659'
    : archetype === 'conservatory'
    ? isMax
      ? '#7B3F61'
      : '#66495A'
    : isMax
    ? '#6E4933'
    : '#6B5847';

  const roofAccent = isMax ? '#D9A648' : '#7D6A54';
  const windowFill = isFog ? '#454542' : stage === 1 ? '#57534B' : '#F6C863';
  const baseFill = isFog
    ? 'rgba(130,128,120,0.35)'
    : stage === 1
    ? '#A39E92'
    : stage === 2
    ? '#7B8E6A'
    : '#5C8253';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 140 140"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="overflow-visible select-none"
    >
      <defs>
        <radialGradient id={`glow-${archetype}-${stage}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FCE08B" stopOpacity={isMax ? '0.65' : isLit ? '0.32' : '0'} />
          <stop offset="100%" stopColor="#FCE08B" stopOpacity="0" />
        </radialGradient>
        <filter id="softShadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="5" stdDeviation="4" floodColor="#2C2017" floodOpacity="0.38" />
        </filter>
      </defs>

      {/* Ambient Magical Halo for Stage 2 & 3 */}
      {isLit && (
        <circle cx="70" cy="68" r={isMax ? 64 : 48} fill={`url(#glow-${archetype}-${stage})`} />
      )}

      {/* Isometric Ground Island Base */}
      <g filter="url(#softShadow)">
        <polygon
          points="70,124 18,98 70,74 122,98"
          fill={baseFill}
          stroke={isFog ? '#7A7972' : '#493729'}
          strokeWidth="2"
        />
        <polygon
          points="70,130 18,104 18,98 70,124"
          fill={isFog ? '#5C5B55' : '#6D5843'}
        />
        <polygon
          points="70,130 122,104 122,98 70,124"
          fill={isFog ? '#4A4944' : '#534130'}
        />
      </g>

      {/* Stage 3 Courtyard Flora & Stone Path */}
      {isMax && (
        <g>
          <polygon points="70,121 56,114 70,106 84,114" fill="#DFC99B" opacity="0.9" />
          <circle cx="32" cy="98" r="6" fill="#4A7243" stroke="#365331" strokeWidth="1.2" />
          <circle cx="36" cy="95" r="4" fill="#6E995F" />
          <circle cx="108" cy="97" r="6" fill="#4A7243" stroke="#365331" strokeWidth="1.2" />
          <circle cx="104" cy="94" r="4" fill="#E9B85D" />
          <circle cx="28" cy="101" r="2" fill="#E87A64" />
        </g>
      )}

      {/* ================= ARCHETYPE GEOMETRIES ================= */}

      {/* 1. THE GRAND LIBRARY (Tiered Arcane Book Tower) */}
      {archetype === 'library' && (
        <g stroke="#3E2E22" strokeWidth={isFog ? '1.2' : '1.8'} strokeLinejoin="round">
          {/* Lower Wing */}
          <polygon points="70,110 34,92 34,64 70,82" fill={wallLeft} />
          <polygon points="70,110 106,92 106,64 70,82" fill={wallRight} />
          <polygon points="70,82 34,64 70,48 106,64" fill={roofMain} />
          {/* Upper Sanctum Tower */}
          <polygon points="70,74 48,63 48,32 70,43" fill={wallLeft} />
          <polygon points="70,74 92,63 92,32 70,43" fill={wallRight} />
          <polygon points="70,14 44,32 70,43 96,32" fill={roofMain} />
          {/* Spire Trim */}
          {isMax && <polygon points="70,14 66,24 70,26 74,24" fill="#E9B85D" stroke="none" />}
          {/* Arched Windows */}
          <rect x="44" y="75" width="7" height="13" rx="3.5" fill={windowFill} />
          <rect x="56" y="81" width="7" height="13" rx="3.5" fill={windowFill} />
          <rect x="78" y="81" width="7" height="13" rx="3.5" fill={windowFill} />
          <rect x="90" y="75" width="7" height="13" rx="3.5" fill={windowFill} />
          <rect x="56" y="46" width="6" height="12" rx="3" fill={windowFill} />
          <rect x="78" y="46" width="6" height="12" rx="3" fill={windowFill} />
          {/* Stage 3 Floating Golden Astrolabe & Orbiting Tome */}
          {isMax && (
            <g className="animate-float-slow">
              <circle cx="70" cy="10" r="7" stroke="#E9B85D" strokeWidth="2" fill="none" />
              <ellipse cx="70" cy="10" rx="11" ry="4" stroke="#FCE08B" strokeWidth="1.4" fill="none" />
              <circle cx="70" cy="10" r="2.8" fill="#FFF3C4" stroke="none" />
            </g>
          )}
        </g>
      )}

      {/* 2. MILLION AVENUE & ADMIN CITADEL (Grand Colonnade & Plaza) */}
      {archetype === 'plaza' && (
        <g stroke="#3E2E22" strokeWidth="1.7" strokeLinejoin="round">
          {/* Elevated Terrace */}
          <polygon points="70,112 28,91 70,71 112,91" fill={wallLeft} />
          {/* Back Citadel Hall */}
          <polygon points="70,92 44,79 44,48 70,61" fill={wallLeft} />
          <polygon points="70,92 96,79 96,48 70,61" fill={wallRight} />
          <polygon points="70,34 40,48 70,61 100,48" fill={roofMain} />
          {/* Classical Pillars along Avenue */}
          <rect x="36" y="72" width="4" height="18" fill={wallLeft} />
          <rect x="47" y="78" width="4" height="18" fill={wallLeft} />
          <rect x="89" y="78" width="4" height="18" fill={wallRight} />
          <rect x="100" y="72" width="4" height="18" fill={wallRight} />
          {/* Windows */}
          <rect x="54" y="64" width="7" height="12" rx="3" fill={windowFill} />
          <rect x="79" y="64" width="7" height="12" rx="3" fill={windowFill} />
          {/* Stage 2+ Banners */}
          {isLit && (
            <>
              <line x1="38" y1="72" x2="38" y2="54" stroke="#493729" strokeWidth="1.6" />
              <polygon points="38,55 49,59 38,63" fill={bannerColor} stroke="none" />
              <line x1="102" y1="72" x2="102" y2="54" stroke="#493729" strokeWidth="1.6" />
              <polygon points="102,55 113,59 102,63" fill="#C49A50" stroke="none" />
            </>
          )}
          {/* Stage 3 Plaza Fountain */}
          {isMax && (
            <g>
              <ellipse cx="70" cy="100" rx="11" ry="6" fill="#7BC4C4" stroke="#493729" strokeWidth="1.4" />
              <path d="M70 100 Q65 89 61 96 M70 100 Q75 89 79 96 M70 100 L70 87" stroke="#E0F7FA" strokeWidth="2" fill="none" />
            </g>
          )}
        </g>
      )}

      {/* 3. TA-TD ARCANE CLOISTERS (Twin Halls + Covered Skybridge) */}
      {archetype === 'cloister' && (
        <g stroke="#3E2E22" strokeWidth="1.7" strokeLinejoin="round">
          {/* Left Hall */}
          <polygon points="52,106 28,94 28,58 52,70" fill={wallLeft} />
          <polygon points="52,106 66,98 66,62 52,70" fill={wallRight} />
          <polygon points="47,48 25,58 52,70 69,61" fill={roofMain} />
          {/* Right Hall */}
          <polygon points="90,104 74,96 74,60 90,68" fill={wallLeft} />
          <polygon points="90,104 114,92 114,56 90,68" fill={wallRight} />
          <polygon points="95,46 72,58 90,68 117,56" fill={roofMain} />
          {/* Elevated Covered Skybridge Connecting Halls! */}
          <polygon points="58,76 84,74 84,65 58,67" fill={isMax ? '#D9A648' : wallLeft} />
          <polygon points="56,67 86,65 82,59 60,61" fill={roofMain} />
          {/* Windows */}
          <rect x="36" y="74" width="6" height="11" rx="2" fill={windowFill} />
          <rect x="98" y="72" width="6" height="11" rx="2" fill={windowFill} />
          {isLit && <circle cx="71" cy="70" r="3" fill="#FFF0A8" stroke="none" />}
          {isMax && (
            <circle cx="70" cy="96" r="7" fill="#5E8C52" stroke="#3E5C36" strokeWidth="1.3" />
          )}
        </g>
      )}

      {/* 4. PANDORA GRAND TAVERN (Timber-Framed Inn + Smoking Chimney + Lanterns) */}
      {archetype === 'tavern' && (
        <g stroke="#3E2E22" strokeWidth="1.8" strokeLinejoin="round">
          {/* Chimney */}
          <rect x="86" y="34" width="9" height="26" fill={isFog ? '#5E5D57' : '#8C6D58'} />
          {/* Smoke puffs in Stage 2+ */}
          {isLit && (
            <g fill="#F5EFE4" stroke="none" opacity="0.85" className="animate-float-slow">
              <circle cx="91" cy="26" r="5" />
              <circle cx="96" cy="18" r="6.5" />
              <circle cx="102" cy="10" r="4.5" />
            </g>
          )}
          {/* Main Tavern Body */}
          <polygon points="70,112 34,94 34,60 70,78" fill={wallLeft} />
          <polygon points="70,112 106,94 106,60 70,78" fill={wallRight} />
          {/* Steep Gabled Roof */}
          <polygon points="70,38 28,61 70,80 112,61" fill={roofMain} />
          {/* Warm Windows */}
          <rect x="44" y="76" width="9" height="11" rx="2" fill={windowFill} />
          <rect x="57" y="83" width="8" height="14" rx="4" fill={isLit ? '#6E3F24' : '#4E4A43'} />
          <rect x="82" y="76" width="10" height="11" rx="2" fill={windowFill} />
          {/* Stage 3 Red-Gold Feast Lanterns & Market Awning */}
          {isMax && (
            <g>
              <polygon points="34,88 22,94 48,107 58,100" fill="#C84B31" stroke="#3E2E22" strokeWidth="1.3" />
              <circle cx="32" cy="66" r="3.5" fill="#FF6B4A" stroke="#E9B85D" strokeWidth="1" />
              <circle cx="70" cy="83" r="3.8" fill="#FF6B4A" stroke="#E9B85D" strokeWidth="1" />
              <circle cx="108" cy="66" r="3.5" fill="#FF6B4A" stroke="#E9B85D" strokeWidth="1" />
            </g>
          )}
        </g>
      )}

      {/* 5. FAIRY LAKE SANCTUARY (Emerald Basin + Waterside Pavilion + Boardwalk) */}
      {archetype === 'lake' && (
        <g stroke="#3E2E22" strokeWidth="1.6" strokeLinejoin="round">
          {/* Shimmering Lake Pond */}
          <ellipse
            cx="70"
            cy="98"
            rx="40"
            ry="18"
            fill={isFog ? '#737977' : stage === 1 ? '#7B9491' : isMax ? '#48938A' : '#588B84'}
          />
          {/* Wooden Boardwalk */}
          <polygon points="28,98 54,96 58,103 32,105" fill={isFog ? '#66645E' : '#9C744F'} />
          {/* Waterside Hexagonal Pavilion */}
          <rect x="64" y="58" width="4" height="28" fill={wallRight} />
          <rect x="86" y="58" width="4" height="28" fill={wallRight} />
          <rect x="75" y="62" width="4" height="26" fill={wallLeft} />
          <polygon points="77,38 54,58 77,67 100,58" fill={roofMain} />
          {isLit && <circle cx="77" cy="70" r="4" fill="#FCE08B" stroke="none" />}
          {/* Stage 3 Waterlilies & Swan */}
          {isMax && (
            <g stroke="none">
              <ellipse cx="48" cy="92" rx="5" ry="2.5" fill="#5D9E63" />
              <circle cx="48" cy="91" r="2.2" fill="#F7A8B8" />
              <ellipse cx="88" cy="103" rx="5" ry="2.5" fill="#5D9E63" />
              <circle cx="88" cy="102" r="2.2" fill="#FFF0B8" />
              {/* Graceful Black Swan */}
              <ellipse cx="64" cy="99" rx="5" ry="3" fill="#2A2B2E" />
              <path d="M60 99 Q57 92 61 91" stroke="#2A2B2E" strokeWidth="2" fill="none" />
            </g>
          )}
        </g>
      )}

      {/* 6. SEVEN-CROWN GUILD CITADEL (Collegiate Keep & Turrets) */}
      {archetype === 'castle' && (
        <g stroke="#3E2E22" strokeWidth="1.8" strokeLinejoin="round">
          {/* Central Keep */}
          <polygon points="70,108 42,94 42,50 70,64" fill={wallLeft} />
          <polygon points="70,108 98,94 98,50 70,64" fill={wallRight} />
          <polygon points="70,32 38,50 70,64 102,50" fill={roofMain} />
          {/* Left & Right Corner Turrets */}
          <rect x="28" y="56" width="16" height="38" rx="2" fill={wallLeft} />
          <polygon points="36,38 24,56 48,56" fill={roofMain} />
          <rect x="96" y="56" width="16" height="38" rx="2" fill={wallRight} />
          <polygon points="104,38 92,56 116,56" fill={roofMain} />
          {/* Gate & Windows */}
          <path d="M63 104 L63 86 Q70 80 77 86 L77 104 Z" fill={isLit ? '#6D4325' : '#4E4A44'} />
          <rect x="52" y="68" width="6" height="11" rx="3" fill={windowFill} />
          <rect x="82" y="68" width="6" height="11" rx="3" fill={windowFill} />
          {/* Stage 2+ Flying Heraldic College Banner */}
          {isLit && (
            <g>
              <line x1="70" y1="32" x2="70" y2="10" stroke="#493729" strokeWidth="2" />
              <polygon points="70,11 92,17 70,23" fill={bannerColor} stroke="#E9B85D" strokeWidth="1" />
            </g>
          )}
          {isMax && (
            <>
              <line x1="36" y1="38" x2="36" y2="24" stroke="#493729" strokeWidth="1.5" />
              <polygon points="36,24 48,28 36,32" fill="#C49A50" stroke="none" />
              <line x1="104" y1="38" x2="104" y2="24" stroke="#493729" strokeWidth="1.5" />
              <polygon points="104,24 116,28 104,32" fill="#3D6B48" stroke="none" />
            </>
          )}
        </g>
      )}

      {/* 7. LIWEN CEREMONIAL HALL (Grand High-Table Cathedral Hall) */}
      {archetype === 'hall' && (
        <g stroke="#3E2E22" strokeWidth="1.8" strokeLinejoin="round">
          <polygon points="70,110 30,90 30,58 70,78" fill={wallLeft} />
          <polygon points="70,110 110,90 110,58 70,78" fill={wallRight} />
          <polygon points="70,34 26,58 70,78 114,58" fill={roofMain} />
          {/* Rose Stained-Glass Window */}
          <circle cx="52" cy="74" r="7" fill={isMax ? '#F59E0B' : windowFill} />
          <rect x="80" y="72" width="7" height="14" rx="3.5" fill={windowFill} />
          <rect x="93" y="66" width="7" height="14" rx="3.5" fill={windowFill} />
          {/* Stage 3 Red Gala Carpet & Golden Trim */}
          {isMax && (
            <polygon points="52,101 36,110 46,115 62,106" fill="#A62B2B" stroke="#E9B85D" strokeWidth="1" />
          )}
        </g>
      )}

      {/* 8. KNIGHTS' GRAND ARENA (Domed Colosseum & Flame Braziers) */}
      {archetype === 'arena' && (
        <g stroke="#3E2E22" strokeWidth="1.8" strokeLinejoin="round">
          <ellipse cx="70" cy="92" rx="38" ry="18" fill={wallRight} />
          <path d="M32 92 L32 68 C32 52 108 52 108 68 L108 92 C108 106 32 106 32 92 Z" fill={wallLeft} />
          <ellipse cx="70" cy="68" rx="38" ry="16" fill={roofMain} />
          <ellipse cx="70" cy="68" rx="24" ry="10" fill={isMax ? '#5EA362' : '#7D8576'} />
          {/* Arches around Colosseum */}
          <rect x="44" y="78" width="6" height="11" rx="3" fill={windowFill} />
          <rect x="58" y="83" width="7" height="12" rx="3.5" fill={windowFill} />
          <rect x="75" y="83" width="7" height="12" rx="3.5" fill={windowFill} />
          <rect x="90" y="78" width="6" height="11" rx="3" fill={windowFill} />
          {/* Stage 2+ Blazing Braziers */}
          {isLit && (
            <g stroke="none">
              <path d="M32 62 Q28 50 34 46 Q39 52 36 62 Z" fill="#F59E0B" />
              <path d="M108 62 Q104 50 110 46 Q115 52 112 62 Z" fill="#F59E0B" />
            </g>
          )}
          {isMax && (
            <circle cx="70" cy="44" r="7" fill="#FCE08B" stroke="#C49A50" strokeWidth="2" />
          )}
        </g>
      )}

      {/* 9. CHENGDAO TWIN SPIRES (Twin Alchemy/Code Towers + Prismatic Crystal) */}
      {archetype === 'tower' && (
        <g stroke="#3E2E22" strokeWidth="1.8" strokeLinejoin="round">
          {/* Left Spire */}
          <polygon points="54,106 36,96 36,44 54,54" fill={wallLeft} />
          <polygon points="54,106 66,99 66,47 54,54" fill={wallRight} />
          <polygon points="51,22 33,44 54,54 69,46" fill={roofMain} />
          {/* Right Spire */}
          <polygon points="88,106 74,98 74,40 88,48" fill={wallLeft} />
          <polygon points="88,106 106,96 106,38 88,48" fill={wallRight} />
          <polygon points="90,18 71,40 88,48 109,38" fill={roofMain} />
          {/* Connecting Bridge */}
          <rect x="62" y="64" width="16" height="8" fill={roofAccent} />
          {/* Windows */}
          <rect x="43" y="62" width="5" height="11" rx="2.5" fill={windowFill} />
          <rect x="94" y="56" width="5" height="11" rx="2.5" fill={windowFill} />
          {/* Stage 3 Floating Prismatic Crystal */}
          {isMax && (
            <polygon
              points="70,12 63,24 70,36 77,24"
              fill="#7DD3FC"
              stroke="#E9B85D"
              strokeWidth="1.6"
              className="animate-float-slow"
            />
          )}
        </g>
      )}

      {/* 10. TWILIGHT RIDGE OBSERVATORY (Hilltop Steps + Sunset Octagonal Pavilion) */}
      {archetype === 'observatory' && (
        <g stroke="#3E2E22" strokeWidth="1.7" strokeLinejoin="round">
          {/* Stage 3 Golden Sunset Disc Behind Pavilion */}
          {isMax && (
            <circle cx="70" cy="48" r="28" fill="#F59E0B" opacity="0.45" stroke="none" />
          )}
          {/* Stepped Mountain Plinth */}
          <polygon points="70,114 32,95 70,77 108,95" fill={isFog ? '#64635C' : '#968B78'} />
          <polygon points="70,98 44,85 70,72 96,85" fill={wallLeft} />
          {/* Pavilion Pillars & Tiered Roof */}
          <rect x="54" y="54" width="4" height="28" fill={wallRight} />
          <rect x="82" y="54" width="4" height="28" fill={wallRight} />
          <polygon points="70,30 44,54 70,64 96,54" fill={roofMain} />
          {/* Brass Telescope in Stage 2+ */}
          {isLit && (
            <g>
              <line x1="74" y1="74" x2="94" y2="64" stroke="#D4A238" strokeWidth="3.5" strokeLinecap="round" />
              <circle cx="48" cy="88" r="3.5" fill="#FCE08B" stroke="none" />
            </g>
          )}
        </g>
      )}

      {/* 11. SYMPHONY CONSERVATORY SANCTUM (Middle Campus Opera Hall + 60-Stop Pipe Organ) */}
      {archetype === 'conservatory' && (
        <g stroke="#3E2E22" strokeWidth="1.7" strokeLinejoin="round">
          {/* Terraced Acoustic Base Wings */}
          <polygon points="70,112 28,91 28,62 70,82" fill={wallLeft} />
          <polygon points="70,112 112,91 112,62 70,82" fill={wallRight} />
          {/* Sweeping Wave Concert Roof ("声情山水") */}
          <path
            d="M 24 62 Q 48 34 70 44 Q 94 26 116 62 L 70 82 Z"
            fill={roofMain}
          />
          {/* Grand Pipe Organ Spires in Center-Back */}
          <rect x="59" y="30" width="4" height="26" rx="2" fill={isFog ? '#66645E' : isMax ? '#E9B85D' : '#C9B38C'} />
          <rect x="65" y="22" width="4.5" height="34" rx="2" fill={isFog ? '#66645E' : isMax ? '#FCE08B' : '#D7C39E'} />
          <rect x="71" y="25" width="4.5" height="31" rx="2" fill={isFog ? '#66645E' : isMax ? '#FCE08B' : '#D7C39E'} />
          <rect x="77" y="32" width="4" height="24" rx="2" fill={isFog ? '#66645E' : isMax ? '#E9B85D' : '#C9B38C'} />
          {/* Practice Room & Opera Arched Windows */}
          <rect x="38" y="74" width="7" height="12" rx="3.5" fill={windowFill} />
          <rect x="50" y="80" width="7" height="12" rx="3.5" fill={windowFill} />
          <rect x="83" y="80" width="7" height="12" rx="3.5" fill={windowFill} />
          <rect x="95" y="74" width="7" height="12" rx="3.5" fill={windowFill} />
          {/* Stage 3 Floating Golden Musical Notes */}
          {isMax && (
            <g className="animate-float-slow" fill="#FCE08B" stroke="#7A5413" strokeWidth="0.8">
              <circle cx="40" cy="34" r="3.2" />
              <line x1="43" y1="34" x2="43" y2="21" stroke="#FCE08B" strokeWidth="2" />
              <line x1="43" y1="21" x2="50" y2="24" stroke="#FCE08B" strokeWidth="2.5" />
              <circle cx="100" cy="30" r="3.2" />
              <line x1="103" y1="30" x2="103" y2="18" stroke="#FCE08B" strokeWidth="2" />
            </g>
          )}
        </g>
      )}

      {/* Stage 3 Floating Golden Sparkles */}
      {isMax && (
        <g fill="#FFF3B0" stroke="none">
          <circle cx="24" cy="48" r="2.2" />
          <circle cx="116" cy="44" r="2.5" />
          <circle cx="108" cy="24" r="1.8" />
          <circle cx="34" cy="26" r="1.8" />
        </g>
      )}

      {/* Stage 0 Swirling Mist Shroud & Mystery Rune */}
      {isFog && (
        <g>
          <ellipse cx="62" cy="86" rx="44" ry="18" fill="#C8C6BA" opacity="0.78" />
          <ellipse cx="82" cy="72" rx="38" ry="16" fill="#DCDAD0" opacity="0.72" />
          <ellipse cx="56" cy="60" rx="32" ry="14" fill="#B6B4A8" opacity="0.65" />
          <circle cx="70" cy="64" r="13" fill="#3B352E" fillOpacity="0.82" stroke="#C49A50" strokeWidth="1.5" />
          <text
            x="70"
            y="69"
            textAnchor="middle"
            fill="#E9D9B7"
            fontSize="15"
            fontWeight="bold"
            fontFamily="Georgia, serif"
          >
            ?
          </text>
        </g>
      )}
    </svg>
  );
};
