/** Selectable granite swatches (radio-group semantics). */
export function GranitePicker({ granites, value, onChange, compact }) {
  return (
    <div className={`granite-grid ${compact ? 'is-compact' : ''}`} role="radiogroup" aria-label="Granite color">
      {granites.map((g) => {
        const active = g.id === value;
        return (
          <button key={g.id} type="button" role="radio" aria-checked={active} className={`swatch ${active ? 'is-active' : ''}`} onClick={() => onChange(g.id)}>
            <span className="swatch-chip"><img src={g.img} alt="" /></span>
            <span className="swatch-row"><span className="swatch-name">{g.name}</span>{active && <span className="swatch-tag">Active</span>}</span>
            {!compact && <span className="swatch-desc">{g.desc}</span>}
          </button>
        );
      })}
    </div>
  );
}
