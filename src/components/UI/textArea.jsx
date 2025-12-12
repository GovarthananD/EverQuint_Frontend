import React from "react";

export default function TextArea({ label, id, value, onChange, placeholder, rows = 4, ...rest }) {
  return (
    <label className="field">
      {label && <div className="label">{label}</div>}
      <textarea id={id} className="textarea" value={value} onChange={onChange} placeholder={placeholder} rows={rows} {...rest} />
    </label>
  );
}
