type Base = { label: string; value: string; onChange: (value: string) => void };

export function TextField({ label, value, onChange, rows = 0, type = "text" }: Base & { rows?: number; type?: string }) {
  return (
    <label className="f">
      {label}
      {rows ? <textarea rows={rows} value={value} onChange={(e) => onChange(e.target.value)} />
        : <input type={type} min={type === "number" ? 0 : undefined} value={value} onChange={(e) => onChange(e.target.value)} />}
    </label>
  );
}

export function SelectField({ label, value, options, onChange }: Base & { options: string[] }) {
  return (
    <label className="f">
      {label}
      <select value={value} onChange={(e) => onChange(e.target.value)}>
        {options.map((o) => <option key={o}>{o}</option>)}
      </select>
    </label>
  );
}

export function UploadButton({ label, accept = "image/*", multiple, onFiles }: { label: string; accept?: string; multiple?: boolean; onFiles: (files: File[]) => void }) {
  return (
    <label className="upload">
      {label}
      <input type="file" accept={accept} multiple={multiple} onChange={(e) => { onFiles(Array.from(e.target.files ?? [])); e.target.value = ""; }} />
    </label>
  );
}
