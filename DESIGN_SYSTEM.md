# DESIGN_SYSTEM.md — SOL Rideshop Community Forum

## 1. Identidad de Marca
- **Proyecto:** Foro y comunidad online para **SOL Rideshop** (longboard, rollers y deportes extremos).
- **Personalidad visual:** Urbana, enérgica, cálida, limpia y accesible desde móvil (*mobile-first*).
- **Uso del isotipo (rueda/sol):**
  - Usar la versión **oscura/negra** sobre fondos claros (`#FFFFFF`, `#F3E0D7`).
  - Usar la versión **blanca** sobre fondos oscuros o encabezados de alto contraste.
  - Utilizarlo como favicon, *loading spinner* sutil y sello de marca en el header.

## 2. Paleta de Colores Oficial
Usa estas variables CSS/Tailwind de forma consistente. Prohibido inventar colores neón o ajenos a la marca:

| Token | Hex | Uso principal |
| :--- | :--- | :--- |
| `--sol-red` | `#C1251E` | CTAs principales, botones de "Nuevo Hilo", alertas, badges de "Venta / Urgente". |
| `--sol-orange` | `#CA5D36` | Estados *hover*, etiquetas de categorías (Rollers, Competencias), acentos secundarios. |
| `--sol-cream` | `#F3E0D7` | Fondos suaves, tarjetas destacadas, barras laterales, estados seleccionados. |
| `--sol-yellow` | `#EAC466` | Hilos fijados, insignias de reputación, rol "Instructor / Equipo SOL". |
| `--sol-olive` | `#B8B144` | Estados positivos, etiqueta "Nuevo", categoría "Spots / Clases". |
| `--sol-ink` | `#161A18` | Texto principal, íconos oscuros, encabezados sobre fondo claro. |
| `--sol-muted` | `#5C5C57` | Metadatos, fechas, contadores de respuestas, placeholders. |
| `--sol-surface` | `#FFFFFF` | Fondo de tarjetas de hilos, inputs y modales. |

## 3. Tipografía
- **Títulos y marca:** `Nexa Heavy` (fallback: `Montserrat` 800 / `Poppins` 800). Usar para H1, H2, nombres de categorías y botones principales.
- **Cuerpo, UI y lectura:** `Nexa Extra Light` solo para subtítulos grandes o decoración de marca. Para **párrafos, respuestas del foro, menús y móvil**, usar peso Regular/Medium (ej. `Inter` o `Plus Jakarta Sans` 400–600) para garantizar legibilidad.

## 4. Reglas UI/UX Obligatorias (Anti-errores básicos)
- **Mobile-first real:** Tarjetas apilables, área táctil mínima de `44px` en botones y filtros, menú móvil limpio.
- **Contraste accesible:** Nunca poner texto blanco sobre `#EAC466` o `#F3E0D7`; usar `--sol-ink` (`#161A18`).
- **Estados obligatorios en cada vista:**
  - *Loading state* (skeletons o spinner con el isotipo).
  - *Empty state* (mensaje claro + botón para crear el primer hilo si no hay publicaciones).
  - *Error state* (alertas claras con opción de reintentar).
- **Componentes consistentes:** Usar `shadcn/ui` y `lucide-react` con bordes redondeados suaves (`rounded-xl` en tarjetas, `rounded-lg` en botones).