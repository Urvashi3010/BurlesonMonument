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
      {kind === 'marker' && <><path d="M104 108h192v20H104z" {...common} />{base(94, 212)}{lines(126, 148, 112)}</>}
      {kind === 'companionMarker' && <><path d="M76 104h248v24H76z" {...common} /><line x1="200" x2="200" y1="105" y2="126" stroke="#6d7075" strokeOpacity=".55" />{base(66, 268)}{lines(90, 90, 109)}{lines(220, 90, 109)}</>}
      {kind === 'premium' && <><path d="M150 124V52a30 30 0 0 1 100 0v72z" {...common} />{base(138, 124)}{lines(150, 100, 70)}<path d="M162 55q38-30 76 0" fill="none" stroke="#6d7075" strokeOpacity=".45" /></>}
      {kind === 'photo' && <><path d="M150 124V52a30 30 0 0 1 100 0v72z" {...common} />{base(138, 124)}<rect x="174" y="64" width="52" height="42" rx="2" fill="#f3f0ea" stroke="#6d7075" strokeOpacity=".6" /><circle cx="200" cy="79" r="8" fill={shade} fillOpacity=".65" /><path d="M183 101q17-24 34 0" fill={shade} fillOpacity=".65" /></>}
      {kind === 'bronzeMarker' && <><rect x="100" y="88" width="200" height="38" rx="2" fill="#9b704d" stroke="#6d7075" strokeWidth="1.1" /><rect x="108" y="95" width="184" height="24" fill="none" stroke="#e4c49b" strokeOpacity=".75" />{lines(126, 148, 101)}{base(94, 212)}</>}
      {kind === 'plaque' && <><rect x="94" y="58" width="212" height="68" rx="2" {...common} /><rect x="103" y="67" width="194" height="50" fill="none" stroke="#6d7075" strokeOpacity=".55" />{lines(126, 148, 81)}{base(84, 232)}</>}
      {kind === 'etching' && <><path d="M128 124V58q0-12 12-12h120q12 0 12 12v66z" {...common} />{base(116, 168)}<path d="M170 100q30-50 60 0m-50 0q25-32 40 0" fill="none" stroke="#6d7075" strokeOpacity=".55" strokeWidth="1.2" />{lines(159, 82, 105)}</>}
      {kind === 'child' && <><path d="M166 124V80a34 34 0 0 1 68 0v44z" {...common} />{base(154, 92)}{lines(172, 56, 98)}</>}
      {kind === 'pet' && <><path d="M160 124V76a40 40 0 0 1 80 0v48z" {...common} />{base(148, 108)}<circle cx="200" cy="82" r="5" fill={shade} /><circle cx="190" cy="74" r="3" fill={shade} /><circle cx="198" cy="70" r="3" fill={shade} /><circle cx="206" cy="70" r="3" fill={shade} /><circle cx="214" cy="74" r="3" fill={shade} />{lines(178, 44, 99)}</>}
      {kind === 'vase' && <><path d="M177 52h46l-6 28q-2 8 8 20l5 23h-60l5-23q10-12 8-20z" {...common} /><path d="M174 51h52v9h-52z" fill={shade} fillOpacity=".7" stroke="#6d7075" /><line x1="200" x2="200" y1="124" y2="148" stroke="#6d7075" strokeOpacity=".45" /></>}
      {kind === 'inscription' && <><path d="M144 124V52a30 30 0 0 1 112 0v72z" {...common} />{base(132, 136)}{lines(160, 80, 67)}{lines(172, 56, 93)}</>}
    </svg>
  );
}
