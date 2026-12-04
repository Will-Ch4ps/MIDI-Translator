import { KIND_TAG, kindOf } from "../../lib/actions";
import { primary } from "../../lib/layout";
import type { CSSProperties } from "react";
import type { Mapping, PadColor } from "../../lib/types";

type Props = {
  id: string;
  name: string;
  mappings: Mapping[];
  selected: boolean;
  hit: boolean;
  compact?: boolean;
  /** Botão liga/desliga: true/false quando o estado é conhecido. */
  switchOn?: boolean;
  /** Cor configurada pelo usuário para espelhar o LED do aparelho. */
  color?: PadColor;
  onSelect: (id: string) => void;
};

/** Um pad ou botão: número/nome em cima, o que ele faz embaixo. */
export function ControlTile({ id, name, mappings, selected, hit, compact, switchOn, color, onSelect }: Props) {
  const main = primary(mappings);
  const kind = kindOf(main);
  const extra = mappings.length - 1;
  const cls = ["tile", compact && "tile--compact", !main && "tile--free", selected && "is-selected", hit && "is-hit", switchOn && "is-switched", color?.normal && "has-color"]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      type="button"
      className={cls}
      style={color?.normal ? ({ "--pad": color.normal, "--pad-press": color.press ?? color.normal } as CSSProperties) : undefined}
      aria-pressed={selected}
      aria-label={`${name}: ${main ? main.label || "sem nome" : "livre"}`}
      onClick={() => onSelect(id)}
    >
      <span className="tile__top">
        <span className="tile__name">
          {switchOn !== undefined && <span className={`tile__led${switchOn ? " is-on" : ""}`} title={switchOn ? "Ligado" : "Desligado"} />}
          {name}
        </span>
        {kind && !compact && <span className="tag">{KIND_TAG[kind]}</span>}
      </span>
      {main ? (
        <span className="tile__label" title={main.label}>{main.label || "Sem nome"}</span>
      ) : (
        <span className="tile__free">{compact ? "Livre" : "+ Vincular"}</span>
      )}
      {extra > 0 && <span className="tile__more">+{extra} gatilho{extra > 1 ? "s" : ""}</span>}
    </button>
  );
}
