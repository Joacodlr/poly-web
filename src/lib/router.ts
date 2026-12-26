import { useEffect, useState } from "react";

/**
 * Router mínimo con la History API: el sitio tiene muy pocas rutas
 * (inicio + una página por solución), no hace falta una librería.
 *
 * En producción el servidor devuelve index.html para cualquier ruta
 * (ver public/.htaccess y vercel.json), así que /soluciones/... se
 * puede abrir o recargar directo.
 */
const EVENT = "poly:navigate";

export function navigate(path: string) {
  if (path === window.location.pathname) return;
  window.history.pushState({}, "", path);
  window.dispatchEvent(new Event(EVENT));
}

export function usePath() {
  const [path, setPath] = useState(() => window.location.pathname);
  useEffect(() => {
    const on = () => setPath(window.location.pathname);
    window.addEventListener("popstate", on);
    window.addEventListener(EVENT, on);
    return () => {
      window.removeEventListener("popstate", on);
      window.removeEventListener(EVENT, on);
    };
  }, []);
  return path;
}

/**
 * Para un `<a href>` interno: deja que Ctrl/Cmd+clic abra otra pestaña
 * y en un clic normal navega sin recargar la página.
 */
export function linkTo(path: string) {
  return {
    href: path,
    onClick: (e: { preventDefault: () => void; metaKey: boolean; ctrlKey: boolean; shiftKey: boolean; button: number }) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
      e.preventDefault();
      navigate(path);
    },
  };
}
