import React, { createContext, useContext, useState, useCallback } from "react";

const ToastCtx = createContext();

export function useToast() {
  return useContext(ToastCtx);
}

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const push = useCallback((message, opts = {}) => {
    const id = `${Date.now()}_${Math.random().toString(36).slice(2,8)}`;
    setToasts(t => [...t, { id, message }]);
    const duration = opts.duration || 2400;
    setTimeout(() => setToasts(t => t.filter(x => x.id !== id)), duration);
  }, []);

  const remove = useCallback((id) => setToasts(t => t.filter(x => x.id !== id)), []);

  return (
    <ToastCtx.Provider value={{ push, remove }}>
      {children}
      <div className="toastContainer" aria-live="polite" aria-atomic="true">
        {toasts.map(t => (
          <div key={t.id} className="toast">
            <div>{t.message}</div>
            <button onClick={() => remove(t.id)} style={{marginLeft:8, background:"transparent", color:"white", border:0}}>✕</button>
          </div>
        ))}
      </div>
    </ToastCtx.Provider>
  );
}
