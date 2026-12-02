/**
 * MINI MOTOR DE JSX → HTML
 *
 * Esto es lo que permite escribir HTML dentro de archivos .tsx.
 * Cada etiqueta (<div class="...">) se convierte directamente en texto HTML.
 * No hay React ni nada en el navegador: el servidor genera el HTML y lo envía.
 *
 * - Los textos y atributos se "escapan" solos (un < se convierte en &lt;), así que es seguro.
 * - Para insertar HTML tal cual, usa sinEscapar('<b>hola</b>').
 */

// Un trozo de HTML ya generado
export class Html {
  constructor(public texto: string) {}
}

// Lo que se puede poner dentro de una etiqueta
export type Hijo = string | number | boolean | null | undefined | Html | Hijo[];

export const sinEscapar = (texto: string) => new Html(texto);

const ETIQUETAS_SIN_CIERRE = new Set(['br', 'hr', 'img', 'input', 'link', 'meta']);
const escaparTexto = (t: unknown) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const escaparAtributo = (t: unknown) => escaparTexto(t).replace(/"/g, '&quot;');

function unir(hijos: Hijo, sinEscape = false): string {
  if (Array.isArray(hijos)) return hijos.map((h) => unir(h, sinEscape)).join('');
  if (hijos instanceof Html) return hijos.texto;
  if (hijos == null || typeof hijos === 'boolean') return '';
  return sinEscape ? String(hijos) : escaparTexto(hijos);
}

// TypeScript llama a esta función por cada etiqueta JSX (ver "jsxFactory" en tsconfig.json)
export function h(
  etiqueta: string | ((props: any) => Html),
  props: Record<string, any> | null,
  ...hijos: Hijo[]
): Html {
  // <MiComponente /> → se ejecuta la función del componente
  if (typeof etiqueta === 'function') {
    return etiqueta({ ...props, children: hijos.length <= 1 ? hijos[0] : hijos });
  }

  // <div class="x"> → texto HTML
  const atributos = Object.entries(props ?? {})
    .map(([nombre, valor]) => {
      if (valor === true) return ` ${nombre}`; // <input required>
      if (valor == null || valor === false) return ''; // se omite
      return ` ${nombre}="${escaparAtributo(valor)}"`;
    })
    .join('');

  // Etiquetas que no se cierran (<img>, <input>, <meta>...)
  if (ETIQUETAS_SIN_CIERRE.has(etiqueta)) {
    return new Html(`<${etiqueta}${atributos}>`);
  }
  const dentro = unir(hijos, etiqueta === 'script' || etiqueta === 'style');
  return new Html(`<${etiqueta}${atributos}>${dentro}</${etiqueta}>`);
}

// <> ... </> (agrupa varios elementos sin crear una etiqueta)
export const Fragment = ({ children }: { children?: Hijo }) => new Html(unir(children));

// Página completa: añade el <!doctype html> del principio
export const pagina = (nodo: Html) => '<!doctype html>' + nodo.texto;

// Le dice a TypeScript cómo es el JSX de este proyecto (cualquier etiqueta HTML vale)
declare global {
  namespace JSX {
    type Element = Html;
    interface IntrinsicElements {
      [etiqueta: string]: any;
    }
    interface ElementChildrenAttribute {
      children: {};
    }
  }
}
