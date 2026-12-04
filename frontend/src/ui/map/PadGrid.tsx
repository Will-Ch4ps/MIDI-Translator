import { useState } from "react";
import type { Bank, MappingIndex } from "../../lib/layout";
import type { Control, PadColor } from "../../lib/types";
import { BankColorPicker, BankColorSummary } from "./BankColorField";
import { ControlTile } from "./ControlTile";

type Props = {
  pads: Control[];
  bank: Bank;
  index: MappingIndex;
  /** Cor do banco atual (vale para os 8 pads). */
  color?: PadColor;
  onColor: (color: PadColor) => void;
  active: Set<string>;
  selected: string;
  onSelect: (id: string) => void;
};

export function PadGrid({ pads, bank, index, color, onColor, active, selected, onSelect }: Props) {
  const [editing, setEditing] = useState(false);

  return (
    <div className="card">
      <div className="card__head">
        <h2 className="card__title">Pads · Banco {bank}</h2>
        <BankColorSummary bank={bank} color={color} open={editing} onToggle={() => setEditing((e) => !e)} />
      </div>
      {editing && <BankColorPicker color={color} onChange={onColor} />}
      <div className="pads">
        {pads.map((pad, i) => (
          <ControlTile
            key={pad.id}
            id={pad.id}
            name={String(i + 1).padStart(2, "0")}
            mappings={index.get(pad.id) ?? []}
            selected={pad.id === selected}
            hit={active.has(pad.id)}
            color={color}
            onSelect={onSelect}
          />
        ))}
      </div>
    </div>
  );
}
