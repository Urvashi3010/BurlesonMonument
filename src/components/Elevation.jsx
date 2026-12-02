/** Line-drawn architectural elevation of a memorial form, tinted by the chosen granite. */
export function Elevation({ kind, tone = '#b9bdc2', shade = '#8f949a', title }) {
  const common = { fill: tone, stroke: '#6d7075', strokeWidth: 1.1, style: { transition: 'fill .5s ease' } };
  const base = (x, w) => <rect x={x} y="124" width={w} height="24" {...common} fill={shade} fillOpacity=".55" />;
  const lines = (x, w, y) => [0, 1, 2].map((i) => <line key={i} x1={x + w * (0.2 + i * 0.03)} x2={x + w * (0.8 - i * 0.03)} y1={y + i * 7} y2={y + i * 7} stroke="#6d7075" strokeOpacity=".5" />);
  return (
    <svg className="elevation" viewBox="0 0 400 170" role="img" aria-label={title || 'Architectural elevation'}>
      <line x1="30" x2="370" y1="148" y2="148" stroke="#9a9a96" strokeOpacity=".7" />
      {kind === 'single' && <><path d="M150 124V52a30 30 0 0 1 100 0v72z" {...common} />{base(138, 124)}{lines(150, 100, 70)}</>}
      {kind === 'companion' && <><path d="M96 124V62q0-14 14-14h180q14 0 14 14v62z" {...common} />{base(84, 232)}<line x1="200" x2="200" y1="52" y2="122" stroke="#6d7075" strokeOpacity=".5" />{lines(108, 80, 72)}{lines(212, 80, 72)}</>}
      {kind === 'slant' && <><path d="M110 124l20-44h140l20 44z" {...common} />{base(98, 204)}{lines(140, 120, 92)}</>}
      {kind === 'cremation' && <><path d="M165 124V84a35 35 0 0 1 70 0v40z" {...common} />{base(155, 90)}{lines(168, 64, 94)}</>}
      {kind === 'bench' && <><rect x="95" y="84" width="210" height="16" {...common} fill="#7b4a40" />{<rect x="105" y="100" width="30" height="48" {...common} />}{<rect x="265" y="100" width="30" height="48" {...common} />}<rect x="165" y="100" width="70" height="48" {...common} />{lines(172, 56, 112)}</>}
    </svg>
  );
}
