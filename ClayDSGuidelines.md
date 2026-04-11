# Clay DS — Guidelines

Documento de trabajo unificado. Refleja las decisiones tomadas hasta la fecha.
Actualizar al final de cada sesión de trabajo.

---

## Estructura del sistema

### Nomenclatura general

**Primitivos:** `clay-[categoría]-[nombre]-[paso]`
**Semánticos:** `clay-[categoría]-[propiedad]-[modificador]-[estado]`

- `clay` — prefijo del sistema, siempre presente
- `categoría` — `palette`, `color`, `spacing`, `radius`, `font`, `border`, `grid`, `layout`, `button`, `tag`...
- `propiedad` — el rol UI concreto
- `modificador` — variante opcional: `inverse`, `brand`, `subtle`, `strong`, `secondary`, `tertiary`, `on-color`...
- `estado` — opcional, siempre al final: `hover`, `pressed`, `active`, `disabled`, `visited`, `selected`, `focus`

**Notas:**
- El estado `default` nunca se expresa en el nombre
- El estado `disabled` sí se expresa, pero no todas las propiedades lo tienen
- El estado `hover` puede resolverse con CSS o con token explícito según la propiedad — ver cada categoría
- Tokens de componente solo para `button` y `tag` — el resto de componentes consume semánticos globales directamente
- Spacing, radius, border y grid no tienen modos — son valores universales
- Color tiene tres modos: `scheme`, `light`, `dark`

---

### Modos de color

El sistema tiene tres modos. Todos son independientes — sin herencia entre ellos.

- `scheme` — sin marca, estilo de plano técnico. Solo bordes, fondos transparentes salvo fondo raíz blanco. Usa coolgray y neutral. Los tokens de brand y support usan valores neutros de coolgray para poder representar visualmente los elementos sin implicar marca.
- `light` — tema claro con marca. Fondo blanco, marca en elementos interactivos.
- `dark` — tema oscuro con marca. Fondo coolgray-90, capas en coolgray, marca en acentos.

Ausencia de valor en `tokens.json` = token no existe en ese modo.
Scheme siempre tiene valores — nunca vacíos. Los tokens de brand y support usan coolgray neutro en scheme.

Los modos se activan con el atributo `data-mode` en HTML:
```html
<html data-mode="scheme">
<html data-mode="light">
<html data-mode="dark">
```

---

### Arquitectura de tokens de color

Los tokens de color siguen una jerarquía de tres capas. Los semánticos nunca referencian primitivos directamente salvo en la capa brand y support.

```
clay-palette-*          — primitivos de color (paletas)
    ↓
clay-color-brand-*      — capa de marca (brand-primary, brand-secondary)
clay-color-support-*    — capa de soporte funcional (danger, warning, success, info)
    ↓
clay-color-text-*       — semánticos de uso final
clay-color-border-*
clay-color-icon-*
clay-color-background-*
clay-color-layer-*
clay-color-link-*
clay-color-overlay-*
```

**Brand** — indirección entre paleta y semánticos. Si la marca cambia de color, solo se actualiza brand y todo el sistema se actualiza en cascada. Sin estados. brand-secondary puede quedar vacío si la marca no tiene color secundario.

**Support** — colores funcionales con significado semántico: `info`, `warning`, `danger`, `success`. Tienen modificadores `subtle` e `inverse`, y estados `hover`. En scheme usan coolgray neutro.

---

### Layouts

El sistema soporta dos tipos de layout, activados con el atributo `data-layout`:

- `fluid` — el grid se adapta al ancho del viewport. Márgenes crecen con el viewport hasta 2560px.
- `fixed` — el contenedor tiene un max-width de 1440px y se centra con márgenes `auto`.
```html
<html data-layout="fluid">
<html data-layout="fixed">
```

Los tokens de `font-size` tienen dos valores `clamp()` — uno para cada layout. El layout activo determina cuál se aplica vía CSS.

---

### Breakpoints

| Nombre | Breakpoint | Intervalo |
|---|---|---|
| `mobile` | 320px | 320px – 599px |
| `tablet` | 600px | 600px – 1193px |
| `desktop-m` | 1194px | 1194px – 1439px |
| `desktop-l` | 1440px | 1440px – 2559px |
| `desktop-xl` | 2560px | 2560px+ |

---

## Google Sheets — estructura de pestañas

Herramienta de exploración y decisión visual. **No es la fuente de verdad técnica.** Se usa para razonar sobre valores y combinaciones; las decisiones se trasladan manualmente a `tokens.json`.

**Regla de estructura:** `category` siempre en columna A. `notes` siempre en la última columna. Las columnas intermedias son propias de cada pestaña.

| Pestaña | Tipo | Columnas |
|---|---|---|
| `primitives / color` | Primitivo | `category \| token \| oklch \| hex \| rgb \| notes` |
| `primitives / font` | Primitivo | `category \| token \| value \| clamp-fixed \| clamp-fluid \| notes` |
| `primitives / spacing` | Primitivo | `category \| token \| px \| rem \| notes` |
| `primitives / radius` | Primitivo | `category \| token \| value \| notes` |
| `primitives / border` | Primitivo | `category \| token \| value \| notes` |
| `primitives / grid` | Primitivo | `category \| token \| mobile \| tablet \| desktop-m \| desktop-l \| desktop-xl \| notes` |
| `semantics / color` | Semántico | `category \| token \| scheme \| light \| dark \| wcag \| description \| notes` |
| `semantics / font` | Semántico | `category \| token \| font-family \| font-size \| font-weight \| line-height \| letter-spacing \| description \| notes` |
| `semantics / layout` | Semántico | `category \| token \| mobile \| tablet \| desktop-m \| desktop-l \| desktop-xl \| description \| notes` |
| `semantics / button` | Semántico | `category \| token \| scheme \| light \| dark \| description \| notes` |
| `semantics / tag` | Semántico | `category \| token \| scheme \| light \| dark \| description \| notes` |

La pestaña `semantics / color` agrupa todas las categorías de color (brand, support, background, layer, border, text, icon, link, overlay, button, tag) diferenciadas por la columna `category`. No hay pestañas separadas por categoría.

---

## Archivos CSS del proyecto
```
src/tokens/
  primitives/
    color.css         — paleta de color primitiva
    font.css          — escala tipográfica y propiedades de font
    spacing.css       — escala de espaciado
    radius.css        — escala de radios
    border.css        — border-width y border-style
    grid.css          — columnas y gutters
  semantics/
    color.css         — tokens semánticos de color (scheme, light, dark)
    font.css          — tokens semánticos de tipografía (composite tokens)
    layout.css        — tokens de layout (fluid, fixed, por breakpoint)
    button.css        — tokens de componente button
    tag.css           — tokens de componente tag
```
```css
/* src/index.css */
@import './tokens/primitives/color.css';
@import './tokens/primitives/font.css';
@import './tokens/primitives/spacing.css';
@import './tokens/primitives/radius.css';
@import './tokens/primitives/border.css';
@import './tokens/primitives/grid.css';
@import './tokens/semantics/color.css';
@import './tokens/semantics/font.css';
@import './tokens/semantics/layout.css';
@import './tokens/semantics/button.css';
@import './tokens/semantics/tag.css';
```

---

## Color

### Primitivos de color

Diez paletas definidas en OKLCH. Fuente: IBM Color Library (Community).
La familia neutral es la única con solo 2 valores (white y black).
El resto tienen 10 pasos del 10 al 100.

**Neutral**
| Token | oklch | hex | rgb |
|---|---|---|---|
| `clay-palette-neutral-white` | `oklch(1 0 0)` | #ffffff | rgb(255, 255, 255) |
| `clay-palette-neutral-black` | `oklch(0 0 0)` | #000000 | rgb(0, 0, 0) |

**Cool gray**
| Token | oklch | hex | rgb |
|---|---|---|---|
| `clay-palette-coolgray-10` | `oklch(0.967 0.006 264.5)` | #f2f4f8 | rgb(242, 244, 248) |
| `clay-palette-coolgray-20` | `oklch(0.908 0.008 253.9)` | #dde1e6 | rgb(221, 225, 230) |
| `clay-palette-coolgray-30` | `oklch(0.827 0.011 248.0)` | #c1c7cd | rgb(193, 199, 205) |
| `clay-palette-coolgray-40` | `oklch(0.731 0.013 248.0)` | #a2a9b0 | rgb(162, 169, 176) |
| `clay-palette-coolgray-50` | `oklch(0.641 0.015 258.4)` | #878d96 | rgb(135, 141, 150) |
| `clay-palette-coolgray-60` | `oklch(0.542 0.014 248.1)` | #697077 | rgb(105, 112, 119) |
| `clay-palette-coolgray-70` | `oklch(0.439 0.011 243.0)` | #4d5358 | rgb(77, 83, 88) |
| `clay-palette-coolgray-80` | `oklch(0.345 0.012 243.2)` | #343a3f | rgb(52, 58, 63) |
| `clay-palette-coolgray-90` | `oklch(0.268 0.010 229.3)` | #21272a | rgb(33, 39, 42) |
| `clay-palette-coolgray-100` | `oklch(0.197 0.009 240.4)` | #121619 | rgb(18, 22, 25) |

**Gray**
| Token | oklch | hex | rgb |
|---|---|---|---|
| `clay-palette-gray-10` | `oklch(0.967 0 0)` | #f4f4f4 | rgb(244, 244, 244) |
| `clay-palette-gray-20` | `oklch(0.907 0 0)` | #e0e0e0 | rgb(224, 224, 224) |
| `clay-palette-gray-30` | `oklch(0.827 0 0)` | #c6c6c6 | rgb(198, 198, 198) |
| `clay-palette-gray-40` | `oklch(0.732 0 0)` | #a8a8a8 | rgb(168, 168, 168) |
| `clay-palette-gray-50` | `oklch(0.643 0 0)` | #8d8d8d | rgb(141, 141, 141) |
| `clay-palette-gray-60` | `oklch(0.542 0 0)` | #6f6f6f | rgb(111, 111, 111) |
| `clay-palette-gray-70` | `oklch(0.439 0 0)` | #525252 | rgb(82, 82, 82) |
| `clay-palette-gray-80` | `oklch(0.345 0 0)` | #393939 | rgb(57, 57, 57) |
| `clay-palette-gray-90` | `oklch(0.269 0 0)` | #262626 | rgb(38, 38, 38) |
| `clay-palette-gray-100` | `oklch(0.200 0 0)` | #161616 | rgb(22, 22, 22) |

**Red**
| Token | oklch | hex | rgb |
|---|---|---|---|
| `clay-palette-red-10` | `oklch(0.964 0.014 17.6)` | #fff1f1 | rgb(255, 241, 241) |
| `clay-palette-red-20` | `oklch(0.904 0.042 17.8)` | #ffd7d9 | rgb(255, 215, 217) |
| `clay-palette-red-30` | `oklch(0.820 0.075 18.2)` | #ffb3b8 | rgb(255, 179, 184) |
| `clay-palette-red-40` | `oklch(0.714 0.113 18.9)` | #ff8389 | rgb(255, 131, 137) |
| `clay-palette-red-50` | `oklch(0.609 0.155 20.1)` | #fa4d56 | rgb(250, 77, 86) |
| `clay-palette-red-60` | `oklch(0.497 0.165 21.7)` | #da1e28 | rgb(218, 30, 40) |
| `clay-palette-red-70` | `oklch(0.390 0.139 22.4)` | #a2191f | rgb(162, 25, 31) |
| `clay-palette-red-80` | `oklch(0.299 0.107 22.1)` | #750e13 | rgb(117, 14, 19) |
| `clay-palette-red-90` | `oklch(0.220 0.079 21.3)` | #520408 | rgb(82, 4, 8) |
| `clay-palette-red-100` | `oklch(0.148 0.048 18.6)` | #2d0709 | rgb(45, 7, 9) |

**Blue**
| Token | oklch | hex | rgb |
|---|---|---|---|
| `clay-palette-blue-10` | `oklch(0.965 0.022 245.1)` | #edf5ff | rgb(237, 245, 255) |
| `clay-palette-blue-20` | `oklch(0.909 0.050 244.8)` | #d0e2ff | rgb(208, 226, 255) |
| `clay-palette-blue-30` | `oklch(0.827 0.086 244.2)` | #a6c8ff | rgb(166, 200, 255) |
| `clay-palette-blue-40` | `oklch(0.731 0.119 244.6)` | #78a9ff | rgb(120, 169, 255) |
| `clay-palette-blue-50` | `oklch(0.631 0.155 253.5)` | #4589ff | rgb(69, 137, 255) |
| `clay-palette-blue-60` | `oklch(0.514 0.214 261.2)` | #0f62fe | rgb(15, 98, 254) |
| `clay-palette-blue-70` | `oklch(0.411 0.188 263.9)` | #0043ce | rgb(0, 67, 206) |
| `clay-palette-blue-80` | `oklch(0.323 0.153 264.7)` | #002d9c | rgb(0, 45, 156) |
| `clay-palette-blue-90` | `oklch(0.237 0.111 264.9)` | #001d6c | rgb(0, 29, 108) |
| `clay-palette-blue-100` | `oklch(0.162 0.071 265.1)` | #001141 | rgb(0, 17, 65) |

**Orange**
| Token | oklch | hex | rgb |
|---|---|---|---|
| `clay-palette-orange-10` | `oklch(0.965 0.022 60.2)` | #fff2e8 | rgb(255, 242, 232) |
| `clay-palette-orange-20` | `oklch(0.899 0.059 55.8)` | #ffd9be | rgb(255, 217, 190) |
| `clay-palette-orange-30` | `oklch(0.816 0.103 51.3)` | #ffb784 | rgb(255, 183, 132) |
| `clay-palette-orange-40` | `oklch(0.709 0.152 45.2)` | #ff832b | rgb(255, 131, 43) |
| `clay-palette-orange-50` | `oklch(0.613 0.163 40.1)` | #eb6200 | rgb(235, 98, 0) |
| `clay-palette-orange-60` | `oklch(0.500 0.137 38.4)` | #ba4e00 | rgb(186, 78, 0) |
| `clay-palette-orange-70` | `oklch(0.392 0.107 37.6)` | #8a3800 | rgb(138, 56, 0) |
| `clay-palette-orange-80` | `oklch(0.298 0.077 36.9)` | #5e2900 | rgb(94, 41, 0) |
| `clay-palette-orange-90` | `oklch(0.219 0.053 35.8)` | #3e1a00 | rgb(62, 26, 0) |
| `clay-palette-orange-100` | `oklch(0.146 0.033 34.7)` | #231000 | rgb(35, 16, 0) |

**Yellow**
| Token | oklch | hex | rgb |
|---|---|---|---|
| `clay-palette-yellow-10` | `oklch(0.963 0.045 98.3)` | #fcf4d6 | rgb(252, 244, 214) |
| `clay-palette-yellow-20` | `oklch(0.893 0.125 93.8)` | #fddc69 | rgb(253, 220, 105) |
| `clay-palette-yellow-30` | `oklch(0.829 0.159 88.5)` | #f1c21b | rgb(241, 194, 27) |
| `clay-palette-yellow-40` | `oklch(0.714 0.148 80.2)` | #d2a106 | rgb(210, 161, 6) |
| `clay-palette-yellow-50` | `oklch(0.613 0.131 74.8)` | #b28600 | rgb(178, 134, 0) |
| `clay-palette-yellow-60` | `oklch(0.503 0.107 69.4)` | #8e6a00 | rgb(142, 106, 0) |
| `clay-palette-yellow-70` | `oklch(0.392 0.082 64.1)` | #684e00 | rgb(104, 78, 0) |
| `clay-palette-yellow-80` | `oklch(0.297 0.059 58.3)` | #483700 | rgb(72, 55, 0) |
| `clay-palette-yellow-90` | `oklch(0.217 0.040 53.2)` | #302400 | rgb(48, 36, 0) |
| `clay-palette-yellow-100` | `oklch(0.146 0.024 47.8)` | #1c1500 | rgb(28, 21, 0) |

**Green**
| Token | oklch | hex | rgb |
|---|---|---|---|
| `clay-palette-green-10` | `oklch(0.963 0.056 155.4)` | #defbe6 | rgb(222, 251, 230) |
| `clay-palette-green-20` | `oklch(0.907 0.104 152.7)` | #a7f0ba | rgb(167, 240, 186) |
| `clay-palette-green-30` | `oklch(0.832 0.139 148.9)` | #6fdc8c | rgb(111, 220, 140) |
| `clay-palette-green-40` | `oklch(0.733 0.152 147.2)` | #42be65 | rgb(66, 190, 101) |
| `clay-palette-green-50` | `oklch(0.625 0.143 146.1)` | #24a148 | rgb(36, 161, 72) |
| `clay-palette-green-60` | `oklch(0.516 0.119 145.3)` | #198038 | rgb(25, 128, 56) |
| `clay-palette-green-70` | `oklch(0.407 0.095 145.1)` | #0e6027 | rgb(14, 96, 39) |
| `clay-palette-green-80` | `oklch(0.302 0.068 145.0)` | #044317 | rgb(4, 67, 23) |
| `clay-palette-green-90` | `oklch(0.218 0.046 144.9)` | #022d0d | rgb(2, 45, 13) |
| `clay-palette-green-100` | `oklch(0.146 0.027 145.2)` | #071908 | rgb(7, 25, 8) |

**Teal**
| Token | oklch | hex | rgb |
|---|---|---|---|
| `clay-palette-teal-10` | `oklch(0.963 0.052 191.4)` | #d9fbfb | rgb(217, 251, 251) |
| `clay-palette-teal-20` | `oklch(0.904 0.090 189.7)` | #9ef0f0 | rgb(158, 240, 240) |
| `clay-palette-teal-30` | `oklch(0.827 0.122 188.1)` | #3ddbd9 | rgb(61, 219, 217) |
| `clay-palette-teal-40` | `oklch(0.727 0.122 188.5)` | #08bdba | rgb(8, 189, 186) |
| `clay-palette-teal-50` | `oklch(0.620 0.104 188.9)` | #009d9a | rgb(0, 157, 154) |
| `clay-palette-teal-60` | `oklch(0.510 0.085 189.4)` | #007d79 | rgb(0, 125, 121) |
| `clay-palette-teal-70` | `oklch(0.402 0.066 189.8)` | #005d5d | rgb(0, 93, 93) |
| `clay-palette-teal-80` | `oklch(0.304 0.047 193.1)` | #004144 | rgb(0, 65, 68) |
| `clay-palette-teal-90` | `oklch(0.220 0.032 198.4)` | #022b30 | rgb(2, 43, 48) |
| `clay-palette-teal-100` | `oklch(0.148 0.019 200.7)` | #081a1c | rgb(8, 26, 28) |

**Purple**
| Token | oklch | hex | rgb |
|---|---|---|---|
| `clay-palette-purple-10` | `oklch(0.964 0.024 308.4)` | #f6f2ff | rgb(246, 242, 255) |
| `clay-palette-purple-20` | `oklch(0.903 0.060 307.9)` | #e8daff | rgb(232, 218, 255) |
| `clay-palette-purple-30` | `oklch(0.822 0.103 306.8)` | #d4bbff | rgb(212, 187, 255) |
| `clay-palette-purple-40` | `oklch(0.729 0.143 305.4)` | #be95ff | rgb(190, 149, 255) |
| `clay-palette-purple-50` | `oklch(0.625 0.177 301.8)` | #a56eff | rgb(165, 110, 255) |
| `clay-palette-purple-60` | `oklch(0.513 0.205 296.7)` | #8a3ffc | rgb(138, 63, 252) |
| `clay-palette-purple-70` | `oklch(0.404 0.174 291.9)` | #6929c4 | rgb(105, 41, 196) |
| `clay-palette-purple-80` | `oklch(0.309 0.133 289.4)` | #491d8b | rgb(73, 29, 139) |
| `clay-palette-purple-90` | `oklch(0.223 0.093 288.1)` | #31135e | rgb(49, 19, 94) |
| `clay-palette-purple-100` | `oklch(0.148 0.054 286.7)` | #1c0f30 | rgb(28, 15, 48) |

---

### Tokens de marca

Capa de indirección entre primitivos y semánticos. Si la marca cambia de color, solo se actualizan estos tokens. Sin estados. brand-secondary puede quedar vacío si la marca no tiene color secundario.

**Brand primary** *(provisional: blue)*

| Token | light | dark |
|---|---|---|
| `clay-color-brand-primary-10` | `clay-palette-blue-10` | `clay-palette-blue-100` |
| `clay-color-brand-primary-20` | `clay-palette-blue-20` | `clay-palette-blue-90` |
| `clay-color-brand-primary-30` | `clay-palette-blue-30` | `clay-palette-blue-80` |
| `clay-color-brand-primary-40` | `clay-palette-blue-40` | `clay-palette-blue-70` |
| `clay-color-brand-primary-50` | `clay-palette-blue-50` | `clay-palette-blue-60` |
| `clay-color-brand-primary-60` | `clay-palette-blue-60` | `clay-palette-blue-50` |
| `clay-color-brand-primary-70` | `clay-palette-blue-70` | `clay-palette-blue-40` |
| `clay-color-brand-primary-80` | `clay-palette-blue-80` | `clay-palette-blue-30` |
| `clay-color-brand-primary-90` | `clay-palette-blue-90` | `clay-palette-blue-20` |
| `clay-color-brand-primary-100` | `clay-palette-blue-100` | `clay-palette-blue-10` |

**Brand secondary** *(provisional: yellow)*

| Token | light | dark |
|---|---|---|
| `clay-color-brand-secondary-10` | `clay-palette-yellow-10` | `clay-palette-yellow-100` |
| `clay-color-brand-secondary-20` | `clay-palette-yellow-20` | `clay-palette-yellow-90` |
| `clay-color-brand-secondary-30` | `clay-palette-yellow-30` | `clay-palette-yellow-80` |
| `clay-color-brand-secondary-40` | `clay-palette-yellow-40` | `clay-palette-yellow-70` |
| `clay-color-brand-secondary-50` | `clay-palette-yellow-50` | `clay-palette-yellow-60` |
| `clay-color-brand-secondary-60` | `clay-palette-yellow-60` | `clay-palette-yellow-50` |
| `clay-color-brand-secondary-70` | `clay-palette-yellow-70` | `clay-palette-yellow-40` |
| `clay-color-brand-secondary-80` | `clay-palette-yellow-80` | `clay-palette-yellow-30` |
| `clay-color-brand-secondary-90` | `clay-palette-yellow-90` | `clay-palette-yellow-20` |
| `clay-color-brand-secondary-100` | `clay-palette-yellow-100` | `clay-palette-yellow-10` |

Simetría especular light → dark: paso dark = 110 − paso light. Guía general, revisable token a token.

---

### Tokens de support

Colores funcionales con significado semántico. Referencian primitivos directamente. Los semánticos de uso final (text, border, icon...) referencian support, nunca primitivos directamente.

Modificadores: `subtle`, `inverse`. Estados: `hover`.
En scheme usan coolgray neutro — énfasis medio (coolgray-50/60) para base e inverse, coolgray-20 para subtle.

| Token | scheme | light | dark |
|---|---|---|---|
Escala de pasos por modificador — simetría especular light/dark:

| Modificador | light | dark |
|---|---|---|
| base | 60 | 50 |
| base-hover | 70 | 40 |
| subtle | 10 | 100 |
| subtle-hover | 20 | 90 |
| inverse | 80 | 30 |
| inverse-hover | 90 | 20 |

*Nota: los pasos subtle/subtle-hover en dark (100/90) son susceptibles de revisión visual en el Token Playground.*

| Token | scheme | light | dark |
|---|---|---|---|
| `clay-color-support-danger` | `clay-palette-coolgray-50` | `clay-palette-red-60` | `clay-palette-red-50` |
| `clay-color-support-danger-hover` | `clay-palette-coolgray-60` | `clay-palette-red-70` | `clay-palette-red-40` |
| `clay-color-support-danger-subtle` | `clay-palette-coolgray-20` | `clay-palette-red-10` | `clay-palette-red-100` |
| `clay-color-support-danger-subtle-hover` | `clay-palette-coolgray-30` | `clay-palette-red-20` | `clay-palette-red-90` |
| `clay-color-support-danger-inverse` | `clay-palette-coolgray-60` | `clay-palette-red-80` | `clay-palette-red-30` |
| `clay-color-support-danger-inverse-hover` | `clay-palette-coolgray-70` | `clay-palette-red-90` | `clay-palette-red-20` |
| `clay-color-support-warning` | `clay-palette-coolgray-50` | `clay-palette-orange-60` | `clay-palette-orange-50` |
| `clay-color-support-warning-hover` | `clay-palette-coolgray-60` | `clay-palette-orange-70` | `clay-palette-orange-40` |
| `clay-color-support-warning-subtle` | `clay-palette-coolgray-20` | `clay-palette-orange-10` | `clay-palette-orange-100` |
| `clay-color-support-warning-subtle-hover` | `clay-palette-coolgray-30` | `clay-palette-orange-20` | `clay-palette-orange-90` |
| `clay-color-support-warning-inverse` | `clay-palette-coolgray-60` | `clay-palette-orange-80` | `clay-palette-orange-30` |
| `clay-color-support-warning-inverse-hover` | `clay-palette-coolgray-70` | `clay-palette-orange-90` | `clay-palette-orange-20` |
| `clay-color-support-success` | `clay-palette-coolgray-50` | `clay-palette-green-60` | `clay-palette-green-50` |
| `clay-color-support-success-hover` | `clay-palette-coolgray-60` | `clay-palette-green-70` | `clay-palette-green-40` |
| `clay-color-support-success-subtle` | `clay-palette-coolgray-20` | `clay-palette-green-10` | `clay-palette-green-100` |
| `clay-color-support-success-subtle-hover` | `clay-palette-coolgray-30` | `clay-palette-green-20` | `clay-palette-green-90` |
| `clay-color-support-success-inverse` | `clay-palette-coolgray-60` | `clay-palette-green-80` | `clay-palette-green-30` |
| `clay-color-support-success-inverse-hover` | `clay-palette-coolgray-70` | `clay-palette-green-90` | `clay-palette-green-20` |
| `clay-color-support-info` | `clay-palette-coolgray-50` | `clay-palette-blue-60` | `clay-palette-blue-50` |
| `clay-color-support-info-hover` | `clay-palette-coolgray-60` | `clay-palette-blue-70` | `clay-palette-blue-40` |
| `clay-color-support-info-subtle` | `clay-palette-coolgray-20` | `clay-palette-blue-10` | `clay-palette-blue-100` |
| `clay-color-support-info-subtle-hover` | `clay-palette-coolgray-30` | `clay-palette-blue-20` | `clay-palette-blue-90` |
| `clay-color-support-info-inverse` | `clay-palette-coolgray-60` | `clay-palette-blue-80` | `clay-palette-blue-30` |
| `clay-color-support-info-inverse-hover` | `clay-palette-coolgray-70` | `clay-palette-blue-90` | `clay-palette-blue-20` |

---

### Semánticos de color

Fuente de verdad técnica: `tokens.json` → `semantics.color`. Google Sheets se usa como apoyo visual para explorar y decidir valores.
Todas las categorías conviven en una misma estructura diferenciadas por la clave `category`.
Ausencia de valor = token no existe en ese modo. Scheme siempre tiene valor.
Columna `wcag`: AA, AAA, exempt (decorativo o disabled), — (no aplica: backgrounds, overlays).

#### Border

| Token | scheme | light | dark | wcag |
|---|---|---|---|---|
| `clay-color-border` | `clay-palette-coolgray-30` | `clay-palette-coolgray-20` | `clay-palette-coolgray-50` | exempt |
| `clay-color-border-subtle` | `clay-palette-coolgray-20` | `clay-palette-coolgray-10` | `clay-palette-coolgray-70` | exempt |
| `clay-color-border-strong` | `clay-palette-coolgray-50` | `clay-palette-coolgray-30` | `clay-palette-coolgray-40` | exempt |
| `clay-color-border-inverse` | `clay-palette-coolgray-60` | `clay-palette-coolgray-60` | `clay-palette-coolgray-50` | exempt |
| `clay-color-border-brand` | `clay-palette-coolgray-60` | `clay-color-brand-primary-60` | `clay-color-brand-primary-40` | AA |
| `clay-color-border-brand-selected` | `clay-palette-coolgray-60` | `clay-color-brand-primary-60` | `clay-color-brand-primary-40` | AA |
| `clay-color-border-brand-focus` | `clay-palette-coolgray-70` | `clay-color-brand-primary-60` | `clay-color-brand-primary-40` | AA |
| `clay-color-border-input` | `clay-palette-coolgray-40` | `clay-palette-coolgray-40` | `clay-palette-coolgray-50` | exempt |
| `clay-color-border-input-focus` | `clay-palette-coolgray-70` | `clay-color-brand-primary-60` | `clay-color-brand-primary-40` | AA |
| `clay-color-border-input-disabled` | `clay-palette-coolgray-20` | `clay-palette-coolgray-20` | `clay-palette-coolgray-70` | exempt |
| `clay-color-border-danger` | `clay-palette-coolgray-50` | `clay-color-support-danger` | `clay-color-support-danger` | AA |
| `clay-color-border-danger-subtle` | `clay-palette-coolgray-20` | `clay-color-support-danger-subtle` | `clay-color-support-danger-subtle` | exempt |
| `clay-color-border-success` | `clay-palette-coolgray-50` | `clay-color-support-success` | `clay-color-support-success` | AA |
| `clay-color-border-success-subtle` | `clay-palette-coolgray-20` | `clay-color-support-success-subtle` | `clay-color-support-success-subtle` | exempt |
| `clay-color-border-warning` | `clay-palette-coolgray-50` | `clay-color-support-warning` | `clay-color-support-warning` | AA |
| `clay-color-border-warning-subtle` | `clay-palette-coolgray-20` | `clay-color-support-warning-subtle` | `clay-color-support-warning-subtle` | exempt |
| `clay-color-border-info` | `clay-palette-coolgray-50` | `clay-color-support-info` | `clay-color-support-info` | AA |
| `clay-color-border-info-subtle` | `clay-palette-coolgray-20` | `clay-color-support-info-subtle` | `clay-color-support-info-subtle` | exempt |

#### Text

| Token | scheme | light | dark | wcag |
|---|---|---|---|---|
| `clay-color-text-primary` | `clay-palette-coolgray-100` | `clay-palette-neutral-black` | `clay-palette-coolgray-10` | AAA |
| `clay-color-text-primary-disabled` | `clay-palette-coolgray-30` | `clay-palette-coolgray-30` | `clay-palette-coolgray-70` | exempt |
| `clay-color-text-primary-selected` | `clay-palette-coolgray-100` | `clay-palette-neutral-black` | `clay-palette-coolgray-10` | AAA |
| `clay-color-text-secondary` | `clay-palette-coolgray-70` | `clay-palette-coolgray-70` | `clay-palette-coolgray-30` | AA |
| `clay-color-text-secondary-disabled` | `clay-palette-coolgray-30` | `clay-palette-coolgray-30` | `clay-palette-coolgray-70` | exempt |
| `clay-color-text-secondary-selected` | `clay-palette-coolgray-70` | `clay-palette-coolgray-70` | `clay-palette-coolgray-30` | AA |
| `clay-color-text-tertiary` | `clay-palette-coolgray-50` | `clay-palette-coolgray-50` | `clay-palette-coolgray-50` | AA |
| `clay-color-text-tertiary-disabled` | `clay-palette-coolgray-30` | `clay-palette-coolgray-30` | `clay-palette-coolgray-70` | exempt |
| `clay-color-text-inverse` | `clay-palette-neutral-white` | `clay-palette-neutral-white` | `clay-palette-neutral-black` | AAA |
| `clay-color-text-inverse-disabled` | `clay-palette-coolgray-60` | `clay-palette-coolgray-60` | `clay-palette-coolgray-50` | exempt |
| `clay-color-text-brand` | `clay-palette-coolgray-60` | `clay-color-brand-primary-60` | `clay-color-brand-primary-40` | AA |
| `clay-color-text-brand-disabled` | `clay-palette-coolgray-30` | `clay-palette-coolgray-30` | `clay-palette-coolgray-70` | exempt |
| `clay-color-text-on-color` | `clay-palette-neutral-white` | `clay-palette-neutral-white` | `clay-palette-neutral-black` | AAA |
| `clay-color-text-on-color-disabled` | `clay-palette-coolgray-40` | `clay-palette-coolgray-40` | `clay-palette-coolgray-60` | exempt |
| `clay-color-text-danger` | `clay-palette-coolgray-50` | `clay-color-support-danger` | `clay-color-support-danger` | AA |
| `clay-color-text-warning` | `clay-palette-coolgray-50` | `clay-color-support-warning` | `clay-color-support-warning` | AA |
| `clay-color-text-success` | `clay-palette-coolgray-50` | `clay-color-support-success` | `clay-color-support-success` | AA |
| `clay-color-text-info` | `clay-palette-coolgray-50` | `clay-color-support-info` | `clay-color-support-info` | AA |

#### Icon

| Token | scheme | light | dark | wcag |
|---|---|---|---|---|
| `clay-color-icon` | `clay-palette-coolgray-80` | `clay-palette-coolgray-80` | `clay-palette-coolgray-20` | AA |
| `clay-color-icon-disabled` | `clay-palette-coolgray-30` | `clay-palette-coolgray-30` | `clay-palette-coolgray-70` | exempt |
| `clay-color-icon-inverse` | `clay-palette-neutral-white` | `clay-palette-neutral-white` | `clay-palette-neutral-black` | AA |
| `clay-color-icon-inverse-disabled` | `clay-palette-coolgray-60` | `clay-palette-coolgray-60` | `clay-palette-coolgray-50` | exempt |
| `clay-color-icon-brand` | `clay-palette-coolgray-60` | `clay-color-brand-primary-60` | `clay-color-brand-primary-40` | AA |
| `clay-color-icon-brand-selected` | `clay-palette-coolgray-80` | `clay-color-brand-primary-60` | `clay-color-brand-primary-40` | AA |
| `clay-color-icon-subtle` | `clay-palette-coolgray-50` | `clay-palette-coolgray-50` | `clay-palette-coolgray-50` | AA |
| `clay-color-icon-subtle-disabled` | `clay-palette-coolgray-30` | `clay-palette-coolgray-30` | `clay-palette-coolgray-70` | exempt |
| `clay-color-icon-on-color` | `clay-palette-neutral-white` | `clay-palette-neutral-white` | `clay-palette-neutral-black` | AAA |
| `clay-color-icon-on-color-disabled` | `clay-palette-coolgray-40` | `clay-palette-coolgray-40` | `clay-palette-coolgray-60` | exempt |
| `clay-color-icon-danger` | `clay-palette-coolgray-50` | `clay-color-support-danger` | `clay-color-support-danger` | AA |
| `clay-color-icon-danger-disabled` | `clay-palette-coolgray-30` | `clay-palette-coolgray-30` | `clay-palette-coolgray-70` | exempt |
| `clay-color-icon-warning` | `clay-palette-coolgray-50` | `clay-color-support-warning` | `clay-color-support-warning` | AA |
| `clay-color-icon-warning-disabled` | `clay-palette-coolgray-30` | `clay-palette-coolgray-30` | `clay-palette-coolgray-70` | exempt |
| `clay-color-icon-success` | `clay-palette-coolgray-50` | `clay-color-support-success` | `clay-color-support-success` | AA |
| `clay-color-icon-success-disabled` | `clay-palette-coolgray-30` | `clay-palette-coolgray-30` | `clay-palette-coolgray-70` | exempt |
| `clay-color-icon-info` | `clay-palette-coolgray-50` | `clay-color-support-info` | `clay-color-support-info` | AA |
| `clay-color-icon-info-disabled` | `clay-palette-coolgray-30` | `clay-palette-coolgray-30` | `clay-palette-coolgray-70` | exempt |

#### Link

| Token | scheme | light | dark | wcag |
|---|---|---|---|---|
| `clay-color-link` | `clay-palette-coolgray-100` | `clay-color-brand-primary-60` | `clay-color-brand-primary-40` | AA |
| `clay-color-link-hover` | `clay-palette-coolgray-80` | `clay-color-brand-primary-70` | `clay-color-brand-primary-30` | AA |
| `clay-color-link-pressed` | `clay-palette-coolgray-80` | `clay-color-brand-primary-70` | `clay-color-brand-primary-30` | AA |
| `clay-color-link-focus` | `clay-palette-coolgray-100` | `clay-color-brand-primary-60` | `clay-color-brand-primary-40` | AA |
| `clay-color-link-visited` | `clay-palette-coolgray-60` | `clay-palette-purple-60` | `clay-palette-purple-40` | AA |
| `clay-color-link-visited-hover` | `clay-palette-coolgray-70` | `clay-palette-purple-70` | `clay-palette-purple-30` | AA |
| `clay-color-link-visited-pressed` | `clay-palette-coolgray-70` | `clay-palette-purple-70` | `clay-palette-purple-30` | AA |
| `clay-color-link-disabled` | `clay-palette-coolgray-30` | `clay-palette-coolgray-30` | `clay-palette-coolgray-70` | exempt |

#### Overlay

| Token | scheme | light | dark | wcag |
|---|---|---|---|---|
| `clay-color-overlay-subtle` | `clay-palette-coolgray-100 / 30%` | `clay-palette-coolgray-100 / 30%` | `clay-palette-neutral-black / 40%` | — |
| `clay-color-overlay` | `clay-palette-coolgray-100 / 50%` | `clay-palette-coolgray-100 / 50%` | `clay-palette-neutral-black / 60%` | — |
| `clay-color-overlay-strong` | `clay-palette-coolgray-100 / 70%` | `clay-palette-coolgray-100 / 70%` | `clay-palette-neutral-black / 80%` | — |

#### Background

Estados por modificador:
- `default`, `inverse` — sin estados
- `brand` — hover, active, selected, disabled
- `input` — hover, active, disabled. En light, hover y active comunican estado solo via border — el fondo no cambia visualmente pero el token existe para flexibilidad futura.
- `neutral` — hover, active, selected, disabled
- `neutral-subtle`, `neutral-strong` — hover, selected, disabled
- `danger`, `warning`, `success`, `info` — hover
- `accent-*`, `accent-*-subtle` — hover

Accent incluye 7 paletas: teal, purple, red, yellow, orange, green, blue. Blue se incluye porque Clay DS es brand-agnostic — no podemos asumir que blue siempre será el brand.

Disabled siempre usa coolgray neutro — nunca color de marca.

| Token | scheme | light | dark |
|---|---|---|---|
| `clay-color-background` | `clay-palette-neutral-white` | `clay-palette-neutral-white` | `clay-palette-coolgray-90` |
| `clay-color-background-inverse` | `clay-palette-coolgray-90` | `clay-palette-coolgray-90` | `clay-palette-neutral-white` |
| `clay-color-background-brand` | `clay-palette-coolgray-60` | `clay-color-brand-primary-60` | `clay-color-brand-primary-60` |
| `clay-color-background-brand-hover` | `clay-palette-coolgray-70` | `clay-color-brand-primary-70` | `clay-color-brand-primary-70` |
| `clay-color-background-brand-active` | `clay-palette-coolgray-80` | `clay-color-brand-primary-80` | `clay-color-brand-primary-80` |
| `clay-color-background-brand-selected` | `clay-palette-coolgray-60` | `clay-color-brand-primary-60` | `clay-color-brand-primary-60` |
| `clay-color-background-brand-disabled` | `clay-palette-coolgray-20` | `clay-palette-coolgray-20` | `clay-palette-coolgray-70` |
| `clay-color-background-input` | `clay-palette-neutral-white` | `clay-palette-coolgray-10` | `clay-palette-coolgray-80` |
| `clay-color-background-input-hover` | `clay-palette-neutral-white` | `clay-palette-coolgray-10` | `clay-palette-coolgray-70` |
| `clay-color-background-input-active` | `clay-palette-neutral-white` | `clay-palette-coolgray-10` | `clay-palette-coolgray-70` |
| `clay-color-background-input-disabled` | `clay-palette-coolgray-10` | `clay-palette-coolgray-10` | `clay-palette-coolgray-70` |
| `clay-color-background-neutral` | `clay-palette-coolgray-10` | `clay-palette-coolgray-10` | `clay-palette-coolgray-80` |
| `clay-color-background-neutral-hover` | `clay-palette-coolgray-20` | `clay-palette-coolgray-20` | `clay-palette-coolgray-70` |
| `clay-color-background-neutral-active` | `clay-palette-coolgray-30` | `clay-palette-coolgray-30` | `clay-palette-coolgray-60` |
| `clay-color-background-neutral-selected` | `clay-palette-coolgray-20` | `clay-palette-coolgray-20` | `clay-palette-coolgray-70` |
| `clay-color-background-neutral-disabled` | `clay-palette-coolgray-10` | `clay-palette-coolgray-10` | `clay-palette-coolgray-70` |
| `clay-color-background-neutral-subtle` | `clay-palette-coolgray-10` | `clay-palette-coolgray-10` | `clay-palette-coolgray-80` |
| `clay-color-background-neutral-subtle-hover` | `clay-palette-coolgray-20` | `clay-palette-coolgray-20` | `clay-palette-coolgray-70` |
| `clay-color-background-neutral-subtle-selected` | `clay-palette-coolgray-20` | `clay-palette-coolgray-20` | `clay-palette-coolgray-70` |
| `clay-color-background-neutral-subtle-disabled` | `clay-palette-coolgray-10` | `clay-palette-coolgray-10` | `clay-palette-coolgray-70` |
| `clay-color-background-neutral-strong` | `clay-palette-coolgray-20` | `clay-palette-coolgray-20` | `clay-palette-coolgray-70` |
| `clay-color-background-neutral-strong-hover` | `clay-palette-coolgray-30` | `clay-palette-coolgray-30` | `clay-palette-coolgray-60` |
| `clay-color-background-neutral-strong-selected` | `clay-palette-coolgray-30` | `clay-palette-coolgray-30` | `clay-palette-coolgray-60` |
| `clay-color-background-neutral-strong-disabled` | `clay-palette-coolgray-10` | `clay-palette-coolgray-10` | `clay-palette-coolgray-70` |
| `clay-color-background-danger` | `clay-color-support-danger` | `clay-color-support-danger` | `clay-color-support-danger` |
| `clay-color-background-danger-hover` | `clay-color-support-danger-hover` | `clay-color-support-danger-hover` | `clay-color-support-danger-hover` |
| `clay-color-background-warning` | `clay-color-support-warning` | `clay-color-support-warning` | `clay-color-support-warning` |
| `clay-color-background-warning-hover` | `clay-color-support-warning-hover` | `clay-color-support-warning-hover` | `clay-color-support-warning-hover` |
| `clay-color-background-success` | `clay-color-support-success` | `clay-color-support-success` | `clay-color-support-success` |
| `clay-color-background-success-hover` | `clay-color-support-success-hover` | `clay-color-support-success-hover` | `clay-color-support-success-hover` |
| `clay-color-background-info` | `clay-color-support-info` | `clay-color-support-info` | `clay-color-support-info` |
| `clay-color-background-info-hover` | `clay-color-support-info-hover` | `clay-color-support-info-hover` | `clay-color-support-info-hover` |

Accent — patrón por paleta (ejemplo con teal, mismo patrón para purple, red, yellow, orange, green, blue):

| Token | scheme | light | dark |
|---|---|---|---|
| `clay-color-background-accent-[palette]` | `clay-palette-coolgray-20` | `clay-palette-[palette]-20` | `clay-palette-[palette]-80` |
| `clay-color-background-accent-[palette]-hover` | `clay-palette-coolgray-30` | `clay-palette-[palette]-30` | `clay-palette-[palette]-70` |
| `clay-color-background-accent-[palette]-subtle` | `clay-palette-coolgray-10` | `clay-palette-[palette]-10` | `clay-palette-[palette]-90` |
| `clay-color-background-accent-[palette]-subtle-hover` | `clay-palette-coolgray-20` | `clay-palette-[palette]-20` | `clay-palette-[palette]-80` |

#### Layer

Patrón de alternancia claro/gris/claro — evita oscurecimiento progresivo de capas. layer-01 y layer-03 comparten valores intencionadamente.

Estados: hover, active, selected en todos los layers.

`layer-brand` sigue el mismo patrón de alternancia pero dentro de la paleta brand-primary. Los estados también usan pasos de brand-primary. Valores susceptibles de revisión en el Token Playground.

| Token | scheme | light | dark |
|---|---|---|---|
| `clay-color-layer-01` | `clay-palette-coolgray-10` | `clay-palette-coolgray-10` | `clay-palette-coolgray-80` |
| `clay-color-layer-01-hover` | `clay-palette-coolgray-20` | `clay-palette-coolgray-20` | `clay-palette-coolgray-70` |
| `clay-color-layer-01-active` | `clay-palette-coolgray-30` | `clay-palette-coolgray-30` | `clay-palette-coolgray-60` |
| `clay-color-layer-01-selected` | `clay-palette-coolgray-20` | `clay-palette-coolgray-20` | `clay-palette-coolgray-70` |
| `clay-color-layer-02` | `clay-palette-neutral-white` | `clay-palette-neutral-white` | `clay-palette-coolgray-90` |
| `clay-color-layer-02-hover` | `clay-palette-coolgray-10` | `clay-palette-coolgray-10` | `clay-palette-coolgray-80` |
| `clay-color-layer-02-active` | `clay-palette-coolgray-20` | `clay-palette-coolgray-20` | `clay-palette-coolgray-70` |
| `clay-color-layer-02-selected` | `clay-palette-coolgray-10` | `clay-palette-coolgray-10` | `clay-palette-coolgray-80` |
| `clay-color-layer-03` | `clay-palette-coolgray-10` | `clay-palette-coolgray-10` | `clay-palette-coolgray-80` |
| `clay-color-layer-03-hover` | `clay-palette-coolgray-20` | `clay-palette-coolgray-20` | `clay-palette-coolgray-70` |
| `clay-color-layer-03-active` | `clay-palette-coolgray-30` | `clay-palette-coolgray-30` | `clay-palette-coolgray-60` |
| `clay-color-layer-03-selected` | `clay-palette-coolgray-20` | `clay-palette-coolgray-20` | `clay-palette-coolgray-70` |
| `clay-color-layer-brand-01` | `clay-palette-coolgray-10` | `clay-color-brand-primary-20` | `clay-color-brand-primary-80` |
| `clay-color-layer-brand-01-hover` | `clay-palette-coolgray-20` | `clay-color-brand-primary-30` | `clay-color-brand-primary-70` |
| `clay-color-layer-brand-01-active` | `clay-palette-coolgray-30` | `clay-color-brand-primary-40` | `clay-color-brand-primary-60` |
| `clay-color-layer-brand-01-selected` | `clay-palette-coolgray-20` | `clay-color-brand-primary-30` | `clay-color-brand-primary-70` |
| `clay-color-layer-brand-02` | `clay-palette-coolgray-10` | `clay-color-brand-primary-10` | `clay-color-brand-primary-90` |
| `clay-color-layer-brand-02-hover` | `clay-palette-coolgray-20` | `clay-color-brand-primary-20` | `clay-color-brand-primary-80` |
| `clay-color-layer-brand-02-active` | `clay-palette-coolgray-30` | `clay-color-brand-primary-30` | `clay-color-brand-primary-70` |
| `clay-color-layer-brand-02-selected` | `clay-palette-coolgray-20` | `clay-color-brand-primary-20` | `clay-color-brand-primary-80` |
| `clay-color-layer-brand-03` | `clay-palette-coolgray-10` | `clay-color-brand-primary-20` | `clay-color-brand-primary-80` |
| `clay-color-layer-brand-03-hover` | `clay-palette-coolgray-20` | `clay-color-brand-primary-30` | `clay-color-brand-primary-70` |
| `clay-color-layer-brand-03-active` | `clay-palette-coolgray-30` | `clay-color-brand-primary-40` | `clay-color-brand-primary-60` |
| `clay-color-layer-brand-03-selected` | `clay-palette-coolgray-20` | `clay-color-brand-primary-30` | `clay-color-brand-primary-70` |

---

## Tipografía

### Primitivos de font

Fuente de verdad técnica: `tokens.json` → `primitives.font`. Google Sheets se usa como apoyo visual para explorar y decidir valores.

**Font family**

| Token | Valor | Rol |
|---|---|---|
| `clay-font-family-sans` | `'Geist Sans', system-ui, sans-serif` | Principal — interfaz, body, headings |
| `clay-font-family-serif` | `'DM Serif Display', Georgia, serif` | Secundaria — editorial, display, acento |
| `clay-font-family-mono` | `'Geist Mono', monospace` | Técnica — código, datos |

**Escala de font-size**

Dos valores `clamp()` por token — uno para layout `fixed` (320px → 1440px) y otro para layout `fluid` (320px → 2560px). Valores en `rem`. `size-01` y `size-02` son fijos — demasiado pequeños para escalar.

| Token | value | clamp-fixed | clamp-fluid |
|---|---|---|---|
| `clay-font-size-01` | `12px` | `0.75rem` | `0.75rem` |
| `clay-font-size-02` | `14px` | `0.875rem` | `0.875rem` |
| `clay-font-size-03` | `16px` | `clamp(1rem, 0.18vw + 0.964rem, 1.125rem)` | `clamp(1rem, 0.18vw + 0.964rem, 1.25rem)` |
| `clay-font-size-04` | `20px` | `clamp(1.25rem, 0.18vw + 1.214rem, 1.375rem)` | `clamp(1.25rem, 0.18vw + 1.214rem, 1.5rem)` |
| `clay-font-size-05` | `24px` | `clamp(1.5rem, 0.36vw + 1.429rem, 1.75rem)` | `clamp(1.5rem, 0.36vw + 1.429rem, 2rem)` |
| `clay-font-size-06` | `32px` | `clamp(2rem, 0.36vw + 1.929rem, 2.25rem)` | `clamp(2rem, 0.36vw + 1.929rem, 2.5rem)` |
| `clay-font-size-07` | `40px` | `clamp(2.5rem, 0.71vw + 2.357rem, 3rem)` | `clamp(2.5rem, 0.71vw + 2.357rem, 3.5rem)` |
| `clay-font-size-08` | `48px` | `clamp(3rem, 0.71vw + 2.857rem, 3.5rem)` | `clamp(3rem, 0.71vw + 2.857rem, 4rem)` |
| `clay-font-size-09` | `64px` | `clamp(4rem, 0.71vw + 3.857rem, 4.5rem)` | `clamp(4rem, 0.71vw + 3.857rem, 5rem)` |
| `clay-font-size-10` | `80px` | `clamp(5rem, 1.43vw + 4.714rem, 6rem)` | `clamp(5rem, 1.07vw + 4.786rem, 6.5rem)` |

**Font weight**

| Token | Valor |
|---|---|
| `clay-font-weight-light` | `300` |
| `clay-font-weight-regular` | `400` |
| `clay-font-weight-semibold` | `600` |

**Line height** (sin unidades)

| Token | Valor | Uso |
|---|---|---|
| `clay-line-height-tight` | `1.1` | Headings, displays |
| `clay-line-height-snug` | `1.25` | Medium headings |
| `clay-line-height-normal` | `1.5` | Body text |
| `clay-line-height-relaxed` | `1.75` | Long-form reading |

**Letter spacing** (em)

| Token | Valor | Uso |
|---|---|---|
| `clay-letter-spacing-tight` | `-0.02em` | Large displays |
| `clay-letter-spacing-normal` | `0em` | Default |
| `clay-letter-spacing-wide` | `0.04em` | Labels, badges |
| `clay-letter-spacing-wider` | `0.08em` | Uppercase, strong tracking |

### Semánticos de font (composite tokens)

Sin modos. El comportamiento fluido es heredado de los primitivos `clay-font-size-*` vía `clamp()`.
Los valores de los primitivos se expresan siempre como nombres completos de token.

| Token | font-family | font-size | font-weight | line-height | letter-spacing |
|---|---|---|---|---|---|
| `clay-font-helper` | `clay-font-family-sans` | `clay-font-size-01` | `clay-font-weight-semibold` | `clay-line-height-snug` | `clay-letter-spacing-wide` |
| `clay-font-code` | `clay-font-family-mono` | `clay-font-size-02` | `clay-font-weight-regular` | `clay-line-height-relaxed` | `clay-letter-spacing-normal` |
| `clay-font-body-s` | `clay-font-family-sans` | `clay-font-size-02` | `clay-font-weight-regular` | `clay-line-height-normal` | `clay-letter-spacing-normal` |
| `clay-font-body` | `clay-font-family-sans` | `clay-font-size-03` | `clay-font-weight-regular` | `clay-line-height-normal` | `clay-letter-spacing-normal` |
| `clay-font-body-l` | `clay-font-family-sans` | `clay-font-size-04` | `clay-font-weight-regular` | `clay-line-height-normal` | `clay-letter-spacing-normal` |
| `clay-font-heading-s` | `clay-font-family-sans` | `clay-font-size-04` | `clay-font-weight-semibold` | `clay-line-height-snug` | `clay-letter-spacing-normal` |
| `clay-font-heading-m` | `clay-font-family-sans` | `clay-font-size-05` | `clay-font-weight-semibold` | `clay-line-height-snug` | `clay-letter-spacing-tight` |
| `clay-font-heading-l` | `clay-font-family-sans` | `clay-font-size-06` | `clay-font-weight-semibold` | `clay-line-height-tight` | `clay-letter-spacing-tight` |
| `clay-font-display-s` | `clay-font-family-sans` | `clay-font-size-07` | `clay-font-weight-semibold` | `clay-line-height-tight` | `clay-letter-spacing-tight` |
| `clay-font-display-l` | `clay-font-family-sans` | `clay-font-size-10` | `clay-font-weight-semibold` | `clay-line-height-tight` | `clay-letter-spacing-tight` |

**Notas:**
- `helper` — texto funcional de UI: labels de input, captions, hints, helper messages
- `body-s` — texto corrido secundario: condiciones, footnotes, contextos de alta densidad
- `body-l` — texto introductorio, lead text, prosa enfatizada
- `heading-s` y `body-l` comparten `font-size-04` — se diferencian por weight, line-height y uso
- Familias tipográficas provisionales — pendiente de confirmar con el Token Playground

---

## Espaciado

Escala global. Sin modos — valores universales. Base: 4px.

| Token | px | rem |
|---|---|---|
| `clay-spacing-00` | `0px` | `0rem` |
| `clay-spacing-01` | `4px` | `0.25rem` |
| `clay-spacing-02` | `8px` | `0.5rem` |
| `clay-spacing-03` | `12px` | `0.75rem` |
| `clay-spacing-04` | `16px` | `1rem` |
| `clay-spacing-05` | `24px` | `1.5rem` |
| `clay-spacing-06` | `32px` | `2rem` |
| `clay-spacing-07` | `40px` | `2.5rem` |
| `clay-spacing-08` | `48px` | `3rem` |
| `clay-spacing-09` | `64px` | `4rem` |
| `clay-spacing-10` | `80px` | `5rem` |
| `clay-spacing-11` | `96px` | `6rem` |
| `clay-spacing-12` | `120px` | `7.5rem` |

---

## Radio

Escala global. Sin modos — valores universales.

| Token | Valor | Uso |
|---|---|---|
| `clay-radius-none` | `0px` | No border radius |
| `clay-radius-sm` | `2px` | Minimum radius |
| `clay-radius-md` | `4px` | Standard radius |
| `clay-radius-lg` | `8px` | Cards, modals |
| `clay-radius-xl` | `16px` | Pronounced radius |
| `clay-radius-full` | `9999px` | Pills, badges |

---

## Border

Escala global. Sin modos — valores universales. Complementa los tokens semánticos de color border.

| Token | Valor | Uso |
|---|---|---|
| `clay-border-width` | `1px` | Default border |
| `clay-border-width-strong` | `2px` | Emphasis border |
| `clay-border-style-solid` | `solid` | — |
| `clay-border-style-dashed` | `dashed` | — |
| `clay-border-style-dotted` | `dotted` | — |

---

## Grid

Primitivos globales. Sin modos. Márgenes viven en `semantics / layout`.
Los tokens cambian de valor en cada breakpoint vía media queries — un solo token por concepto.

| Token | mobile | tablet | desktop-m | desktop-l | desktop-xl |
|---|---|---|---|---|---|
| `clay-grid-columns` | `4` | `8` | `12` | `12` | `12` |
| `clay-grid-gutter` | `16px` | `24px` | `24px` | `32px` | `32px` |

---

## Layout (semánticos)

Tokens de layout por tipo y breakpoint. Fuente de verdad técnica: `tokens.json` → `semantics.layout`. Google Sheets se usa como apoyo visual para explorar y decidir valores.
El valor de `tablet` es igual al de `mobile`. `clay-layout-fixed-max-width` solo aplica en viewports mayores que el máximo — mobile y tablet quedan vacíos.
El sidebar no tiene token propio — se documenta como patrón de layout que consume columnas del grid.

| Token | mobile | tablet | desktop-m | desktop-l | desktop-xl |
|---|---|---|---|---|---|
| `clay-layout-fluid-margin` | — | — | — | — | — |
| `clay-layout-fixed-margin` | — | — | — | — | — |
| `clay-layout-fixed-max-width` | — | — | — | — | — |

*Valores pendientes de definir con el Token Playground.*

---

## Button (tokens de componente)

Pendiente de revisar y redefinir. Los tokens actuales referencian semánticos de color que han sido reorganizados.

---

## Tag (tokens de componente)

Pendiente de revisar y redefinir. Los tokens actuales referencian semánticos de color que han sido reorganizados.

---

## Token Playground

> **PLAYGROUND ACTIVO: React en `src/playground/`**
> Ejecutar `npm run dev` desde la carpeta del proyecto y abrir `http://localhost:5173/pg`.
> El archivo `playground.html` en la raíz está **obsoleto** — no refleja el estado actual de los tokens ni el sistema de modos. No debe usarse.

El Playground React está en `src/playground/` y es accesible en `http://localhost:5173/pg` ejecutando `npm run dev` desde la carpeta del proyecto. El antiguo `playground.html` se conserva en la raíz únicamente como referencia histórica.

### Arquitectura

- **Router**: React Router v7. `/pg/*` monta el Playground. Ruta index redirige a `/pg/color`.
- **Layout**: `src/playground/layout/PlaygroundLayout.jsx` — header oscuro fijo con controles de modo (scheme/light/dark) y layout (fixed/fluid), sidebar con navegación vertical, área de contenido reactiva.
- **Modo y layout**: Se aplican como atributos `data-mode` y `data-layout` en `document.documentElement`. Los tokens CSS responden automáticamente via `:root[data-mode="dark"]` etc.
- **Token overrides**: `src/playground/store/tokenOverrides.js` — store en memoria con `setOverride`, `getOverrides`, `hasOverrides`, `exportPatch` (descarga `tokens-patch.json`). Botón "Export changes" en el header, activo solo cuando hay overrides.

### Secciones migradas y funcionales (abril 2026)

**Color** (`/pg/color`)
- Bloques interactivos: Buttons, Form inputs, Alerts, Badges, Text hierarchy, Links, Layers, Brand layers, Icons (SVG Carbon embebidos), Accent/chart palette.
- WCAG inline siempre visible, recalculado automáticamente al cambiar de modo.
- Cálculo basado en mapa hex de primitivos en JS (no depende de `getComputedStyle`).
- Tabla de primitivos con swatch, token, OKLCH, hex y RGB.

**Typography** (`/pg/typography`)
- Tres tabs: Specimen (jerarquía completa + escala + familias), Clamp Explorer (slider 320–2560 px con cálculo de `clamp()` en JS), Brand Mood (composición tipográfica en contexto real).

**Spacing** (`/pg/spacing`)
- Cuadrados proporcionales: `width = height = valor en px`. Comunica área mejor que barras. `clay-spacing-00` se muestra como 1×1 px.

**Radius** (`/pg/radius`)
- 6 tokens (none/sm/md/lg/xl/full). Cada token muestra cuatro ejemplos en contexto: card (120×80), button, badge, input.

**Grid** (`/pg/grid`)
- ResizeObserver sobre el elemento `<section>` — breakpoint basado en el ancho real del área de contenido, no del viewport.
- MutationObserver sobre `document.documentElement` para detectar cambios de layout (fixed/fluid).
- Indicador en tiempo real: breakpoint badge + layout badge + columnas + gutter + ancho.
- Tabla de breakpoints con fila activa destacada. Tabla de tokens de layout con valores por breakpoint.

**BrandMood** (`/pg/brand-mood`)
- Hero block con `background-brand`, badge accent-blue-subtle, heading display-s, body-l al 70% de opacidad, botón ghost inverse.
- Grid 2 columnas: Card (layer-01, border-subtle, radius-lg) + Feature list con checkmark SVG (background-neutral-subtle).
- Fila de accent badges: 7 colores (teal, purple, red, yellow, orange, green, blue) con swatch dot.

### Tokens de layout

Definidos en `tokens.json` → `semantics.layout` y generados en `src/tokens/semantics/layout.css`:

| Token | mobile | tablet | desktop-m | desktop-l | desktop-xl |
|---|---|---|---|---|---|
| `clay-layout-fluid-margin` | spacing-04 | spacing-04 | spacing-05 | spacing-05 | spacing-06 |
| `clay-layout-fixed-margin` | spacing-04 | spacing-04 | spacing-05 | auto | auto |
| `clay-layout-fixed-max-width` | — | — | — | 1392px | 1392px |

### Pendiente

- Revisar pares WCAG — pueden faltar o sobrar combinaciones.
- Añadir sección de overlay tokens.
- Definir y añadir tokens de componente button y tag cuando estén listos.

### Flujo de actualización

1. Editar valores en `tokens.json` (fuente de verdad técnica).
2. Ejecutar `npm run build:tokens` — regenera todos los archivos CSS en `src/tokens/`.
3. El Playground React en `http://localhost:5173/pg` refleja los cambios al recargar.

Google Sheets puede usarse para explorar y decidir valores, pero los cambios deben trasladarse manualmente a `tokens.json` para tener efecto.

---

## Pendiente

- Refinar Token Playground.
- Concluir tokens de componente button y tag, y revisar el resto de tokens definidos.
- Refinar valores de clamp() con el Playground.
- Revisar tokens de espaciado en función de densidad.
- Storybook — conectar cuando empiecen los primeros componentes (no antes).
