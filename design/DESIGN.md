# NATIVO — DESIGN.md

Sistema visual de la tienda Nativo (cuidado personal masculino). Sigue la estructura de 9 secciones de
[awesome-claude-design-examples](https://github.com/philquist/awesome-claude-design-examples): token, regla y
razón en el mismo archivo, para que cualquier pantalla nueva se pueda decidir desde aquí.

Los tokens viven en `frontend/src/styles/_tokens.scss`. Si cambias un valor, cámbialo en los dos lugares.

---

## 1. Visual Theme & Atmosphere

**Un baño bien ordenado a primera hora.** Vidrio verde de botella, azulejo frío, espuma, la luz ámbar de un
aceite contra la ventana. Nada de barbería vintage (postes, bigotes, cuero, calaveras) y nada de "lujo"
negro y dorado: Nativo es directo, limpio y práctico.

- Superficies frías y claras; el verde pino es el color de marca y aparece en bloques grandes, no en detalles.
- El producto es el protagonista. Cada producto tiene su propio color de "frasco" y se dibuja como
  ilustración vectorial plana (no hay fotos todavía).
- El tono de la marca es el de un amigo que sabe del tema: frases cortas, sin promesas milagrosas.

## 2. Color Palette & Roles

| Token | Hex | Rol |
| --- | --- | --- |
| `--pino` | `#24453B` | Color de marca. Hero, pie de página, botón principal, bloques de énfasis. |
| `--pino-hondo` | `#17302A` | Hover del botón principal; texto sobre fondos salvia. |
| `--espuma` | `#F2F4F1` | Fondo general de la página (blanco frío, no crema). |
| `--azulejo` | `#E1E7E2` | Fondos secundarios: tarjetas de producto, franjas, campos de formulario. |
| `--pizarra` | `#26302D` | Texto principal. |
| `--musgo` | `#5E6E67` | Texto secundario, metadatos, bordes de foco suaves. |
| `--ambar` | `#E3A23B` | Acento único: precio rebajado, contador del carrito, indicador de foco. Nunca en bloques grandes. |
| `--alerta` | `#B3412E` | Errores de formulario y stock agotado. |

Colores de frasco (solo para ilustraciones de producto): musgo `#4F6B4A`, hueso `#E9E4D8`,
latón `#B88A3E`, nogal `#6B4A33`, pizarra `#3C4A52`.

Reglas: contraste mínimo AA (4.5:1) para texto. Sobre `--pino` el texto es `--espuma`. El ámbar sobre
espuma no se usa para texto pequeño (contraste insuficiente); úsalo sobre `--pino` o como fondo de un
número oscuro.

## 3. Typography Rules

- **Display — Big Shoulders Display** (variable, 700–900). Titulares y precios grandes. Condensada, de
  rótulo industrial: da carácter sin recurrir a una serif de revista. Siempre en mayúsculas y minúsculas
  normales salvo el logotipo.
- **Texto — Instrument Sans** (variable, 400–600). Párrafos, navegación, botones, formularios.

Escala (ratio ~1.333, base 17 px):

| Uso | Fuente | Tamaño | Interlineado |
| --- | --- | --- | --- |
| Hero | Display 900 | `clamp(3.5rem, 7.6vw, 7.25rem)` | 0.88 |
| H1 | Display 800 | `clamp(2.6rem, 6vw, 4.2rem)` | 0.95 |
| H2 | Display 800 | `clamp(2rem, 4vw, 3rem)` | 1 |
| H3 | Display 700 | 1.6rem | 1.05 |
| Cuerpo | Sans 400 | 1.0625rem | 1.6 |
| Pequeño | Sans 500 | 0.875rem | 1.45 |

Líneas de texto de máximo ~68 caracteres (`max-width: 34em`). Sin etiquetas en mayúsculas espaciadas
encima de cada título; sin palabras resaltadas en otro color dentro de un titular.

## 4. Component Stylings

- **Botón principal**: fondo `--pino`, texto `--espuma`, radio 999px (forma de pastilla/jabón), padding
  `0.95em 1.6em`, peso 600. Hover `--pino-hondo`. El texto dice exactamente lo que pasa ("Agregar al
  carrito", "Enviar mensaje").
- **Botón secundario**: borde 1.5px `--pizarra`, fondo transparente.
- **Tarjeta de producto**: sin sombra. Un "azulejo" (`--azulejo`, radio 20px) con la ilustración del frasco,
  y debajo, fuera del azulejo, nombre (Display 700), descripción corta y precio. El azulejo tiene la
  esquina superior izquierda con radio 4px: guiño a una etiqueta recortada, y la única variación de
  radio del sistema.
- **Campos de formulario**: fondo `--azulejo`, sin borde, radio 12px, foco con anillo 2px `--pino` +
  desplazamiento 2px. Error: texto `--alerta` debajo del campo, explica cómo corregir.
- **Carrito**: panel lateral derecho (drawer) de 420px; en móvil ocupa toda la pantalla.
- **Cabecera**: logo, navegación y, a la derecha, el botón Carrito (icono de carrito + contador ámbar,
  contorno) seguido de **Regístrate** (botón principal), que muestra el nombre del cliente con un icono de
  usuario cuando ya se registró (en < 400px solo el nombre, recortado a 7 caracteres). En < 640px el carrito muestra solo el icono y el
  menú pasa a icono de hamburguesa.
- **Insignias**: "Ahorra $8" en ámbar sobre pino; "Agotado" en alerta.

## 5. Layout Principles

- Contenedor de 1240px, márgenes laterales `clamp(1.25rem, 4vw, 3rem)`.
- Alineación a la izquierda siempre. Nada de bloques centrados salvo mensajes vacíos o de confirmación.
- Ritmo vertical por secciones: `clamp(4rem, 9vw, 7.5rem)` entre bloques.
- Home: hero en bloque pino a sangre con estante de productos → franja de 3 datos de servicio → producto
  estrella (Raíz Fuerte) en dos columnas → catálogo → rutina en 3 pasos (numerada: es una secuencia
  real) → kits → pie.

```
┌──────────────────────────────────────────────┐
│ NATIVO  Productos Nosotros [🛒 2] [Regístrate]│
├──────────────────────────────────────────────┤
│ █████████████████ PINO █████████████████████ │
│ Cuidado sin            ▯  ▮   ▭              │
│ rodeos.             ═══════════════ (estante)│
│ [Ver productos]                              │
├──────────────────────────────────────────────┤
│ envío · fórmulas · devoluciones (3 columnas) │
├──────────────────────────────────────────────┤
│ [frasco grande]  | Raíz Fuerte, cafeína 1 %  │
├──────────────────────────────────────────────┤
│ ▢ ▢ ▢ ▢ ▢   catálogo                         │
└──────────────────────────────────────────────┘
```

## 6. Depth & Elevation

Plano. La profundidad la dan los bloques de color, no las sombras. Única sombra del sistema: el drawer del
carrito (`0 0 0 100vmax rgba(23,48,42,.45)` como velo + `-24px 0 48px rgba(23,48,42,.18)`). Las
ilustraciones de frasco llevan una sombra de piso plana (elipse `--pizarra` al 12 %).

## 7. Do's and Don'ts

**Sí**
- Mostrar datos concretos del producto (cafeína 1 %, 250 ml, pH 5.5) en lugar de adjetivos.
- Un solo momento de movimiento: los frascos "suben" al estante en el hero al cargar.
- Movimiento como respuesta: el contador del carrito rebota al agregar; el drawer se desliza.
- Respetar `prefers-reduced-motion`.

**No**
- Prometer que el shampoo cura la calvicie. Hablar de "reducir la caída por quiebre" y "fortalecer".
- Sombras grises en todas las tarjetas, degradados decorativos, iconos de flecha en cada enlace.
- Etiquetas en mayúsculas espaciadas sobre cada sección.
- Fotos de stock de hombres con barba mirando a lo lejos.

## 8. Responsive Behavior

- Puntos de quiebre: 640px (móvil → tableta), 960px (tableta → escritorio).
- Navegación: en < 960px el menú se vuelve un botón "Menú" que despliega los enlaces.
- Catálogo: 1 columna < 640px, 2 columnas < 960px, 3 columnas en escritorio.
- Hero: el estante pasa debajo del titular en < 960px.
- Áreas táctiles mínimas de 44px.

## 9. Agent Prompt Guide

> Diseña [pantalla] para Nativo, tienda de cuidado personal masculino. Fondo espuma `#F2F4F1`, bloques de
> marca verde pino `#24453B`, texto pizarra `#26302D`, acento ámbar `#E3A23B` solo para precios rebajados
> y el contador del carrito. Titulares en Big Shoulders Display 800, texto en Instrument Sans. Botones
> en forma de pastilla. Tarjetas planas sin sombra sobre azulejo `#E1E7E2`. Todo alineado a la izquierda.
> Copia directa, en español, sin promesas médicas.
