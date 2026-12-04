import { Ban, Pipette } from "lucide-react";
import type { Bank } from "../../lib/layout";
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

/** Chave da cor no perfil: a cor é do banco inteiro (os 8 pads), como no StarryKey. */
export const bankColorKey = (bank: Bank) => `BANK_${bank}`;

type SummaryProps = { bank: Bank; color?: PadColor; open: boolean; onToggle: () => void };

/** "Cor do banco ● ● Mudar" no cabeçalho do card de pads. */
export function BankColorSummary({ bank, color, open, onToggle }: SummaryProps) {
  const dot = (hex: string) => <span className="bank-color__dot" style={{ background: hex }} />;
  return (
    <div className="bank-color">
      <span className="hint">Cor do banco {bank}</span>
      {color?.normal ? <>{dot(color.normal)}{dot(color.press ?? color.normal)}</> : <span className="hint">· sem cor</span>}
      <button type="button" className="btn-link bank-color__toggle" aria-expanded={open} onClick={onToggle}>
        {open ? "Fechar" : color?.normal ? "Mudar" : "Definir"}
      </button>
    </div>
  );
}

type PickerProps = { color?: PadColor; onChange: (color: PadColor) => void };

/** Paleta de cor normal e ao tocar do banco. */
export function BankColorPicker({ color = {}, onChange }: PickerProps) {
  const set = (key: keyof PadColor, hex: string | undefined) => {
    if (key === "normal" && !hex) return onChange({}); // sem cor normal = banco sem cor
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

  return (
    <div className="colors">
      {row("normal", "Normal")}
      {row("press", "Ao tocar")}
      <span className="hint">Use as mesmas cores que o banco tem no software da Donner: vale para os 8 pads.</span>
    </div>
  );
}
