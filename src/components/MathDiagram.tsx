import type { DiagramId, Language } from '../types/curriculum';
import { RichMath } from './RichMath';

interface MathDiagramProps {
  diagramId: DiagramId;
  lang: Language;
  caption?: string;
}

export const VALID_DIAGRAM_IDS: readonly DiagramId[] = [
  'venn-operations',
  'abs-neighborhood',
  'line-slope-distance',
  'circle-tangent',
  'special-functions',
  'graph-transforms',
  'unit-circle-trig',
  'exp-ln-symmetry',
  'epsilon-delta-box',
  'one-sided-jump',
  'sinx-over-x-sector',
  'discontinuity-types',
  'bolzano-ivt',
  'secant-to-tangent-and-corner',
] as const;

export function MathDiagram({ diagramId, lang, caption }: MathDiagramProps) {
  const isEn = lang === 'en';

  return (
    <figure className="lesson-diagram-card">
      <div className="lesson-diagram-scroll">
        {diagramId === 'venn-operations' && (
          <svg
            viewBox="0 0 660 175"
            className="lesson-diagram-svg"
            role="img"
            aria-label={isEn ? 'Venn diagrams for union, intersection, and set difference' : 'Birleşim, kesişim ve fark için Venn şemaları'}
          >
            {/* Panel 1: Union */}
            <g transform="translate(10, 10)">
              <rect x="0" y="0" width="200" height="125" rx="8" fill="var(--surface)" stroke="var(--border)" />
              <circle cx="80" cy="64" r="40" fill="var(--primary)" fillOpacity="0.22" stroke="var(--primary)" strokeWidth="2" />
              <circle cx="122" cy="64" r="40" fill="var(--primary)" fillOpacity="0.22" stroke="var(--primary)" strokeWidth="2" />
              <text x="58" y="68" fill="var(--text)" fontSize="13" fontWeight="600" textAnchor="middle">A</text>
              <text x="142" y="68" fill="var(--text)" fontSize="13" fontWeight="600" textAnchor="middle">B</text>
              <text x="100" y="148" fill="var(--text)" fontSize="13" fontWeight="600" textAnchor="middle">
                {isEn ? 'A ∪ B (Union)' : 'A ∪ B (Birleşim)'}
              </text>
            </g>
            {/* Panel 2: Intersection */}
            <g transform="translate(230, 10)">
              <defs>
                <clipPath id="venn-inter-a"><circle cx="80" cy="64" r="40" /></clipPath>
              </defs>
              <rect x="0" y="0" width="200" height="125" rx="8" fill="var(--surface)" stroke="var(--border)" />
              <circle cx="122" cy="64" r="40" fill="var(--primary)" fillOpacity="0.34" clipPath="url(#venn-inter-a)" />
              <circle cx="80" cy="64" r="40" fill="none" stroke="var(--primary)" strokeWidth="2" />
              <circle cx="122" cy="64" r="40" fill="none" stroke="var(--primary)" strokeWidth="2" />
              <text x="58" y="68" fill="var(--text)" fontSize="13" fontWeight="600" textAnchor="middle">A</text>
              <text x="142" y="68" fill="var(--text)" fontSize="13" fontWeight="600" textAnchor="middle">B</text>
              <text x="100" y="148" fill="var(--text)" fontSize="13" fontWeight="600" textAnchor="middle">
                {isEn ? 'A ∩ B (Intersection)' : 'A ∩ B (Kesişim)'}
              </text>
            </g>
            {/* Panel 3: Difference */}
            <g transform="translate(450, 10)">
              <defs>
                <mask id="venn-diff-mask">
                  <rect x="0" y="0" width="200" height="125" fill="white" />
                  <circle cx="122" cy="64" r="40" fill="black" />
                </mask>
              </defs>
              <rect x="0" y="0" width="200" height="125" rx="8" fill="var(--surface)" stroke="var(--border)" />
              <circle cx="80" cy="64" r="40" fill="var(--accent)" fillOpacity="0.28" mask="url(#venn-diff-mask)" />
              <circle cx="80" cy="64" r="40" fill="none" stroke="var(--accent)" strokeWidth="2" />
              <circle cx="122" cy="64" r="40" fill="none" stroke="var(--border-strong)" strokeWidth="2" />
              <text x="64" y="68" fill="var(--text)" fontSize="13" fontWeight="600" textAnchor="middle">A</text>
              <text x="138" y="68" fill="var(--text-secondary)" fontSize="13" fontWeight="600" textAnchor="middle">B</text>
              <text x="100" y="148" fill="var(--text)" fontSize="13" fontWeight="600" textAnchor="middle">
                {isEn ? 'A \\ B (Difference)' : 'A \\ B (Fark)'}
              </text>
            </g>
          </svg>
        )}

        {diagramId === 'abs-neighborhood' && (
          <svg
            viewBox="0 0 600 135"
            className="lesson-diagram-svg"
            role="img"
            aria-label={isEn ? 'Open neighborhood interval (a - epsilon, a + epsilon)' : '(a - ε, a + ε) komşuluk aralığı'}
          >
            {/* Shaded interval bar */}
            <rect x="160" y="54" width="280" height="12" rx="6" fill="var(--primary)" fillOpacity="0.18" />
            {/* Number line */}
            <line x1="40" y1="60" x2="560" y2="60" stroke="var(--border-strong)" strokeWidth="2" />
            <polygon points="560,60 549,54 549,66" fill="var(--border-strong)" />
            <polygon points="40,60 51,54 51,66" fill="var(--border-strong)" />
            {/* Highlighted segment */}
            <line x1="160" y1="60" x2="440" y2="60" stroke="var(--primary)" strokeWidth="3.5" />
            {/* Radius braces above */}
            <line x1="166" y1="36" x2="296" y2="36" stroke="var(--accent)" strokeWidth="1.6" />
            <line x1="304" y1="36" x2="434" y2="36" stroke="var(--accent)" strokeWidth="1.6" />
            <line x1="160" y1="30" x2="160" y2="48" stroke="var(--accent)" strokeWidth="1.4" />
            <line x1="300" y1="30" x2="300" y2="48" stroke="var(--accent)" strokeWidth="1.4" />
            <line x1="440" y1="30" x2="440" y2="48" stroke="var(--accent)" strokeWidth="1.4" />
            <text x="230" y="27" fill="var(--accent)" fontSize="13" fontWeight="600" textAnchor="middle">ε</text>
            <text x="370" y="27" fill="var(--accent)" fontSize="13" fontWeight="600" textAnchor="middle">ε</text>
            {/* Points */}
            <circle cx="160" cy="60" r="6" fill="var(--surface-raised)" stroke="var(--primary)" strokeWidth="2.5" />
            <circle cx="300" cy="60" r="5" fill="var(--accent)" />
            <circle cx="440" cy="60" r="6" fill="var(--surface-raised)" stroke="var(--primary)" strokeWidth="2.5" />
            {/* Labels */}
            <text x="160" y="88" fill="var(--text)" fontSize="13" textAnchor="middle">a − ε</text>
            <text x="300" y="88" fill="var(--accent)" fontSize="13" fontWeight="700" textAnchor="middle">a</text>
            <text x="440" y="88" fill="var(--text)" fontSize="13" textAnchor="middle">a + ε</text>
            <text x="300" y="118" fill="var(--text-secondary)" fontSize="13" textAnchor="middle">
              {isEn ? '|x − a| < ε  ⟺  a − ε < x < a + ε' : '|x − a| < ε  ⟺  a − ε < x < a + ε'}
            </text>
          </svg>
        )}

        {diagramId === 'line-slope-distance' && (
          <svg
            viewBox="0 0 560 250"
            className="lesson-diagram-svg"
            role="img"
            aria-label={isEn ? 'Line slope angle and perpendicular distance from a point' : 'Doğrunun eğim açısı ve bir noktanın doğruya uzaklığı'}
          >
            {/* Axes */}
            <line x1="40" y1="195" x2="520" y2="195" stroke="var(--border-strong)" strokeWidth="1.8" />
            <polygon points="520,195 509,189 509,201" fill="var(--border-strong)" />
            <line x1="110" y1="230" x2="110" y2="20" stroke="var(--border-strong)" strokeWidth="1.8" />
            <polygon points="110,20 104,31 116,31" fill="var(--border-strong)" />
            <text x="530" y="200" fill="var(--text)" fontSize="13">x</text>
            <text x="108" y="14" fill="var(--text)" fontSize="13" textAnchor="middle">y</text>
            <text x="97" y="213" fill="var(--text-secondary)" fontSize="12">O</text>
            {/* Line Ax + By + C = 0 */}
            <line x1="70" y1="220" x2="475" y2="42" stroke="var(--primary)" strokeWidth="2.8" />
            <text x="415" y="45" fill="var(--primary)" fontSize="13" fontWeight="600">Ax + By + C = 0</text>
            {/* Angle alpha at x-intercept (127, 195) */}
            <path d="M 167 195 A 40 40 0 0 0 163.5 178.9" fill="none" stroke="var(--accent)" strokeWidth="2" />
            <text x="177" y="186" fill="var(--accent)" fontSize="13" fontWeight="600">α</text>
            <text x="200" y="218" fill="var(--text-secondary)" fontSize="12">m = tan α</text>
            {/* Point P(255, 58) and perpendicular foot H */}
            <line x1="255" y1="58" x2="293.8" y2="121.6" stroke="var(--accent)" strokeWidth="2" strokeDasharray="5 4" />
            {/* Right-angle marker at H (computed along unit tangent and normal) */}
            <path d="M 284 126 L 279 117.5 L 288 112" fill="none" stroke="var(--accent)" strokeWidth="1.6" />
            <circle cx="255" cy="58" r="5" fill="var(--accent)" />
            <circle cx="294" cy="122" r="4" fill="var(--primary)" />
            <text x="242" y="48" fill="var(--text)" fontSize="13" fontWeight="600" textAnchor="end">P(x₀, y₀)</text>
            <text x="285" y="92" fill="var(--accent)" fontSize="13" fontWeight="700">d</text>
            <text x="307" y="132" fill="var(--text-secondary)" fontSize="12">H</text>
          </svg>
        )}

        {diagramId === 'circle-tangent' && (
          <svg
            viewBox="0 0 540 245"
            className="lesson-diagram-svg"
            role="img"
            aria-label={isEn ? 'Circle radius perpendicular to tangent line' : 'Çemberde değme noktasında teğete dik yarıçap'}
          >
            {/* Axes */}
            <line x1="40" y1="205" x2="500" y2="205" stroke="var(--border-strong)" strokeWidth="1.6" />
            <line x1="90" y1="230" x2="90" y2="18" stroke="var(--border-strong)" strokeWidth="1.6" />
            <text x="510" y="210" fill="var(--text)" fontSize="13">x</text>
            <text x="90" y="13" fill="var(--text)" fontSize="13" textAnchor="middle">y</text>
            {/* Circle center M(240, 120), r = 72 */}
            <circle cx="240" cy="120" r="72" fill="var(--primary)" fillOpacity="0.08" stroke="var(--primary)" strokeWidth="2.5" />
            {/* Radius M -> T (angle -38 deg): T = (296.7, 75.7) */}
            <line x1="240" y1="120" x2="296.7" y2="75.7" stroke="var(--accent)" strokeWidth="2.4" />
            {/* Tangent line perpendicular to radius at T */}
            <line x1="229" y1="-11" x2="386" y2="190" stroke="var(--text)" strokeWidth="2.2" />
            {/* Right-angle marker at T */}
            <path d="M 288.8 81.9 L 295 89.8 L 302.9 83.6" fill="none" stroke="var(--accent)" strokeWidth="1.6" />
            {/* Centers & dashed projections */}
            <line x1="240" y1="120" x2="240" y2="205" stroke="var(--border-strong)" strokeWidth="1.3" strokeDasharray="4 4" />
            <line x1="90" y1="120" x2="240" y2="120" stroke="var(--border-strong)" strokeWidth="1.3" strokeDasharray="4 4" />
            <circle cx="240" cy="120" r="4.5" fill="var(--primary)" />
            <circle cx="296.7" cy="75.7" r="4.8" fill="var(--accent)" />
            {/* Labels */}
            <text x="233" y="136" fill="var(--text)" fontSize="13" fontWeight="600" textAnchor="end">M(a, b)</text>
            <text x="240" y="222" fill="var(--text-secondary)" fontSize="12" textAnchor="middle">a</text>
            <text x="78" y="124" fill="var(--text-secondary)" fontSize="12" textAnchor="end">b</text>
            <text x="262" y="92" fill="var(--accent)" fontSize="13" fontWeight="700">r</text>
            <text x="311" y="72" fill="var(--text)" fontSize="13" fontWeight="600">T(x₀, y₀)</text>
            <text x="394" y="190" fill="var(--text)" fontSize="13" fontStyle="italic">
              {isEn ? 'tangent t' : 'teğet t'}
            </text>
          </svg>
        )}

        {diagramId === 'special-functions' && (
          <svg
            viewBox="0 0 660 190"
            className="lesson-diagram-svg"
            role="img"
            aria-label={isEn ? 'Graphs of |x|, sgn(x), and floor(x)' : '|x|, sgn(x) ve tam değer fonksiyonlarının grafikleri'}
          >
            {/* Panel 1: y = |x| */}
            <g transform="translate(10, 8)">
              <rect x="0" y="0" width="200" height="145" rx="8" fill="var(--surface)" stroke="var(--border)" />
              <line x1="20" y1="115" x2="180" y2="115" stroke="var(--border-strong)" strokeWidth="1.4" />
              <line x1="100" y1="133" x2="100" y2="18" stroke="var(--border-strong)" strokeWidth="1.4" />
              <polyline points="35,50 100,115 165,50" fill="none" stroke="var(--primary)" strokeWidth="2.8" strokeLinejoin="round" />
              <circle cx="100" cy="115" r="3.5" fill="var(--primary)" />
              <text x="100" y="168" fill="var(--text)" fontSize="13" fontWeight="600" textAnchor="middle">y = |x|</text>
            </g>
            {/* Panel 2: y = sgn(x) */}
            <g transform="translate(230, 8)">
              <rect x="0" y="0" width="200" height="145" rx="8" fill="var(--surface)" stroke="var(--border)" />
              <line x1="20" y1="75" x2="180" y2="75" stroke="var(--border-strong)" strokeWidth="1.4" />
              <line x1="100" y1="133" x2="100" y2="18" stroke="var(--border-strong)" strokeWidth="1.4" />
              <line x1="26" y1="109" x2="96" y2="109" stroke="var(--primary)" strokeWidth="2.8" />
              <line x1="104" y1="41" x2="174" y2="41" stroke="var(--primary)" strokeWidth="2.8" />
              <circle cx="100" cy="109" r="4.5" fill="var(--surface)" stroke="var(--primary)" strokeWidth="2.2" />
              <circle cx="100" cy="41" r="4.5" fill="var(--surface)" stroke="var(--primary)" strokeWidth="2.2" />
              <circle cx="100" cy="75" r="4" fill="var(--accent)" />
              <text x="84" y="45" fill="var(--text-secondary)" fontSize="12" textAnchor="end">1</text>
              <text x="112" y="114" fill="var(--text-secondary)" fontSize="12">−1</text>
              <text x="100" y="168" fill="var(--text)" fontSize="13" fontWeight="600" textAnchor="middle">y = sgn(x)</text>
            </g>
            {/* Panel 3: y = [[x]] */}
            <g transform="translate(450, 8)">
              <rect x="0" y="0" width="200" height="145" rx="8" fill="var(--surface)" stroke="var(--border)" />
              <line x1="20" y1="90" x2="180" y2="90" stroke="var(--border-strong)" strokeWidth="1.4" />
              <line x1="85" y1="133" x2="85" y2="18" stroke="var(--border-strong)" strokeWidth="1.4" />
              {/* steps: [-1,0)->-1, [0,1)->0, [1,2)->1, [2,3)->2 */}
              <line x1="55" y1="115" x2="81" y2="115" stroke="var(--primary)" strokeWidth="2.8" />
              <circle cx="55" cy="115" r="3.5" fill="var(--primary)" />
              <circle cx="85" cy="115" r="4" fill="var(--surface)" stroke="var(--primary)" strokeWidth="2" />
              <line x1="85" y1="90" x2="111" y2="90" stroke="var(--primary)" strokeWidth="2.8" />
              <circle cx="85" cy="90" r="3.5" fill="var(--primary)" />
              <circle cx="115" cy="90" r="4" fill="var(--surface)" stroke="var(--primary)" strokeWidth="2" />
              <line x1="115" y1="65" x2="141" y2="65" stroke="var(--primary)" strokeWidth="2.8" />
              <circle cx="115" cy="65" r="3.5" fill="var(--primary)" />
              <circle cx="145" cy="65" r="4" fill="var(--surface)" stroke="var(--primary)" strokeWidth="2" />
              <line x1="145" y1="40" x2="171" y2="40" stroke="var(--primary)" strokeWidth="2.8" />
              <circle cx="145" cy="40" r="3.5" fill="var(--primary)" />
              <circle cx="175" cy="40" r="4" fill="var(--surface)" stroke="var(--primary)" strokeWidth="2" />
              <text x="100" y="168" fill="var(--text)" fontSize="13" fontWeight="600" textAnchor="middle">
                {isEn ? 'y = ⟦x⟧ (Floor)' : 'y = ⟦x⟧ (Tam Değer)'}
              </text>
            </g>
          </svg>
        )}

        {diagramId === 'graph-transforms' && (
          <svg
            viewBox="0 0 620 205"
            className="lesson-diagram-svg"
            role="img"
            aria-label={isEn ? 'Shifting and absolute value reflection of a graph' : 'Grafik öteleme ve |f(x)| katlama dönüşümü'}
          >
            {/* Left panel: Translation */}
            <g transform="translate(15, 10)">
              <rect x="0" y="0" width="285" height="158" rx="8" fill="var(--surface)" stroke="var(--border)" />
              <line x1="20" y1="120" x2="265" y2="120" stroke="var(--border-strong)" strokeWidth="1.4" />
              <line x1="90" y1="145" x2="90" y2="16" stroke="var(--border-strong)" strokeWidth="1.4" />
              {/* y = f(x) parabola centered at (90, 120) */}
              <path d="M 40 50 Q 90 190 140 50" fill="none" stroke="var(--border-strong)" strokeWidth="2.2" strokeDasharray="5 4" />
              {/* y = f(x-c) + k shifted right +65, up -32 */}
              <path d="M 105 18 Q 155 158 205 18" fill="none" stroke="var(--primary)" strokeWidth="2.6" />
              {/* Shift arrow */}
              <line x1="90" y1="120" x2="152" y2="90" stroke="var(--accent)" strokeWidth="1.8" />
              <circle cx="90" cy="120" r="3.5" fill="var(--border-strong)" />
              <circle cx="155" cy="88" r="4" fill="var(--accent)" />
              <text x="128" y="114" fill="var(--accent)" fontSize="12" fontWeight="600">(+c, +k)</text>
              <text x="142" y="180" fill="var(--text)" fontSize="13" fontWeight="600" textAnchor="middle">
                y = f(x − c) + k
              </text>
            </g>
            {/* Right panel: y = |f(x)| */}
            <g transform="translate(320, 10)">
              <rect x="0" y="0" width="285" height="158" rx="8" fill="var(--surface)" stroke="var(--border)" />
              <line x1="20" y1="100" x2="265" y2="100" stroke="var(--border-strong)" strokeWidth="1.4" />
              <line x1="142" y1="145" x2="142" y2="16" stroke="var(--border-strong)" strokeWidth="1.4" />
              {/* Negative part dashed below x-axis */}
              <path d="M 92 100 Q 142 172 192 100" fill="none" stroke="var(--border-strong)" strokeWidth="2" strokeDasharray="5 4" />
              {/* Resulting y = |f(x)| */}
              <path d="M 58 26 Q 76 68 92 100 Q 142 28 192 100 Q 208 68 226 26" fill="none" stroke="var(--primary)" strokeWidth="2.8" strokeLinejoin="round" />
              <circle cx="92" cy="100" r="3.5" fill="var(--accent)" />
              <circle cx="192" cy="100" r="3.5" fill="var(--accent)" />
              <text x="142" y="180" fill="var(--text)" fontSize="13" fontWeight="600" textAnchor="middle">
                {isEn ? 'y = |f(x)| (Fold above x-axis)' : 'y = |f(x)| (Alttaki kısmı yansıt)'}
              </text>
            </g>
          </svg>
        )}

        {diagramId === 'unit-circle-trig' && (
          <svg
            viewBox="0 0 460 270"
            className="lesson-diagram-svg"
            role="img"
            aria-label={isEn ? 'Unit circle showing cos, sin, and tan' : 'Birim çember üzerinde cos, sin ve tan gösterimi'}
          >
            {/* Axes */}
            <line x1="50" y1="140" x2="405" y2="140" stroke="var(--border-strong)" strokeWidth="1.6" />
            <polygon points="405,140 394,134 394,146" fill="var(--border-strong)" />
            <line x1="185" y1="255" x2="185" y2="20" stroke="var(--border-strong)" strokeWidth="1.6" />
            <polygon points="185,20 179,31 191,31" fill="var(--border-strong)" />
            {/* Circle center (185,140), r = 95 */}
            <circle cx="185" cy="140" r="95" fill="var(--primary)" fillOpacity="0.06" stroke="var(--primary)" strokeWidth="2.2" />
            {/* Tangent line x = 1 => x = 280 */}
            <line x1="280" y1="22" x2="280" y2="245" stroke="var(--border-strong)" strokeWidth="1.6" strokeDasharray="5 4" />
            <text x="286" y="34" fill="var(--text-secondary)" fontSize="12">x = 1</text>
            {/* Angle theta = 36 deg: P = (185 + 95*0.809, 140 - 95*0.588) = (261.9, 84.1); tan intercept at x=280: y = 140 - 95*0.7265 = 71.0 */}
            <line x1="185" y1="140" x2="280" y2="71" stroke="var(--text)" strokeWidth="2" />
            {/* cos segment */}
            <line x1="185" y1="140" x2="262" y2="140" stroke="var(--primary)" strokeWidth="3" />
            {/* sin segment */}
            <line x1="262" y1="140" x2="262" y2="84" stroke="var(--accent)" strokeWidth="3" />
            {/* tan segment */}
            <line x1="280" y1="140" x2="280" y2="71" stroke="var(--success)" strokeWidth="3" />
            {/* Angle arc */}
            <path d="M 218 140 A 33 33 0 0 0 211.7 120.6" fill="none" stroke="var(--text)" strokeWidth="1.6" />
            <circle cx="262" cy="84" r="4.5" fill="var(--accent)" />
            <circle cx="280" cy="71" r="4" fill="var(--success)" />
            <text x="223" y="131" fill="var(--text)" fontSize="13">θ</text>
            <text x="222" y="160" fill="var(--primary)" fontSize="12" fontWeight="600" textAnchor="middle">cos θ</text>
            <text x="255" y="114" fill="var(--accent)" fontSize="12" fontWeight="600" textAnchor="end">sin θ</text>
            <text x="290" y="109" fill="var(--success)" fontSize="12" fontWeight="600">tan θ</text>
            <text x="260" y="72" fill="var(--text)" fontSize="12" textAnchor="end">P</text>
            <text x="415" y="144" fill="var(--text)" fontSize="13">x</text>
            <text x="185" y="14" fill="var(--text)" fontSize="13" textAnchor="middle">y</text>
          </svg>
        )}

        {diagramId === 'exp-ln-symmetry' && (
          <svg
            viewBox="0 0 460 250"
            className="lesson-diagram-svg"
            role="img"
            aria-label={isEn ? 'Symmetry of e^x and ln(x) across y = x' : 'e^x ve ln(x) fonksiyonlarının y = x doğrusuna göre simetrisi'}
          >
            {/* Axes */}
            <line x1="60" y1="165" x2="395" y2="165" stroke="var(--border-strong)" strokeWidth="1.6" />
            <line x1="165" y1="230" x2="165" y2="18" stroke="var(--border-strong)" strokeWidth="1.6" />
            <text x="405" y="170" fill="var(--text)" fontSize="13">x</text>
            <text x="165" y="13" fill="var(--text)" fontSize="13" textAnchor="middle">y</text>
            {/* y = x mirror line (scale: 1 unit = 32px, origin (165, 165)) */}
            <line x1="95" y1="235" x2="310" y2="20" stroke="var(--border-strong)" strokeWidth="1.5" strokeDasharray="5 5" />
            <text x="316" y="30" fill="var(--text-secondary)" fontSize="12">y = x</text>
            {/* y = e^x: (-2, 0.14)->(101,161), (-1,0.37)->(133,153), (0,1)->(165,133), (1,2.72)->(197,78), (1.5,4.48)->(213,22) */}
            <path d="M 80 163 C 122 162, 148 152, 165 133 C 182 114, 194 86, 212 22" fill="none" stroke="var(--primary)" strokeWidth="2.8" strokeLinecap="round" />
            {/* y = ln x: (0.14,-2)->(169,229), (0.37,-1)->(177,197), (1,0)->(197,165), (2.72,1)->(252,133), (4.48,1.5)->(308,117), (6,1.79)->(357,108) */}
            <path d="M 169 229 C 171 200, 181 178, 197 165 C 218 148, 250 132, 355 107" fill="none" stroke="var(--accent)" strokeWidth="2.8" strokeLinecap="round" />
            <circle cx="165" cy="133" r="4.2" fill="var(--primary)" />
            <circle cx="197" cy="165" r="4.2" fill="var(--accent)" />
            <text x="155" y="128" fill="var(--primary)" fontSize="12" textAnchor="end">(0, 1)</text>
            <text x="200" y="183" fill="var(--accent)" fontSize="12">(1, 0)</text>
            <text x="220" y="42" fill="var(--primary)" fontSize="13" fontWeight="600">y = eˣ</text>
            <text x="334" y="100" fill="var(--accent)" fontSize="13" fontWeight="600">y = ln x</text>
          </svg>
        )}

        {diagramId === 'epsilon-delta-box' && (
          <svg
            viewBox="0 0 540 250"
            className="lesson-diagram-svg"
            role="img"
            aria-label={isEn ? 'Epsilon-delta limit definition rectangle' : 'Epsilon-delta limit tanımı komşuluk kutusu'}
          >
            {/* Horizontal epsilon band around L=110 (80..140) */}
            <rect x="80" y="80" width="405" height="60" fill="var(--primary)" fillOpacity="0.1" />
            {/* Vertical delta band around a=265 (215..315) */}
            <rect x="215" y="25" width="100" height="175" fill="var(--accent)" fillOpacity="0.1" />
            {/* Axes */}
            <line x1="65" y1="200" x2="495" y2="200" stroke="var(--border-strong)" strokeWidth="1.8" />
            <line x1="80" y1="225" x2="80" y2="20" stroke="var(--border-strong)" strokeWidth="1.8" />
            {/* Dashed band lines */}
            <line x1="80" y1="80" x2="315" y2="80" stroke="var(--primary)" strokeWidth="1.3" strokeDasharray="4 4" />
            <line x1="80" y1="140" x2="215" y2="140" stroke="var(--primary)" strokeWidth="1.3" strokeDasharray="4 4" />
            <line x1="215" y1="140" x2="215" y2="200" stroke="var(--accent)" strokeWidth="1.3" strokeDasharray="4 4" />
            <line x1="315" y1="80" x2="315" y2="200" stroke="var(--accent)" strokeWidth="1.3" strokeDasharray="4 4" />
            <line x1="80" y1="110" x2="265" y2="110" stroke="var(--border-strong)" strokeWidth="1.1" strokeDasharray="3 3" />
            <line x1="265" y1="110" x2="265" y2="200" stroke="var(--border-strong)" strokeWidth="1.1" strokeDasharray="3 3" />
            {/* Curve passing through (215, 140), (265, 110), (315, 80) */}
            <path d="M 120 185 C 180 175, 225 135, 265 110 C 315 78, 360 55, 445 36" fill="none" stroke="var(--text)" strokeWidth="2.8" strokeLinecap="round" />
            {/* Open circle at (a, L) */}
            <circle cx="265" cy="110" r="5.5" fill="var(--surface-raised)" stroke="var(--primary)" strokeWidth="2.4" />
            {/* Labels */}
            <text x="72" y="84" fill="var(--primary)" fontSize="12" textAnchor="end">L + ε</text>
            <text x="72" y="114" fill="var(--text)" fontSize="13" fontWeight="600" textAnchor="end">L</text>
            <text x="72" y="144" fill="var(--primary)" fontSize="12" textAnchor="end">L − ε</text>
            <text x="215" y="220" fill="var(--accent)" fontSize="12" textAnchor="middle">a − δ</text>
            <text x="265" y="220" fill="var(--text)" fontSize="13" fontWeight="600" textAnchor="middle">a</text>
            <text x="315" y="220" fill="var(--accent)" fontSize="12" textAnchor="middle">a + δ</text>
            <text x="455" y="42" fill="var(--text)" fontSize="13" fontStyle="italic">f(x)</text>
          </svg>
        )}

        {diagramId === 'one-sided-jump' && (
          <svg
            viewBox="0 0 520 225"
            className="lesson-diagram-svg"
            role="img"
            aria-label={isEn ? 'Left-hand and right-hand limits differing at x = a' : 'x = a noktasında sağ ve sol limitlerin farklı olması'}
          >
            <line x1="50" y1="185" x2="480" y2="185" stroke="var(--border-strong)" strokeWidth="1.6" />
            <line x1="80" y1="208" x2="80" y2="18" stroke="var(--border-strong)" strokeWidth="1.6" />
            {/* Vertical reference at x = a (260) */}
            <line x1="260" y1="30" x2="260" y2="185" stroke="var(--border-strong)" strokeWidth="1.4" strokeDasharray="4 4" />
            {/* Horizontal references for L- (135) and L+ (70) */}
            <line x1="80" y1="135" x2="260" y2="135" stroke="var(--accent)" strokeWidth="1.2" strokeDasharray="3 3" />
            <line x1="80" y1="70" x2="260" y2="70" stroke="var(--primary)" strokeWidth="1.2" strokeDasharray="3 3" />
            {/* Left branch */}
            <path d="M 105 168 Q 185 158 260 135" fill="none" stroke="var(--accent)" strokeWidth="2.8" />
            {/* Right branch */}
            <path d="M 260 70 Q 345 48 440 42" fill="none" stroke="var(--primary)" strokeWidth="2.8" />
            <circle cx="260" cy="135" r="5" fill="var(--accent)" />
            <circle cx="260" cy="70" r="5" fill="var(--surface-raised)" stroke="var(--primary)" strokeWidth="2.4" />
            {/* Jump label */}
            <line x1="280" y1="75" x2="280" y2="130" stroke="var(--text-secondary)" strokeWidth="1.4" />
            <text x="292" y="106" fill="var(--text-secondary)" fontSize="12">
              {isEn ? 'L⁻ ≠ L⁺ (no limit)' : 'L⁻ ≠ L⁺ (limit yok)'}
            </text>
            <text x="72" y="139" fill="var(--accent)" fontSize="13" fontWeight="600" textAnchor="end">L⁻</text>
            <text x="72" y="74" fill="var(--primary)" fontSize="13" fontWeight="600" textAnchor="end">L⁺</text>
            <text x="260" y="205" fill="var(--text)" fontSize="13" fontWeight="600" textAnchor="middle">a</text>
            <text x="195" y="175" fill="var(--accent)" fontSize="12" textAnchor="middle">x → a⁻</text>
            <text x="330" y="175" fill="var(--primary)" fontSize="12" textAnchor="middle">x → a⁺</text>
          </svg>
        )}

        {diagramId === 'sinx-over-x-sector' && (
          <svg
            viewBox="0 0 460 240"
            className="lesson-diagram-svg"
            role="img"
            aria-label={isEn ? 'Geometric squeeze proof for sin(x)/x on the unit circle' : 'sin(x)/x limiti için birim çember alan karşılaştırması'}
          >
            {/* Origin O(90, 200), radius r = 180 => B(270, 200) */}
            {/* Outer triangle OBT: angle 34 deg => tan(34)=0.6745 => T(270, 78.6) */}
            <polygon points="90,200 270,200 270,78.6" fill="var(--primary)" fillOpacity="0.07" stroke="var(--border-strong)" strokeWidth="1.6" />
            {/* Circular sector OBA: A = (90 + 180*cos34, 200 - 180*sin34) = (239.2, 99.3) */}
            <path d="M 90 200 L 270 200 A 180 180 0 0 0 239.2 99.3 Z" fill="var(--primary)" fillOpacity="0.14" stroke="var(--primary)" strokeWidth="2.2" />
            {/* Inner triangle OBA */}
            <polygon points="90,200 270,200 239.2,99.3" fill="var(--accent)" fillOpacity="0.16" stroke="var(--accent)" strokeWidth="2" />
            {/* Altitude sin x from A */}
            <line x1="239.2" y1="99.3" x2="239.2" y2="200" stroke="var(--accent)" strokeWidth="2.2" strokeDasharray="4 3" />
            {/* Tangent vertical line */}
            <line x1="270" y1="200" x2="270" y2="78.6" stroke="var(--success)" strokeWidth="2.8" />
            {/* Angle arc */}
            <path d="M 136 200 A 46 46 0 0 0 128.1 174.3" fill="none" stroke="var(--text)" strokeWidth="1.8" />
            <circle cx="90" cy="200" r="3.5" fill="var(--text)" />
            <circle cx="239.2" cy="99.3" r="4" fill="var(--accent)" />
            <circle cx="270" cy="200" r="3.5" fill="var(--text)" />
            <circle cx="270" cy="78.6" r="4" fill="var(--success)" />
            <text x="76" y="210" fill="var(--text)" fontSize="13" fontWeight="600">O</text>
            <text x="275" y="215" fill="var(--text)" fontSize="13" fontWeight="600">B(1,0)</text>
            <text x="228" y="92" fill="var(--text)" fontSize="13" fontWeight="600" textAnchor="end">A</text>
            <text x="280" y="76" fill="var(--text)" fontSize="13" fontWeight="600">T</text>
            <text x="148" y="191" fill="var(--text)" fontSize="13">x</text>
            <text x="232" y="155" fill="var(--accent)" fontSize="12" fontWeight="600" textAnchor="end">sin x</text>
            <text x="280" y="145" fill="var(--success)" fontSize="12" fontWeight="600">tan x</text>
            <text x="368" y="138" fill="var(--text-secondary)" fontSize="12" textAnchor="middle">
              {isEn ? 'sin x ≤ x ≤ tan x' : 'sin x ≤ x ≤ tan x'}
            </text>
          </svg>
        )}

        {diagramId === 'discontinuity-types' && (
          <svg
            viewBox="0 0 660 185"
            className="lesson-diagram-svg"
            role="img"
            aria-label={isEn ? 'Removable, jump, and infinite discontinuity types' : 'Kaldırılabilir, sıçrama ve sonsuz süreksizlik türleri'}
          >
            {/* Panel 1: Removable */}
            <g transform="translate(10, 8)">
              <rect x="0" y="0" width="200" height="140" rx="8" fill="var(--surface)" stroke="var(--border)" />
              <line x1="20" y1="115" x2="180" y2="115" stroke="var(--border-strong)" strokeWidth="1.4" />
              <line x1="100" y1="130" x2="100" y2="15" stroke="var(--border-strong)" strokeWidth="1.4" />
              <line x1="32" y1="100" x2="168" y2="38" stroke="var(--primary)" strokeWidth="2.6" />
              <circle cx="100" cy="69" r="5" fill="var(--surface)" stroke="var(--accent)" strokeWidth="2.2" />
              <circle cx="100" cy="96" r="4" fill="var(--accent)" />
              <text x="100" y="164" fill="var(--text)" fontSize="13" fontWeight="600" textAnchor="middle">
                {isEn ? 'Removable' : 'Kaldırılabilir'}
              </text>
            </g>
            {/* Panel 2: Jump */}
            <g transform="translate(230, 8)">
              <rect x="0" y="0" width="200" height="140" rx="8" fill="var(--surface)" stroke="var(--border)" />
              <line x1="20" y1="115" x2="180" y2="115" stroke="var(--border-strong)" strokeWidth="1.4" />
              <line x1="100" y1="130" x2="100" y2="15" stroke="var(--border-strong)" strokeWidth="1.4" />
              <path d="M 30 98 L 100 84" stroke="var(--primary)" strokeWidth="2.6" />
              <path d="M 100 45 L 170 30" stroke="var(--primary)" strokeWidth="2.6" />
              <circle cx="100" cy="84" r="4" fill="var(--primary)" />
              <circle cx="100" cy="45" r="5" fill="var(--surface)" stroke="var(--accent)" strokeWidth="2.2" />
              <text x="100" y="164" fill="var(--text)" fontSize="13" fontWeight="600" textAnchor="middle">
                {isEn ? 'Jump' : 'Sıçrama'}
              </text>
            </g>
            {/* Panel 3: Infinite */}
            <g transform="translate(450, 8)">
              <rect x="0" y="0" width="200" height="140" rx="8" fill="var(--surface)" stroke="var(--border)" />
              <line x1="20" y1="82" x2="180" y2="82" stroke="var(--border-strong)" strokeWidth="1.4" />
              <line x1="100" y1="130" x2="100" y2="15" stroke="var(--accent)" strokeWidth="1.5" strokeDasharray="4 4" />
              <path d="M 30 96 Q 82 99 91 130" fill="none" stroke="var(--primary)" strokeWidth="2.6" />
              <path d="M 109 18 Q 118 65 170 69" fill="none" stroke="var(--primary)" strokeWidth="2.6" />
              <text x="100" y="164" fill="var(--text)" fontSize="13" fontWeight="600" textAnchor="middle">
                {isEn ? 'Infinite (Asymptote)' : 'Sonsuz (Asimptot)'}
              </text>
            </g>
          </svg>
        )}

        {diagramId === 'bolzano-ivt' && (
          <svg
            viewBox="0 0 500 220"
            className="lesson-diagram-svg"
            role="img"
            aria-label={isEn ? 'Bolzano theorem root between a and b' : 'Bolzano teoremi gereği (a, b) aralığında en az bir kök c'}
          >
            <line x1="50" y1="115" x2="455" y2="115" stroke="var(--border-strong)" strokeWidth="1.8" />
            <line x1="80" y1="200" x2="80" y2="18" stroke="var(--border-strong)" strokeWidth="1.8" />
            {/* Dashed projections for a and b */}
            <line x1="145" y1="115" x2="145" y2="170" stroke="var(--border-strong)" strokeWidth="1.3" strokeDasharray="4 4" />
            <line x1="80" y1="170" x2="145" y2="170" stroke="var(--border-strong)" strokeWidth="1.3" strokeDasharray="4 4" />
            <line x1="380" y1="115" x2="380" y2="48" stroke="var(--border-strong)" strokeWidth="1.3" strokeDasharray="4 4" />
            <line x1="80" y1="48" x2="380" y2="48" stroke="var(--border-strong)" strokeWidth="1.3" strokeDasharray="4 4" />
            {/* Curve from (145, 170) to (380, 48) crossing x-axis at (260, 115) */}
            <path d="M 145 170 C 205 162, 232 136, 260 115 C 296 88, 330 56, 380 48" fill="none" stroke="var(--primary)" strokeWidth="2.8" strokeLinecap="round" />
            <circle cx="145" cy="170" r="4.5" fill="var(--primary)" />
            <circle cx="380" cy="48" r="4.5" fill="var(--primary)" />
            <circle cx="260" cy="115" r="5" fill="var(--accent)" />
            <text x="145" y="103" fill="var(--text)" fontSize="13" textAnchor="middle">a</text>
            <text x="260" y="136" fill="var(--accent)" fontSize="13" fontWeight="700" textAnchor="middle">c</text>
            <text x="380" y="136" fill="var(--text)" fontSize="13" textAnchor="middle">b</text>
            <text x="72" y="174" fill="var(--text-secondary)" fontSize="12" textAnchor="end">f(a) &lt; 0</text>
            <text x="72" y="52" fill="var(--text-secondary)" fontSize="12" textAnchor="end">f(b) &gt; 0</text>
            <text x="260" y="96" fill="var(--accent)" fontSize="12" textAnchor="middle">f(c) = 0</text>
          </svg>
        )}

        {diagramId === 'secant-to-tangent-and-corner' && (
          <svg
            viewBox="0 0 640 215"
            className="lesson-diagram-svg"
            role="img"
            aria-label={isEn ? 'Secant lines approaching tangent and non-differentiable corner' : 'Kirişin teğete yaklaşması ve köşe noktasında türevsizlik'}
          >
            {/* Left panel: Secant -> Tangent */}
            <g transform="translate(15, 10)">
              <rect x="0" y="0" width="295" height="166" rx="8" fill="var(--surface)" stroke="var(--border)" />
              <line x1="20" y1="142" x2="275" y2="142" stroke="var(--border-strong)" strokeWidth="1.4" />
              <line x1="40" y1="154" x2="40" y2="14" stroke="var(--border-strong)" strokeWidth="1.4" />
              {/* Curve y = 142 - 0.0022*(x-40)^2 */}
              <path d="M 45 141 Q 150 132 255 32" fill="none" stroke="var(--text)" strokeWidth="2.5" />
              {/* Secant through P(130, 118) and Q(225, 62) */}
              <line x1="88" y1="142" x2="255" y2="44" stroke="var(--border-strong)" strokeWidth="1.8" strokeDasharray="5 4" />
              {/* Tangent at P(130, 118) */}
              <line x1="65" y1="143" x2="255" y2="70" stroke="var(--primary)" strokeWidth="2.4" />
              <circle cx="130" cy="118" r="4.5" fill="var(--accent)" />
              <circle cx="225" cy="62" r="4" fill="var(--border-strong)" />
              <text x="128" y="106" fill="var(--accent)" fontSize="12" fontWeight="600" textAnchor="end">P</text>
              <text x="218" y="54" fill="var(--text-secondary)" fontSize="12" textAnchor="end">Q(x₀+h)</text>
              <text x="200" y="104" fill="var(--primary)" fontSize="12" fontWeight="600">
                {isEn ? 'tangent (h→0)' : 'teğet (h→0)'}
              </text>
              <text x="148" y="190" fill="var(--text)" fontSize="13" fontWeight="600" textAnchor="middle">
                {isEn ? 'Secant → Tangent' : 'Kirişten Teğete'}
              </text>
            </g>
            {/* Right panel: Sharp corner |x| */}
            <g transform="translate(330, 10)">
              <rect x="0" y="0" width="295" height="166" rx="8" fill="var(--surface)" stroke="var(--border)" />
              <line x1="25" y1="130" x2="270" y2="130" stroke="var(--border-strong)" strokeWidth="1.4" />
              <line x1="148" y1="152" x2="148" y2="16" stroke="var(--border-strong)" strokeWidth="1.4" />
              <polyline points="55,37 148,130 241,37" fill="none" stroke="var(--primary)" strokeWidth="2.8" strokeLinejoin="miter" />
              <circle cx="148" cy="130" r="5" fill="var(--accent)" />
              <text x="92" y="70" fill="var(--text-secondary)" fontSize="12" textAnchor="end">
                {isEn ? "f′(0⁻) = −1" : "f′(0⁻) = −1"}
              </text>
              <text x="206" y="70" fill="var(--text-secondary)" fontSize="12">
                {isEn ? "f′(0⁺) = +1" : "f′(0⁺) = +1"}
              </text>
              <text x="148" y="148" fill="var(--accent)" fontSize="12" fontWeight="600" textAnchor="middle">
                {isEn ? 'sharp corner' : 'köşe noktası'}
              </text>
              <text x="148" y="190" fill="var(--text)" fontSize="13" fontWeight="600" textAnchor="middle">
                {isEn ? 'Continuous, not differentiable' : 'Sürekli ama türevsiz'}
              </text>
            </g>
          </svg>
        )}
      </div>
      {caption && (
        <figcaption className="lesson-diagram-caption">
          <RichMath text={caption} />
        </figcaption>
      )}
    </figure>
  );
}
