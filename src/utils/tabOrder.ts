// Orden en que se pasa de una pestaña a otra al deslizar: el mismo de la barra de abajo,
// sin Scan (que abre la cámara en vez de mostrar una pantalla para recorrer).
export const SWIPE_ORDER = ['index', 'products', 'map', 'profile'];

// Pestañas donde el gesto vale en toda la pantalla. En Map (el mapa se arrastra y sus filtros y
// tarjetas se desplazan de costado) el gesto solo vale en la cabecera. En Products vale entero,
// pero sobre una fila gana el gesto de la propia fila (izquierda = borrar).
export const FULL_SCREEN_SWIPE = ['index', 'products', 'profile'];

// La pestaña que sigue (step = 1) o la anterior (step = -1), o null si no hay.
export function getNextTab(current: string, step: 1 | -1): string | null {
  const index = SWIPE_ORDER.indexOf(current);
  if (index === -1) return null;
  return SWIPE_ORDER[index + step] ?? null;
}

// Ruta de una pestaña: "index" es la raíz.
export function tabPath(routeName: string): string {
  return routeName === 'index' ? '/' : `/${routeName}`;
}
