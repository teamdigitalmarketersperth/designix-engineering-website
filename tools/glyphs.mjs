/**
 * Line-art illustrations for the eight services. 240 × 160 drawing space.
 * Classes follow AS 1100 line weights: gv visible, gh hidden, gc centre, gt thin/dimension, ga markup accent, gx annotation.
 * Each is a generic illustrative drawing, not a client project.
 */
const arrow = (x1, y1, x2, y2, cls = 'gt') => `<path class="${cls}" d="M${x1} ${y1}L${x2} ${y2}" marker-start="url(#gA)" marker-end="url(#gA)"/>`;

const g = {
  mechanical: `
    <path class="gc" d="M8 78H232"/>
    <rect class="gv gf" x="26" y="36" width="20" height="84" rx="2"/>
    <path class="gt" d="M26 50H46M26 106H46"/>
    <rect class="gv" x="46" y="70" width="164" height="16"/>
    <rect class="gv gf" x="86" y="56" width="26" height="44" rx="3"/>
    <rect class="gv gf" x="160" y="56" width="26" height="44" rx="3"/>
    <path class="gv" d="M80 100H118V108H80ZM154 100H192V108H154Z"/>
    <path class="gh" d="M86 70H112M86 86H112M160 70H186M160 86H186"/>
    <path class="gc" d="M99 48V116M173 48V116"/>
    <path class="gt" d="M99 116V134M173 116V134"/>
    ${arrow(99, 130, 173, 130, 'ga')}
    <text class="gx" x="136" y="125" text-anchor="middle">74</text>
    <path class="gt" d="M206 70V52H226"/><text class="gx" x="208" y="48">Ø16 h6</text>`,
  overflow: `
    <rect class="gv gf2" x="58" y="18" width="150" height="104" rx="1"/>
    <rect class="gv gf2" x="46" y="28" width="150" height="104" rx="1"/>
    <rect class="gv gf" x="34" y="38" width="150" height="104" rx="1"/>
    <rect class="gt" x="40" y="44" width="138" height="92"/>
    <path class="gv" d="M112 112H178M112 124H178M140 112V136M160 124V136"/>
    <path class="gt" d="M112 136V112"/>
    <path class="gv" d="M58 94H96V70H74V60H58Z"/>
    <circle class="gv" cx="74" cy="82" r="5"/>
    <path class="gc" d="M64 82H84M74 74V90"/>
    <path class="ga gfa" d="M164 132l7-12 7 12z"/>`,
  steel: `
    <path class="gv gf" d="M54 18H96V24H79V132H96V138H54V132H71V24H54Z"/>
    <path class="gv gf" d="M96 46H226V52H96M96 72H226V78H96"/>
    <path class="gt" d="M96 52H226M96 72H226"/>
    <rect class="gv" x="96" y="40" width="16" height="44"/>
    <circle class="gv" cx="104" cy="52" r="3"/><circle class="gv" cx="104" cy="66" r="3"/>
    <rect class="gv gf" x="40" y="138" width="70" height="8"/>
    <path class="gc" d="M75 10V152"/>
    <path class="gt" d="M120 40L146 18H190"/>
    <path class="ga" d="M146 18H190M162 18L168 10L174 18"/>
    <text class="gx" x="150" y="31">6</text>
    <path class="gt" d="M96 92V110M226 92V110"/>${arrow(96, 106, 226, 106)}
    <text class="gx" x="161" y="101" text-anchor="middle">2400</text>`,
  coordination: `
    <path class="gt" d="M30 24H222M30 52H222M30 80H222M30 108H222M30 136H222"/>
    <path class="gh" d="M78 18V142M126 18V142M174 18V142"/>
    <rect class="gv gf" x="34" y="32" width="58" height="12" rx="2"/>
    <rect class="gv gf" x="82" y="60" width="64" height="12" rx="2"/>
    <rect class="gv gf" x="120" y="88" width="56" height="12" rx="2"/>
    <rect class="gv gf" x="160" y="116" width="34" height="12" rx="2"/>
    <path class="gt" d="M92 38H98V66H82M146 66H150V94H120M176 94H180V122H160"/>
    <path class="ga gfa" d="M206 112l8 10-8 10-8-10z"/>
    <path class="gx-l" d="M200 146l5 5 9-11"/>`,
  layouts: `
    <path class="gv" d="M22 20H218V140H150M120 140H22Z"/>
    <path class="gt" d="M120 140A30 30 0 0 1 150 110"/><path class="gv" d="M150 140V110"/>
    <rect class="gv gf" x="42" y="38" width="58" height="40"/>
    <rect class="gh" x="34" y="30" width="74" height="64"/>
    <rect class="gv gf" x="134" y="40" width="64" height="30"/>
    <rect class="gh" x="126" y="32" width="80" height="54"/>
    <path class="gc" d="M71 30V100M166 32V92"/>
    ${arrow(108, 62, 126, 62, 'ga')}
    <text class="gx" x="117" y="56" text-anchor="middle">900</text>
    <path class="gt" d="M42 104V122M100 104V122"/>${arrow(42, 118, 100, 118)}
    <text class="gx" x="71" y="113" text-anchor="middle">2100</text>`,
  sheetmetal: `
    <path class="gv gf" d="M84 50H156V30H84ZM84 110H156V130H84ZM64 50H84V110H64ZM156 50H176V110H156Z"/>
    <rect class="gv gf" x="84" y="50" width="72" height="60"/>
    <path class="ga" d="M84 50H156M84 110H156M84 50V110M156 50V110" stroke-dasharray="6 4"/>
    <circle class="gv" cx="120" cy="80" r="9"/>
    <path class="gc" d="M106 80H134M120 66V94"/>
    <circle class="gv" cx="98" cy="40" r="3"/><circle class="gv" cx="142" cy="40" r="3"/>
    <circle class="gv" cx="98" cy="120" r="3"/><circle class="gv" cx="142" cy="120" r="3"/>
    <path class="gt" d="M176 50H204M176 110H204"/>${arrow(200, 50, 200, 110)}
    <text class="gx" x="206" y="84">60</text>
    <path class="gt" d="M156 44L196 22H226"/><text class="gx" x="190" y="18">BEND UP 90°</text>`,
  reverse: `
    <path class="gv gf" d="M60 66H96V40H136V66H172V112H60Z"/>
    <path class="gh" d="M104 40V112M128 40V112"/>
    <path class="gc" d="M116 28V124"/>
    <rect class="gv gf2" x="40" y="128" width="168" height="12" rx="1"/>
    <path class="gt" d="M50 128V134M62 128V132M74 128V134M86 128V132M98 128V134M110 128V132M122 128V134M134 128V132M146 128V134M158 128V132M170 128V134M182 128V132M194 128V134"/>
    <path class="gv gf2" d="M52 128V96H60V128M172 128V96H180V128"/>
    ${arrow(60, 120, 172, 120, 'ga')}
    <text class="gx" x="116" y="20" text-anchor="middle">MEASURED</text>
    <text class="gx ga-t" x="116" y="118" text-anchor="middle" dy="-3">112.40</text>`,
  documentation: `
    <path class="gv" d="M30 100L70 60"/><path class="gv" d="M70 60H150"/>
    <path class="gvf" d="M30 100l3-10 7 7z"/>
    <path class="ga gfa" d="M96 60V48L108 60Z"/>
    <text class="gx" x="80" y="56">6</text>
    <circle class="gt" cx="150" cy="60" r="0.1"/>
    <path class="gv" d="M150 60L160 50M150 60L160 70"/>
    <path class="gv" d="M178 42L186 56L200 28H220"/>
    <text class="gx" x="190" y="24">Ra 3.2</text>
    <rect class="gv" x="30" y="110" width="190" height="34"/>
    <path class="gt" d="M30 122H220M30 133H220M54 110V144M170 110V144"/>
    <text class="gx" x="36" y="119">ITEM</text><text class="gx" x="60" y="119">DESCRIPTION</text><text class="gx" x="176" y="119">QTY</text>
    <text class="gx" x="38" y="130">1</text><text class="gx" x="60" y="130">BASE PL 220 × 140 × 12</text><text class="gx" x="180" y="130">1</text>
    <text class="gx" x="38" y="141">2</text><text class="gx" x="60" y="141">GUSSET PL 100 × 10</text><text class="gx" x="180" y="141">2</text>`,
};

export const glyphDefs = `<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs><marker id="gA" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 2L10 5L0 8Z" class="g-ah"/></marker></defs></svg>`;

export function glyph(key, { title = '', cls = '' } = {}) {
  const a11y = title ? `role="img" aria-label="${title}"` : 'aria-hidden="true" focusable="false"';
  return `<svg class="glyph ${cls}" viewBox="0 0 240 160" ${a11y} xmlns="http://www.w3.org/2000/svg">${g[key]}</svg>`;
}
