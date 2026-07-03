import { useEffect } from "react";

const Toast = ({ toast, onDismiss }) => {
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(onDismiss, 3200);
    return () => clearTimeout(timer);
  }, [toast, onDismiss]);

  if (!toast) return null;

  const isError = toast.type === "error";

  return (
    <div
      key={toast.key}
      role="status"
      className={`fixed bottom-5 left-1/2 z-40 -translate-x-1/2 rounded px-4 py-3 text-sm text-white shadow-lg ${
        isError ? "bg-rust" : "bg-pine"
      }`}
    >
      {toast.message}
    </div>
  );
};

export default Toast;
