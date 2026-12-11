import { GarmentVisualType } from '../data/catalog';

interface GarmentVisualProps {
  type: GarmentVisualType;
  label: string;
}

export function GarmentVisual({ type, label }: GarmentVisualProps) {
  return (
    <div
      className="relative h-full w-full overflow-hidden bg-[#171410]"
      role="img"
      aria-label={label}
    >
      {/* Fondo cálido de vitrina boutique inspirado en la iluminación dorada de RB Studio */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 34%, rgba(242, 219, 173, 0.34) 0%, rgba(196, 154, 82, 0.16) 44%, rgba(16, 15, 14, 0.96) 88%)',
        }}
      />
      {/* Riel superior dorado sutil */}
      <div className="absolute inset-x-6 top-6 h-[2px] bg-gradient-to-r from-[#8E6F32]/40 via-[#DFBE78]/75 to-[#8E6F32]/40" />

      <svg
        viewBox="0 0 320 380"
        className="relative z-10 h-full w-full drop-shadow-[0_18px_28px_rgba(0,0,0,0.55)]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {type === 'tee-airmail' && (
          <g>
            {/* Gancho de madera */}
            <path d="M160 28C160 21 167 19 167 25C167 29 160 32 160 39" stroke="#D5B26B" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M108 72L160 44L212 72" stroke="#C59657" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
            {/* Camiseta blanca oversize */}
            <path
              d="M114 70L136 62C143 72 177 72 184 62L206 70L258 112L235 152L214 140V318H106V140L85 152L62 112L114 70Z"
              fill="#F5F3EE"
              stroke="#D8D2C5"
              strokeWidth="1.5"
            />
            <path d="M135 63C144 77 176 77 185 63" stroke="#C9C1B2" strokeWidth="2" />
            {/* Estampado frontal estilo Air Mail */}
            <rect x="128" y="128" width="64" height="84" rx="2" fill="#121213" />
            <path d="M128 128L192 212M192 128L128 212" stroke="#C81E2B" strokeWidth="9" />
            <text x="160" y="176" textAnchor="middle" fill="#F5F2EB" fontSize="22" fontWeight="700" fontFamily="serif">
              23
            </text>
            <text x="160" y="205" textAnchor="middle" fill="#F5F2EB" fontSize="7" letterSpacing="2">
              URBAN EDITION
            </text>
          </g>
        )}

        {type === 'shirt-cuban' && (
          <g>
            <path d="M160 28C160 21 167 19 167 25C167 29 160 32 160 39" stroke="#D5B26B" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M108 72L160 44L212 72" stroke="#B6874A" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
            {/* Camisa cubana carbón */}
            <path
              d="M112 70L138 60L160 88L182 60L208 70L256 110L234 150L214 138V318H106V138L86 150L64 110L112 70Z"
              fill="#1E1F22"
              stroke="#3A3A3F"
              strokeWidth="1.5"
            />
            {/* Solapas cuello cubano */}
            <path d="M138 60L160 98L130 96L124 74Z" fill="#2A2B2F" stroke="#45454C" strokeWidth="1" />
            <path d="M182 60L160 98L190 96L196 74Z" fill="#2A2B2F" stroke="#45454C" strokeWidth="1" />
            {/* Botonadura y bolsillo */}
            <line x1="160" y1="98" x2="160" y2="318" stroke="#323338" strokeWidth="1.5" />
            {[128, 162, 196, 230, 264].map((y) => (
              <circle key={y} cx="160" cy={y} r="2.5" fill="#C8A24A" />
            ))}
            <rect x="176" y="132" width="26" height="30" rx="2" fill="#25262A" stroke="#3F4046" strokeWidth="1" />
            <text x="189" y="151" textAnchor="middle" fill="#C8A24A" fontSize="8" fontFamily="serif" fontWeight="700">
              RB
            </text>
          </g>
        )}

        {type === 'bermuda-cargo' && (
          <g>
            {/* Pretina y cuerpo bermuda cargo arena */}
            <rect x="92" y="78" width="136" height="24" rx="2" fill="#BFA882" stroke="#9B835E" strokeWidth="1.5" />
            <path
              d="M92 102H228L244 294H172L160 198L148 294H76L92 102Z"
              fill="#D4C2A3"
              stroke="#A38E6B"
              strokeWidth="1.5"
            />
            {/* Bragueta y trabillas */}
            <line x1="160" y1="102" x2="160" y2="154" stroke="#9B835E" strokeWidth="1.5" />
            {[106, 134, 186, 214].map((x) => (
              <rect key={x} x={x} y="78" width="5" height="24" fill="#A68F6B" />
            ))}
            {/* Bolsillos cargo laterales */}
            <rect x="82" y="168" width="32" height="58" rx="3" fill="#C8B493" stroke="#9B835E" strokeWidth="1.3" />
            <path d="M82 182H114" stroke="#9B835E" strokeWidth="1.3" />
            <rect x="206" y="168" width="32" height="58" rx="3" fill="#C8B493" stroke="#9B835E" strokeWidth="1.3" />
            <path d="M206 182H238" stroke="#9B835E" strokeWidth="1.3" />
            <text x="222" y="206" textAnchor="middle" fill="#463B2A" fontSize="8" fontFamily="serif" fontWeight="700">
              RB
            </text>
          </g>
        )}

        {type === 'underwear-pack' && (
          <g>
            {/* Trío apilado minimalista */}
            <g transform="translate(0, -18)">
              <path d="M98 110H222L228 212H172L160 178L148 212H92L98 110Z" fill="#2E2F34" stroke="#474950" strokeWidth="1.2" />
              <rect x="98" y="110" width="124" height="22" fill="#17171A" />
            </g>
            <g transform="translate(0, 26)">
              <path d="M94 128H226L232 232H172L160 198L148 232H88L94 128Z" fill="#E7E2D8" stroke="#C9C2B5" strokeWidth="1.2" />
              <rect x="94" y="128" width="132" height="22" fill="#141416" />
            </g>
            <g transform="translate(0, 70)">
              <path d="M90 144H230L236 254H172L160 218L148 254H84L90 144Z" fill="#151517" stroke="#2D2E33" strokeWidth="1.5" />
              <rect x="90" y="144" width="140" height="24" fill="#0B0B0C" stroke="#C8A24A" strokeWidth="1" />
              <text x="160" y="160" textAnchor="middle" fill="#F5F2EB" fontSize="9.5" letterSpacing="3" fontWeight="600">
                RB STUDIO
              </text>
            </g>
          </g>
        )}

        {type === 'kids-tee' && (
          <g>
            <path d="M160 44C160 38 166 36 166 41C166 45 160 48 160 54" stroke="#D5B26B" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M116 82L160 58L204 82" stroke="#C59657" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
            <path
              d="M122 80L142 73C147 82 173 82 178 73L198 80L240 116L221 150L203 140V296H117V140L99 150L80 116L122 80Z"
              fill="#F3EFE6"
              stroke="#D6CFC1"
              strokeWidth="1.5"
            />
            <circle cx="160" cy="158" r="24" fill="#111112" stroke="#C8A24A" strokeWidth="1.5" />
            <text x="160" y="161" textAnchor="middle" fill="#F5F2EB" fontSize="16" fontFamily="serif" fontWeight="700">
              R/B
            </text>
            <text x="160" y="196" textAnchor="middle" fill="#1D1D1F" fontSize="8" letterSpacing="2" fontWeight="700">
              JUNIOR CLUB
            </text>
          </g>
        )}

        {type === 'kids-shirt' && (
          <g>
            <path d="M160 44C160 38 166 36 166 41C166 45 160 48 160 54" stroke="#D5B26B" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M116 82L160 58L204 82" stroke="#C59657" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
            <path
              d="M122 80L142 70L160 94L178 70L198 80L238 115L220 148L202 138V296H118V138L100 148L82 115L122 80Z"
              fill="#FAF8F3"
              stroke="#DDD7CA"
              strokeWidth="1.5"
            />
            <path d="M142 70L160 98L136 96Z" fill="#ECE7DC" stroke="#D4CCC0" strokeWidth="1" />
            <path d="M178 70L160 98L184 96Z" fill="#ECE7DC" stroke="#D4CCC0" strokeWidth="1" />
            <line x1="160" y1="98" x2="160" y2="296" stroke="#E2DDD2" strokeWidth="1.5" />
            {[124, 156, 188, 220, 252].map((y) => (
              <circle key={y} cx="160" cy={y} r="2.2" fill="#B89342" />
            ))}
            <rect x="174" y="128" width="22" height="24" rx="2" fill="#F2EDE2" stroke="#D8D1C4" strokeWidth="1" />
            <text x="185" y="144" textAnchor="middle" fill="#171718" fontSize="7" fontFamily="serif" fontWeight="700">
              RB
            </text>
          </g>
        )}

        {type === 'kids-bermuda' && (
          <g>
            <rect x="102" y="92" width="116" height="22" rx="4" fill="#141416" stroke="#36373C" strokeWidth="1.2" />
            <path
              d="M102 114H218L230 282H169L160 202L151 282H90L102 114Z"
              fill="#1E1F23"
              stroke="#3B3C42"
              strokeWidth="1.5"
            />
            {/* Cordones dorados */}
            <path d="M153 114C151 132 148 142 145 150" stroke="#D5B26B" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M167 114C169 132 172 142 175 150" stroke="#D5B26B" strokeWidth="2.5" strokeLinecap="round" />
            {/* Franja lateral minimalista */}
            <line x1="215" y1="120" x2="225" y2="278" stroke="#C8A24A" strokeWidth="2" />
            <text x="194" y="254" textAnchor="middle" fill="#F5F2EB" fontSize="10" fontFamily="serif" fontWeight="700">
              RB
            </text>
          </g>
        )}

        {type === 'slide-sandal' && (
          <g>
            {/* Sombra en plataforma */}
            <ellipse cx="160" cy="306" rx="108" ry="16" fill="rgba(0,0,0,0.45)" />
            {/* Chancla izquierda */}
            <g transform="translate(-38, 12) rotate(-6 150 200)">
              <rect x="104" y="88" width="66" height="206" rx="32" fill="#17181B" stroke="#3A3B40" strokeWidth="1.5" />
              <rect x="110" y="96" width="54" height="190" rx="26" fill="#101012" />
              {/* Banda superior moldeada */}
              <path d="M103 142C118 134 156 134 171 142V196C156 188 118 188 103 196V142Z" fill="#232428" stroke="#C8A24A" strokeWidth="1.2" />
              <text x="137" y="172" textAnchor="middle" fill="#F5F2EB" fontSize="15" fontFamily="serif" fontWeight="700">
                R/B
              </text>
            </g>
            {/* Chancla derecha */}
            <g transform="translate(42, 4) rotate(6 170 200)">
              <rect x="150" y="88" width="66" height="206" rx="32" fill="#17181B" stroke="#3A3B40" strokeWidth="1.5" />
              <rect x="156" y="96" width="54" height="190" rx="26" fill="#101012" />
              <path d="M149 142C164 134 202 134 217 142V196C202 188 164 188 149 196V142Z" fill="#232428" stroke="#C8A24A" strokeWidth="1.2" />
              <text x="183" y="172" textAnchor="middle" fill="#F5F2EB" fontSize="15" fontFamily="serif" fontWeight="700">
                R/B
              </text>
            </g>
          </g>
        )}
      </svg>
    </div>
  );
}
