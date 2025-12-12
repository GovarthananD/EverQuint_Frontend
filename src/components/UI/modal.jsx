import React, { useEffect, useRef } from "react";

export default function Modal({ open, onClose, title, children }) {
  const ref = useRef();

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    setTimeout(() => {
      const el = ref.current?.querySelector("input,textarea,select,button");
      el?.focus();
    }, 0);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div className="modalOverlay" onMouseDown={onClose}>
      <div className="modalPanel" ref={ref} onMouseDown={e => e.stopPropagation()}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
          <h3>{title}</h3>
          <button aria-label="close" onClick={onClose} className="btn">✕</button>
        </div>
        <div style={{marginTop:8}}>{children}</div>
      </div>
    </div>
  );
}
