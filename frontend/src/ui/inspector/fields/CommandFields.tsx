import { Wand2 } from "lucide-react";
import { bridge } from "../../../lib/bridge";
import type { Form } from "../../../lib/actions";

type Props = { form: Form; set: (patch: Partial<Form>) => void };

/** `powershell -NoExit -Command "cd D:\pasta; npm start"` → pasta + comando. */
const POWERSHELL_CD = /^powershell(?:\.exe)?\s+(?:-NoExit\s+)?-Command\s+"cd\s+'?([^;'"]+?)'?\s*;\s*([^"]+)"\s*$/i;

/** Comando: pasta onde roda, o comando em si e se mostra o terminal. */
export function CommandFields({ form, set }: Props) {
  const simplified = POWERSHELL_CD.exec(form.command.trim());

  const browse = async () => {
    const folder = await bridge.pickFolder();
    if (folder) set({ cwd: folder });
  };

  return (
    <>
      {simplified && (
        <div className="suggest">
          <span>
            Dá para simplificar: pasta <code>{simplified[1]}</code> e comando <code>{simplified[2].trim()}</code>, sem terminal.
          </span>
          <button type="button" className="btn" onClick={() => set({ cwd: simplified[1], command: simplified[2].trim(), hidden: true })}>
            <Wand2 size={14} aria-hidden="true" />
            Simplificar
          </button>
        </div>
      )}

      <div className="field">
        <label htmlFor="cwd-input">Pasta onde rodar (opcional)</label>
        <span className="field__row">
          <input
            id="cwd-input"
            className="input input--mono"
            value={form.cwd}
            placeholder="Ex.: D:\meu-projeto"
            onChange={(e) => set({ cwd: e.target.value })}
          />
          <button type="button" className="btn btn--tall" onClick={() => void browse()}>Procurar…</button>
        </span>
      </div>

      <label className="field">
        Comando
        <textarea
          className="input input--mono"
          rows={3}
          value={form.command}
          placeholder="Ex.: npm start"
          onChange={(e) => set({ command: e.target.value })}
        />
      </label>

      <label className="check">
        <input type="checkbox" checked={!form.hidden} onChange={(e) => set({ hidden: !e.target.checked })} />
        Mostrar janela do terminal
      </label>
      <span className="hint">
        {form.hidden
          ? /-NoExit/i.test(form.command)
            ? "Com o terminal oculto, tire o -NoExit: senão o PowerShell fica rodando escondido para sempre."
            : "Roda escondido: só aparecem as janelas do próprio programa (ex.: um app Electron)."
          : "Abre um terminal enquanto o comando roda. Para ele continuar aberto no fim, use powershell -NoExit -Command \"…\"."}
      </span>
    </>
  );
}
