// Reusable labeled form field: text/select/textarea + error display.
export default function FormField({ label, type = "text", error, options, ...inputProps }) {
  return (
    <div className="form-field">
      {label && <label htmlFor={inputProps.id || inputProps.name}>{label}</label>}
      {type === "select" ? (
        <select id={inputProps.id || inputProps.name} {...inputProps}>
          {options?.map((opt) => (
            <option key={opt.value ?? opt} value={opt.value ?? opt}>
              {opt.label ?? opt}
            </option>
          ))}
        </select>
      ) : type === "textarea" ? (
        <textarea id={inputProps.id || inputProps.name} rows={4} {...inputProps} />
      ) : (
        <input id={inputProps.id || inputProps.name} type={type} {...inputProps} />
      )}
      {error && <div className="field-error">{error}</div>}
    </div>
  );
}
