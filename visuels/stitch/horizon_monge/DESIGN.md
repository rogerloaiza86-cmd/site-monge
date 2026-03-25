# Design System Strategy: The Academic Engine

## 1. Overview & Creative North Star
The design system for Lycée Polyvalent Monge is built upon the **"Academic Engine"** North Star. This concept bridges the gap between high-level academic rigor and the kinetic, technical world of automobile and logistics industries. 

While the existing digital presence (see reference) relies on a traditional, text-heavy list structure, this system introduces **Editorial Precision**. We break the "template" look by using intentional asymmetry, generous white space (macro-typography), and a layered architectural depth that mirrors the complexity of a modern engine. The result is a signature experience that feels as much like a premium industrial brochure as it does a professional academic portal.

## 2. Colors & Surface Philosophy
The palette utilizes the heritage blue and yellow of the institution, elevated through a sophisticated tonal range.

### The "No-Line" Rule
To achieve a high-end editorial feel, **1px solid borders are strictly prohibited** for sectioning or card containment. Boundaries are defined solely through background color shifts.
- **Surface Transitions:** Place a `surface-container-low` (`#f2f4f6`) section directly against a `surface` (`#f8f9fb`) background to create a crisp, modern boundary.
- **Surface Hierarchy:** 
    - **Background:** `surface` (`#f8f9fb`)
    - **Neutral Sections:** `surface-container-low` (`#f2f4f6`)
    - **Interactive Cards:** `surface-container-lowest` (`#ffffff`)
    - **Active/Hover States:** `surface-container-high` (`#e6e8ea`)

### The "Glass & Gradient" Rule
To reflect the automotive and environmental themes (windshields, fresh air, clean technology), use **Glassmorphism** for floating navigation elements.
- **Floating Nav:** Use `surface` at 80% opacity with a `20px` backdrop-blur.
- **Signature Accents:** Use the Tertiary Green (`#003f0c`) as a "Fresh Accent" for environmental initiatives. Use subtle linear gradients (e.g., `primary` to `primary-container`) for hero backgrounds to add "visual soul."

## 3. Typography: Authority & Precision
We pair **Work Sans** (Display/Headlines) with **Inter** (Body/Labels) to balance editorial character with technical legibility.

- **Display (Work Sans):** Used for large, impactful statements about the Lycée’s excellence. High contrast in size creates a professional, magazine-style hierarchy.
- **Body & Labels (Inter):** Used for logistical information and technical course descriptions. Inter’s neutral, geometric construction provides the "professional" feel requested.
- **Hierarchy Role:**
    - `display-lg`: Hero section headlines.
    - `headline-md`: Section titles (e.g., "Automobile Excellence").
    - `label-md`: Metadata for course duration or industry certifications.

## 4. Elevation & Depth: Tonal Layering
Traditional drop shadows are replaced by **Tonal Layering** to convey hierarchy without visual clutter.

- **The Layering Principle:** Depth is achieved by "stacking." A white card (`surface-container-lowest`) placed on a light grey background (`surface-container-low`) creates a natural, soft lift.
- **Ambient Shadows:** Only for elements that "float" above the logic of the page (e.g., Modals or Mobile Menus).
    - **Spec:** Blur: `40px`, Y-Offset: `8px`, Opacity: `4%`, Color: `#191c1e` (a tinted version of the surface color).
- **The "Ghost Border":** If a container requires further definition for accessibility, use the `outline-variant` token (`#c2c6d3`) at **10% opacity**. Never use 100% opaque borders.

## 5. Components & Interaction

### Cards & Lists
Following the "No-Line" rule, cards must use vertical whitespace (`spacing-12`) rather than dividers.
- **Shape:** Use `rounded-xl` (1.5rem) for high-level cards and `rounded-lg` (1rem) for sub-content.
- **Style:** `surface-container-lowest` background with no border. On hover, transition to `surface-container-high`.

### Buttons
- **Primary:** Background `secondary` (`#785900`), Text `on-secondary` (`#ffffff`). This provides high-contrast "kinetic" energy for calls to action.
- **Tertiary (Environment):** For sustainability or green-tech links, use `tertiary-container` with an icon.
- **Rounding:** Buttons must be `full` (pill-shaped) to contrast against the structured, rectangular grid of the cards.

### Navigation Chips (The "Needs" System)
Navigation by "needs" (e.g., "Inscription," "Orientation") should use **Action Chips**.
- **Style:** `surface-container-low` background, `rounded-md`.
- **Iconography:** Use crisp, thin-line icons (2px stroke) representing the three pillars: a gear (Automotive), a box (Logistics), and a leaf (Environment).

### Input Fields
- **Standard State:** `surface-container-highest` background, no border.
- **Active State:** A 2px "Signature" bottom-border using `primary`.

## 6. Do's and Don'ts

### Do
- **Do** use asymmetrical layouts. Place a large `display-md` title on the left and a dense block of `body-md` text on the right to create professional tension.
- **Do** use the `tertiary` (green) tokens strictly for environmental or accent-related content to maintain its impact.
- **Do** lean into large images of industrial machinery and clean workshops, letting the image bleed to the edge of containers.

### Don't
- **Don't** use 1px solid lines to separate news items (as seen in the reference image). Use `spacing-10` to create separation.
- **Don't** use the Yellow (`secondary`) for body text; it is reserved for high-action buttons and critical highlights only.
- **Don't** use "standard" system shadows. They feel dated and "out-of-the-box." Stick to tonal shifts.
- **Don't** clutter the footer. Use `inverse-surface` (`#2d3133`) for the footer to anchor the page with a strong, dark professional base.