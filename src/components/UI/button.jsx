import React from "react";

export default function Button({ children, variant = "primary", size = "md", ...rest }) {
  const base = "btn";
  const cls = `${base} ${variant} ${size}`;
  return (
    <button className={`btn ${variant}`} {...rest}>
      {children}
    </button>
  );
}
