import { useMemo, useState } from "react";

interface FieldSchema {
  type: "string" | "number" | "boolean";
  title?: string;
  enum?: string[];
  minimum?: number;
  maximum?: number;
}

interface RootSchema {
  title?: string;
  required?: string[];
  properties: Record<string, FieldSchema>;
}

const DEFAULT_SCHEMA: RootSchema = {
  title: "ESP32 Node Configuration",
  required: ["nodeId", "channel", "baudRate"],
  properties: {
    nodeId: { type: "string", title: "Node Identifier" },
    role: { type: "string", title: "Node Role", enum: ["master", "solarflow", "rover", "camera"] },
    channel: { type: "number", title: "ESP-NOW Wi-Fi Channel", minimum: 1, maximum: 13 },
    baudRate: { type: "number", title: "Serial Baud Rate", minimum: 9600, maximum: 921600 },
    telemetryEnabled: { type: "boolean", title: "Enable Live Telemetry" }
  }
};

export default function App() {
  const [schemaText, setSchemaText] = useState(() => JSON.stringify(DEFAULT_SCHEMA, null, 2));
  const [formData, setFormData] = useState<Record<string, unknown>>({
    nodeId: "esp32-solar-01",
    role: "solarflow",
    channel: 1,
    baudRate: 115200,
    telemetryEnabled: true
  });

  const parsed = useMemo(() => {
    try {
      const obj = JSON.parse(schemaText) as RootSchema;
      if (!obj || typeof obj.properties !== "object") {
        return { error: "Schema must include a properties object.", schema: null };
      }
      return { error: null, schema: obj };
    } catch (err) {
      return { error: String(err), schema: null };
    }
  }, [schemaText]);

  const validationErrors = useMemo(() => {
    if (!parsed.schema) return [];
    const errors: string[] = [];
    const required = parsed.schema.required ?? [];
    for (const key of required) {
      const val = formData[key];
      if (val === undefined || val === "" || val === null) {
        errors.push(`Field "${key}" is required.`);
      }
    }
    for (const [key, prop] of Object.entries(parsed.schema.properties)) {
      const val = formData[key];
      if (prop.type === "number" && val !== undefined && val !== "") {
        const num = Number(val);
        if (Number.isNaN(num)) errors.push(`"${key}" must be numeric.`);
        if (prop.minimum !== undefined && num < prop.minimum) {
          errors.push(`"${key}" must be >= ${prop.minimum}.`);
        }
        if (prop.maximum !== undefined && num > prop.maximum) {
          errors.push(`"${key}" must be <= ${prop.maximum}.`);
        }
      }
    }
    return errors;
  }, [parsed.schema, formData]);

  function updateField(key: string, value: unknown) {
    setFormData((prev) => ({ ...prev, [key]: value }));
  }

  return (
    <div className="min-h-screen p-6 max-w-6xl mx-auto space-y-6">
      <header className="border-b border-slate-800 pb-4 flex flex-wrap justify-between items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold">JSON Schema Form Studio</h1>
          <p className="text-sm text-slate-400">
            Dynamic Form Generator &amp; Live Payload Validator
          </p>
        </div>
        <span
          className={`px-3 py-1 rounded-full text-xs font-semibold border ${
            validationErrors.length === 0 && !parsed.error
              ? "bg-emerald-500/15 border-emerald-500 text-emerald-300"
              : "bg-rose-500/15 border-rose-500 text-rose-300"
          }`}
        >
          {parsed.error
            ? "Invalid Schema JSON"
            : validationErrors.length === 0
              ? "Payload Valid"
              : `${validationErrors.length} Validation Issue(s)`}
        </span>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="rounded-xl bg-slate-900 border border-slate-800 p-4 flex flex-col gap-3">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-400">
            JSON Schema Editor
          </h2>
          <textarea
            value={schemaText}
            onChange={(e) => setSchemaText(e.target.value)}
            rows={18}
            className="w-full rounded-lg bg-slate-950 border border-slate-800 p-3 font-mono text-xs text-sky-300"
          />
          {parsed.error && <p className="text-xs text-rose-400">{parsed.error}</p>}
        </section>

        <section className="space-y-4">
          <div className="rounded-xl bg-slate-900 border border-slate-800 p-4 space-y-3">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-400">
              {parsed.schema?.title || "Generated Form"}
            </h2>
            {parsed.schema &&
              Object.entries(parsed.schema.properties).map(([key, prop]) => (
                <label key={key} className="block space-y-1 text-sm">
                  <span className="text-slate-300">{prop.title || key}</span>
                  {prop.type === "boolean" ? (
                    <div className="pt-1">
                      <input
                        type="checkbox"
                        checked={Boolean(formData[key])}
                        onChange={(e) => updateField(key, e.target.checked)}
                        className="h-4 w-4 accent-sky-500"
                      />
                    </div>
                  ) : prop.enum ? (
                    <select
                      value={String(formData[key] ?? prop.enum[0])}
                      onChange={(e) => updateField(key, e.target.value)}
                      className="w-full rounded-lg bg-slate-950 border border-slate-800 px-3 py-2 text-sm"
                    >
                      {prop.enum.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <input
                      type={prop.type === "number" ? "number" : "text"}
                      value={String(formData[key] ?? "")}
                      onChange={(e) =>
                        updateField(
                          key,
                          prop.type === "number" && e.target.value !== ""
                            ? Number(e.target.value)
                            : e.target.value
                        )
                      }
                      className="w-full rounded-lg bg-slate-950 border border-slate-800 px-3 py-2 text-sm"
                    />
                  )}
                </label>
              ))}
          </div>

          {validationErrors.length > 0 && (
            <div className="rounded-xl bg-rose-950/40 border border-rose-800 p-4 text-xs text-rose-300 space-y-1">
              {validationErrors.map((err) => (
                <div key={err}>• {err}</div>
              ))}
            </div>
          )}

          <div className="rounded-xl bg-slate-900 border border-slate-800 p-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
              Live Output JSON
            </h3>
            <pre className="text-xs font-mono text-emerald-300 overflow-x-auto">
              {JSON.stringify(formData, null, 2)}
            </pre>
          </div>
        </section>
      </div>
    </div>
  );
}
