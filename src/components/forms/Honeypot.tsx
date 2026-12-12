/**
 * Hidden anti-spam field. Real visitors never see or focus it; bots that fill
 * every input are quietly ignored by the submit handler.
 */
export function Honeypot({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  return (
    <div className="absolute left-[-9999px] h-px w-px overflow-hidden" aria-hidden="true">
      <label htmlFor="field-company-website">Company website</label>
      <input
        id="field-company-website"
        name="company-website"
        type="text"
        tabIndex={-1}
        autoComplete="off"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </div>
  )
}
