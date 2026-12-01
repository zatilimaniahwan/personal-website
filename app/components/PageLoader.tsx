import { useEffect, useState } from "react";
import { useLocation } from "react-router";

export function PageLoader() {
  const location = useLocation();
  const [visible, setVisible] = useState(true);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    setVisible(true);
    setExiting(false);

    const exitTimer = window.setTimeout(() => {
      setExiting(true);
    }, 700);

    const removeTimer = window.setTimeout(() => {
      setVisible(false);
    }, 1200);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(removeTimer);
    };
  }, [location.pathname]);

  if (!visible) return null;

  return (
    <div
      className={`fixed inset-0 z-[10000] flex items-center justify-center bg-white transition-opacity duration-500 ${
        exiting ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <div className="flex flex-col items-center">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">
          Zatil Imani<span className="text-blue-600">.</span>
        </h1>

        <div className="mt-6 flex items-center gap-2">
          {[0, 1, 2].map((item) => (
            <span
              key={item}
              className="h-2 w-2 animate-bounce rounded-full bg-blue-600"
              style={{ animationDelay: `${item * 150}ms` }}
            />
          ))}
        </div>

        <p className="mt-4 text-xs font-medium tracking-widest text-slate-400">
          LOADING PAGE
        </p>
      </div>
    </div>
  );
}
