import React from "react";

export default function TextInput({ label, id, value, onChange, placeholder, required, ...rest }) {
  return (
    <label className="field">
      {label && <div className="label">{label}{required ? " *" : ""}</div>}
      <input id={id} className="input" value={value} onChange={onChange} placeholder={placeholder} required={required} {...rest} />
    </label>
  );
}
