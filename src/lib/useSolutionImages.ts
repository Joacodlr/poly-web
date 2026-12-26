import { useEffect, useState } from "react";

import { fetchSolutionImages, sanityEnabled } from "./sanity";
import type { SolutionImages } from "./sanity";

/**
 * Fotos de las 3 Soluciones, indexadas por clave ("marca-exclusiva",
 * "postventa", "valor-producto"): portada y galería de su página.
 *
 * Si el dueño todavía no subió fotos para alguna, esa clave no aparece
 * (o viene vacía): quien lo usa cae a las fotos de respaldo de
 * src/solutions.ts, nunca a un hueco vacío.
 */
export function useSolutionImages() {
  const [images, setImages] = useState<Record<string, SolutionImages>>({});

  useEffect(() => {
    if (!sanityEnabled) return;
    const ctrl = new AbortController();
    fetchSolutionImages(ctrl.signal)
      .then((rows) => {
        if (!ctrl.signal.aborted) setImages(rows);
      })
      .catch((err) => {
        if (!ctrl.signal.aborted) console.error("[poly] No se pudieron leer las fotos de Soluciones:", err);
      });
    return () => ctrl.abort();
  }, []);

  return images;
}
