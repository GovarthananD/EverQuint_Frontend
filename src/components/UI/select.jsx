import React from "react";

export default function Select({ label, value, onChange, options = [], ...rest }) {
  return (
    <label className="field">
      {label && <div className="label">{label}</div>}
      <select className="input" value={value} onChange={onChange} {...rest}>
        <option value="">--</option>
        {options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
      </select>
    </label>
  );
}
