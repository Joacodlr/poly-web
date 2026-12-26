import { defineField, defineType } from "sanity";

/* ------------------------------------------------------------------ *
 *  Foto de una Solución.
 *
 *  Las 3 Soluciones (Vuelve tu marca exclusiva, Contigo después de
 *  la entrega, Multiplica el valor de tus productos) son la propuesta de
 *  valor central del sitio — el título y la descripción de cada una
 *  quedan fijos en el código, a propósito: son la base de la
 *  estrategia comercial, no algo para editar sobre la marcha.
 *
 *  Lo único editable acá son las FOTOS: portada y galería de su página. Por eso en el panel no aparecen
 *  como una lista donde se puede crear o borrar: son 3 casilleros
 *  fijos (ver structure.ts) — se abre uno, se cambia la foto, se
 *  publica.
 * ------------------------------------------------------------------ */

export const solucion = defineType({
  name: "solucion",
  title: "Foto de solución",
  type: "document",
  fields: [
    defineField({
      name: "imagen",
      title: "Foto de portada",
      type: "image",
      description: "La foto de la tarjeta en el inicio y de la cabecera de la página de esta solución.",
      options: { hotspot: true },
      fields: [
        defineField({
          name: "alt",
          title: "Texto alternativo",
          type: "string",
          description: "Opcional. Si lo dejas vacío se usa el nombre de la solución.",
        }),
      ],
    }),
    defineField({
      name: "galeria",
      title: "Galería de la página",
      type: "array",
      description:
        "Fotos que aparecen en la página de esta solución (hasta 8). Son independientes de las fotos de Productos: puedes subir las mismas u otras distintas.",
      of: [
        {
          type: "image",
          options: { hotspot: true },
          fields: [
            defineField({ name: "alt", title: "Texto alternativo", type: "string" }),
          ],
        },
      ],
      options: { layout: "grid" },
      validation: (Rule) => Rule.max(8),
    }),
  ],
  preview: {
    select: { media: "imagen" },
    prepare: ({ media }) => ({ title: "Foto de esta solución", media }),
  },
});
