import { useState } from "react";
import { Ban, Pipette } from "lucide-react";
import type { PadColor } from "../../lib/types";

const PALETTE = [
  { hex: "#ff3b30", name: "Vermelho" },
  { hex: "#ff9500", name: "Laranja" },
  { hex: "#ffd60a", name: "Amarelo" },
  { hex: "#34c759", name: "Verde" },
  { hex: "#32d7f0", name: "Ciano" },
  { hex: "#0a84ff", name: "Azul" },
  { hex: "#bf5af2", name: "Roxo" },
  { hex: "#ff4fa3", name: "Rosa" },
  { hex: "#f2f2f7", name: "Branco" },
];

type Props = { color?: PadColor; onChange: (color: PadColor) => void };

/** Cor do pad na tela: o usuário escolhe a mesma que configurou no software do StarryKey. */
export function PadColorField({ color = {}, onChange }: Props) {
  const [open, setOpen] = useState(false);
  const set = (key: keyof PadColor, hex: string | undefined) => {
    if (key === "normal" && !hex) return onChange({}); // sem cor normal = pad sem cor
    onChange({ ...color, normal: color.normal ?? hex, [key]: hex });
  };

  const row = (key: keyof PadColor, label: string) => (
    <div className="colors__row">
      <span className="colors__label">{label}</span>
      <div className="colors__swatches" role="group" aria-label={`Cor ${label.toLowerCase()}`}>
        <button
          type="button"
          className={`swatch swatch--none${color[key] ? "" : " is-on"}`}
          aria-label="Sem cor"
          aria-pressed={!color[key]}
          onClick={() => set(key, undefined)}
        >
          <Ban size={12} aria-hidden="true" />
        </button>
        {PALETTE.map((c) => (
          <button
            key={c.hex}
            type="button"
            className={`swatch${color[key] === c.hex ? " is-on" : ""}`}
            style={{ background: c.hex }}
            aria-label={c.name}
            aria-pressed={color[key] === c.hex}
            onClick={() => set(key, c.hex)}
          />
        ))}
        <label className="swatch swatch--custom" title="Outra cor">
          <Pipette size={12} aria-hidden="true" />
          <input type="color" aria-label="Outra cor" value={color[key] ?? "#4da3ff"} onChange={(e) => set(key, e.target.value)} />
        </label>
      </div>
    </div>
  );

  const dot = (hex?: string) => <span className={`colors__dot${hex ? "" : " is-empty"}`} style={hex ? { background: hex } : undefined} />;

  return (
    <div className="colors">
      <div className="colors__summary">
        <span className="field">Cor no teclado</span>
        {color.normal ? <>{dot(color.normal)}{dot(color.press ?? color.normal)}</> : <span className="hint">sem cor</span>}
        <button type="button" className="btn-link colors__toggle" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
          {open ? "Fechar" : color.normal ? "Mudar" : "Definir"}
        </button>
      </div>
      {open && (
        <>
          {row("normal", "Normal")}
          {row("press", "Ao tocar")}
          <span className="hint">Use a mesma cor do software da Donner: serve para reconhecer o pad aqui na tela.</span>
        </>
      )}
    </div>
  );
}
