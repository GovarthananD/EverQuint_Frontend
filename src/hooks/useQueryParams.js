import { useState, useEffect } from "react";

function readParams() {
  const sp = new URLSearchParams(window.location.search);
  return {
    status: sp.get("status") ? sp.get("status").split(",") : null,
    priority: sp.get("priority") || "",
    q: sp.get("q") || "",
    sortBy: sp.get("sortBy") || "updatedAt"
  };
}

export default function useQueryParams() {
  const [params, setParams] = useState(readParams);

  useEffect(() => {
    const onPop = () => setParams(readParams());
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  function write(next) {
    const sp = new URLSearchParams();
    if (next.status && next.status.length) sp.set("status", next.status.join(","));
    if (next.priority) sp.set("priority", next.priority);
    if (next.q) sp.set("q", next.q);
    if (next.sortBy) sp.set("sortBy", next.sortBy);
    window.history.replaceState(null, "", `${window.location.pathname}?${sp.toString()}`);
    setParams(next);
  }

  return [params, write];
}
