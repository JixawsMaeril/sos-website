# Design System

# Save Our Souls (SOS) --- Brand Website

**Document status:** Initial specification\
**Version:** 1.0\
**Related document:** `PRD.md`\
**Product:** Save Our Souls (SOS) brand website\
**Implementation:** HTML, CSS, JavaScript, Tailwind CSS

------------------------------------------------------------------------

## 1. Purpose and Design Direction

This document defines the visual language and reusable interface rules
for the Save Our Souls (SOS) website. It is intended to be used
alongside `PRD.md`.

The website follows a **Dark Editorial Streetwear** direction: an
editorial fashion experience that communicates the character of an
independent streetwear label while keeping browsing and ordering clear.

### 1.1 Locked design decisions

  Area                   Decision
  ---------------------- ------------------------------------------------
  Visual direction       Dark Editorial
  Hero treatment         Campaign photography
  Animation              Subtle
  Product detail         In-page modal
  Background treatment   Mixed dark
  Catalog presentation   One unified catalog
  Ordering channels      WhatsApp and Instagram
  Layout approach        Editorial composition with asymmetric elements
  Responsive approach    Mobile-first

### 1.2 Design principles

1.  **Editorial first** --- photography and composition should make the
    website feel like a fashion publication or brand campaign.
2.  **Bold but controlled** --- strong typography and red accents should
    create hierarchy, not visual noise.
3.  **Raw and expressive** --- retain the underground and graphic
    character visible in the brand's Instagram presentation.
4.  **Clear product discovery** --- visual experimentation must not make
    product names, prices, and ordering actions difficult to find.
5.  **Intentional contrast** --- use dark surfaces, off-white content
    areas, and red accents in a deliberate rhythm.
6.  **Mobile usability** --- all layouts and interactions must remain
    clear on small screens.

The values in this document are proposed implementation tokens based on
the supplied Instagram screenshots and the agreed creative direction.
They are not claimed to be official pre-existing brand specifications.

------------------------------------------------------------------------

## 2. Color System

### 2.1 Core palette

  -----------------------------------------------------------------------
  Token                   HEX                     Role
  ----------------------- ----------------------- -----------------------
  `--color-bg`            `#101114`               Primary near-black
                                                  background

  `--color-surface`       `#1B1C20`               Main dark surface and
                                                  cards

  `--color-surface-2`     `#292A2F`               Elevated surface and
                                                  secondary panels

  `--color-primary`       `#D90012`               SOS red accent and
                                                  primary CTA

  `--color-text`          `#F4F3F0`               Main text on dark
                                                  backgrounds

  `--color-muted`         `#99999F`               Secondary text and
                                                  metadata

  `--color-border`        `#38393E`               Borders and separators

  `--color-light-bg`      `#F0EFEC`               Off-white editorial
                                                  section

  `--color-light-text`    `#101114`               Main text on light
                                                  backgrounds

  `--color-light-muted`   `#55565B`               Secondary text on light
                                                  backgrounds
  -----------------------------------------------------------------------

### 2.2 Color roles

**Near black --- `#101114`** - Main page background. - Navbar and footer
background. - Dark editorial panels. - Areas where strong contrast is
required.

**Dark surface --- `#1B1C20`** - Product catalog background. - Product
cards. - Modal surfaces. - Secondary content blocks.

**Elevated dark surface --- `#292A2F`** - Secondary cards. - Contact
panels. - Editorial image captions or supporting containers. - Hover or
active surface states where appropriate.

**SOS red --- `#D90012`** - Primary buttons and important calls to
action. - Active navigation indicators. - Small labels, batch markers,
and editorial emphasis. - Selected decorative rules or graphic details.

Red should be used selectively. It must not become the default color for
long paragraphs or large areas of body text.

**Off white --- `#F4F3F0`** - Main headings and body text on dark
backgrounds. - Logo or wordmark where a light version is needed. -
Important product information.

**Muted gray --- `#99999F`** - Supporting copy. - Product metadata. -
Secondary navigation. - Captions and less prominent labels.

**Light editorial background --- `#F0EFEC`** - Occasional contrasting
section, especially About Us or a selected editorial panel. - Use
sparingly to create visual rhythm within the predominantly dark page.

### 2.3 Suggested color distribution

The following is a visual guideline, not a strict requirement:

  Color family                        Approximate share
  --------------------------------- -------------------
  Near black and dark surfaces                      65%
  SOS red                                           15%
  Off white / light surfaces                        15%
  Muted gray and supporting tones                    5%

The mixed-dark decision means the website should not use one
uninterrupted black background from top to bottom. Use a predominantly
dark foundation, with selected lighter editorial sections to create
contrast and pacing.

### 2.4 Color usage rules

-   Maintain readable contrast between text and its background.
-   Do not place muted gray text on similarly dark gray surfaces if it
    becomes difficult to read.
-   Reserve red for emphasis and actions.
-   Do not use red as the only way to communicate product availability
    or interaction state; pair it with text or another visual cue.
-   Avoid introducing unrelated accent colors without a clear functional
    reason.
-   Product photography may contain colors outside the interface
    palette; do not artificially recolor authentic product images.

------------------------------------------------------------------------

## 3. Typography System

### 3.1 Font families

  -----------------------------------------------------------------------
  Token                   Preferred font          Purpose
  ----------------------- ----------------------- -----------------------
  `--font-display`        Anton                   Large campaign
                                                  headlines and
                                                  expressive display text

  `--font-heading`        Bebas Neue              Section headings,
                                                  labels, and short
                                                  uppercase titles

  `--font-body`           Inter                   Paragraphs, navigation,
                                                  product details,
                                                  controls, and metadata
  -----------------------------------------------------------------------

Use suitable sans-serif fallbacks if a preferred font cannot load.

Suggested CSS stacks:

``` css
:root {
  --font-display: "Anton", Impact, sans-serif;
  --font-heading: "Bebas Neue", "Arial Narrow", sans-serif;
  --font-body: "Inter", Arial, sans-serif;
}
```

Load font files from a reliable source or include locally licensed font
files in the project. Avoid relying on a third-party font service
without checking its production requirements.

### 3.2 Type scale

Desktop values are starting points. Responsive sizes should be adjusted
for smaller screens.

  Token             Desktop size   Mobile size Typical use
  --------------- -------------- ------------- ---------------------------------
  Display XL          80--104 px     44--60 px Hero headline
  Display L            64--80 px     38--48 px Major campaign statement
  H1                   56--64 px     36--44 px Main section heading
  H2                   40--48 px     30--36 px Secondary section heading
  H3                   24--28 px     20--24 px Subsection heading
  Product title        18--22 px     16--20 px Product card title
  Body L                   18 px         16 px Introductory copy
  Body M                   16 px     14--16 px Standard paragraph
  Body S                   14 px     13--14 px Supporting information
  Label                11--13 px     11--12 px Batch, category, eyebrow labels

### 3.3 Weight and case

-   Display headlines: bold or the natural heavy weight of the selected
    display font.
-   Section headings: bold or medium-heavy.
-   Body copy: regular.
-   Navigation and buttons: medium or semibold.
-   Metadata: medium, with adequate contrast.

Uppercase is appropriate for: - Hero statements. - Short section
headings. - Navigation labels. - Batch labels. - Campaign captions.

Use sentence case for: - About Us paragraphs. - Product descriptions. -
Ordering instructions. - Contact explanations.

Do not set every text element in uppercase. Long uppercase paragraphs
reduce readability.

### 3.4 Line length and line height

-   Body paragraphs should generally remain within approximately 55--75
    characters per line on desktop.
-   Body line height: approximately 1.5--1.7.
-   Heading line height: approximately 0.9--1.15, depending on the font.
-   Display headlines may use tight line spacing for an editorial
    poster-like treatment.
-   Avoid overly wide text blocks in the About and Contact sections.

### 3.5 Typography hierarchy rules

-   Each section should have one clear primary heading.
-   Hero typography should be the strongest typographic element on the
    page.
-   Product names should be more prominent than product metadata.
-   Price must be easy to locate and read.
-   Decorative typography must not compete with product information or
    primary actions.

------------------------------------------------------------------------

## 4. Layout and Grid System

### 4.1 Page container

  Property                         Desktop      Tablet      Mobile
  -------------------------- ------------- ----------- -----------
  Maximum content width            1280 px        100%        100%
  Horizontal page padding            64 px       32 px       20 px
  Navbar height                      80 px       72 px       64 px
  Standard section spacing     100--120 px   80--96 px   64--80 px

Use a centered content container for most sections. Full-bleed campaign
photography may extend beyond the standard container.

### 4.2 Grid

-   Desktop catalog: 3 or 4 columns depending on available width and
    product image proportions.
-   Tablet catalog: 2 or 3 columns.
-   Mobile catalog: 2 columns where product cards remain readable; use
    one column only when the content requires larger imagery or more
    detailed information.
-   Editorial gallery: asymmetric two-column or mixed-span composition
    on desktop; stacked layout on mobile.
-   About section: two-column layout on desktop and single-column layout
    on mobile.

### 4.3 Spacing scale

Use a consistent spacing scale based on multiples of 4 px.

  Token           Value Typical use
  ------------ -------- ----------------------------
  `space-1`        4 px Tight inline spacing
  `space-2`        8 px Small component gaps
  `space-3`       12 px Compact control spacing
  `space-4`       16 px Standard internal spacing
  `space-6`       24 px Card and content gaps
  `space-8`       32 px Larger component gaps
  `space-12`      48 px Section subgroups
  `space-16`      64 px Mobile section spacing
  `space-20`      80 px Desktop content spacing
  `space-24`      96 px Major section spacing
  `space-30`     120 px Large editorial separation

### 4.4 Composition principles

-   Use asymmetry selectively to create an editorial character.
-   Keep product cards aligned enough to support easy comparison.
-   Alternate dark and light sections to create page rhythm.
-   Allow campaign imagery to dominate selected sections.
-   Avoid placing every section inside an identical rounded card.
-   Use whitespace as an intentional layout element.
-   Do not sacrifice reading order for visual experimentation.

------------------------------------------------------------------------

## 5. Image and Media Guidelines

Photography is a central part of the SOS visual identity. Authentic
brand assets should take priority over generic stock imagery.

### 5.1 Image priority

1.  Approved SOS campaign photography.
2.  Actual SOS product photographs.
3.  Approved brand artwork and behind-the-scenes imagery.
4.  Temporary reference imagery during development only.

Generated or stock images must not be presented as actual SOS products
or official campaigns.

### 5.2 Hero imagery

-   Use a campaign photograph as the dominant hero visual.
-   Prefer a wide landscape composition on desktop.
-   Provide a separately selected portrait crop for mobile when
    possible.
-   Preserve the subject and important product details during cropping.
-   Apply dark overlays only when required to maintain text readability.
-   Do not allow text to obscure the primary subject.

### 5.3 Product imagery

-   Product photography should be the main focus of each product card.
-   Use consistent image ratios across the catalog.
-   Recommended starting ratio: 1:1 for catalog thumbnails.
-   Product detail imagery may use 1:1 or 4:5 depending on the original
    photo.
-   Show the actual product clearly.
-   Avoid decorative overlays that hide product details.
-   Do not distort product proportions.

### 5.4 Editorial gallery

-   Use approximately 3--5 curated images for the initial gallery.
-   Mix campaign, product detail, and brand artwork where available.
-   Use an asymmetric grid on desktop.
-   Stack images vertically on mobile.
-   Keep captions short and secondary.

### 5.5 Image behavior and performance

-   Define image dimensions or aspect ratios to reduce layout shift.
-   Lazy-load below-the-fold images.
-   Do not lazy-load the main hero image if doing so harms the initial
    visual load.
-   Use optimized WebP or AVIF assets when supported.
-   Provide meaningful alt text for content images.
-   Use empty alt text for purely decorative imagery.

------------------------------------------------------------------------

## 6. Component Styling Guidelines

This section defines the shared appearance and behavior of common
interface components. Exact implementation may use Tailwind utility
classes and small custom CSS rules.

### 6.1 Navbar

**Appearance** - Near-black background. - SOS wordmark on the left. -
Navigation links grouped toward the right or center. - Red Order CTA. -
Thin bottom border may be used when needed.

**Behavior** - Sticky positioning. - Smooth anchor navigation. - Mobile
hamburger menu. - Mobile menu closes after selecting a destination. -
Active section may be indicated with a red underline or text treatment.

### 6.2 Buttons

**Primary button** - SOS red background. - Off-white text. - Medium or
semibold label. - Compact, confident shape. - Clear hover and
keyboard-focus state.

**Secondary button** - Transparent or dark surface. - Light border. -
Off-white text. - Used for secondary navigation or actions.

**Text / inline action** - No large container. - Uses off-white or red
depending on importance. - Includes a clear hover and focus treatment.

Suggested button height: - Desktop: 44--52 px. - Mobile: at least 44 px.

Avoid excessively rounded pill buttons. Prefer square or slightly
rounded corners to preserve the editorial and graphic character.

### 6.3 Product cards

**Required content** - Product image. - Product name. - Price. - Batch
label when applicable. - Availability label only when verified. -
View-details affordance.

**Appearance** - Dark surface or transparent surface against the catalog
background. - Minimal border treatment. - Consistent image ratio. -
Clear spacing between image, title, price, and metadata. - Small or
restrained corner radius.

**Interaction** - Subtle image scale or visual emphasis on hover. -
Visible keyboard focus. - Entire card may be clickable, but nested
controls must not create conflicting click behavior. - Selecting a card
opens the corresponding product modal.

### 6.4 Product detail modal

**Appearance** - Dark elevated surface. - Clear close control. - Large
product image. - Product information grouped in a readable order. -
WhatsApp and Instagram actions clearly separated.

**Layout** - Desktop: image and information in two columns. - Mobile:
vertically stacked content with scrollable modal body. - Keep close
control visible and easy to reach. - Avoid modal content exceeding the
viewport.

**Behavior** - Opens with the selected product's information. - Closes
using the close button and Escape key. - Backdrop click may close the
modal. - Locks background scrolling while open. - Restores focus to the
control that opened it. - Supports keyboard navigation and appropriate
dialog semantics.

### 6.5 Badges and labels

Use small labels for: - Batch information. - Product status. - Section
identifiers. - Editorial metadata.

Rules: - Use uppercase for short labels. - Keep labels visually
secondary to product names. - Use red for emphasis, not for every
badge. - Pair status color with readable text. - Do not show
availability labels unless product status has been confirmed.

### 6.6 Dividers and borders

-   Use `#38393E` for standard dark-surface separators.
-   Use thin 1 px borders in most cases.
-   Use off-white or red rules only when there is a deliberate editorial
    reason.
-   Avoid heavy borders around every component.

### 6.7 Forms and inputs

The initial website does not require a customer form or checkout form.
If a future contact form is added: - Use clearly associated labels. -
Provide visible focus states. - Explain required fields. - Display
validation feedback in text. - Ensure controls work with a keyboard and
screen reader.

------------------------------------------------------------------------

## 7. Motion and Interaction System

The selected motion direction is **Subtle**.

Motion should support navigation and feedback without competing with
photography or typography.

### 7.1 Approved motion patterns

  Interaction          Suggested behavior
  -------------------- ---------------------------------------------
  Section reveal       Gentle fade-in with small vertical movement
  Button hover         Subtle background or border transition
  Product card hover   Slight image scale or emphasis
  Modal open           Short fade and restrained scale transition
  Mobile menu          Short slide or fade
  Anchor navigation    Smooth scroll

### 7.2 Motion timing

Suggested starting values:

  Token        Duration
  ---------- ----------
  Fast           150 ms
  Standard       220 ms
  Slow           350 ms

Use a restrained easing curve such as `ease-out` for entrances and
simple `ease-in-out` for state transitions.

### 7.3 Motion restrictions

-   Do not use constant looping animations for decoration.
-   Avoid aggressive parallax.
-   Avoid large animated text movement.
-   Avoid long entrance delays that hide content.
-   Do not animate layout properties when transform or opacity is
    sufficient.
-   Respect `prefers-reduced-motion`.
-   All content must remain available when motion is disabled.

------------------------------------------------------------------------

## 8. Responsive Design Rules

The website must be mobile-first.

### 8.1 Suggested breakpoints

Use Tailwind's default responsive breakpoints unless the implementation
has a documented reason to customize them.

  ------------------------------------------------------------------------
  Breakpoint                                   Width Main layout behavior
  --------------------- ---------------------------- ---------------------
  Mobile                                Below 640 px Single-column
                                                     sections, compact
                                                     navigation,
                                                     two-column catalog
                                                     where suitable

  Small tablet                      640 px and above More generous
                                                     spacing, flexible
                                                     grids

  Tablet / small                    768 px and above Two-column About and
  desktop                                            editorial layouts

  Desktop                          1024 px and above Full navigation and
                                                     wider editorial
                                                     compositions

  Large desktop                    1280 px and above Centered max-width
                                                     content and expanded
                                                     spacing
  ------------------------------------------------------------------------

### 8.2 Mobile-specific rules

-   Use a hamburger menu.
-   Use a portrait-appropriate hero crop.
-   Keep hero text concise.
-   Maintain readable two-column product cards where possible.
-   Stack About content vertically.
-   Stack or simplify the editorial gallery.
-   Make ordering buttons full-width when appropriate.
-   Keep modal content within the viewport.
-   Use touch targets of at least 44 × 44 px.
-   Avoid horizontal overflow.

### 8.3 Desktop-specific rules

-   Use wider image compositions.
-   Use asymmetrical editorial layouts where appropriate.
-   Allow 3--4 product columns depending on content width.
-   Keep body copy within a readable maximum width.
-   Do not stretch text or product cards across the entire screen
    without a layout reason.

------------------------------------------------------------------------

## 9. Accessibility and Usability Standards

-   Use semantic HTML landmarks.
-   Maintain a logical heading hierarchy.
-   Ensure text contrast is sufficient against each surface.
-   Provide visible keyboard focus indicators.
-   Ensure all interactive elements are keyboard operable.
-   Give icon-only buttons accessible labels.
-   Use descriptive alt text for meaningful imagery.
-   Use `aria-expanded` for expandable navigation controls.
-   Use dialog semantics and focus management for the product modal.
-   Do not rely on color alone to communicate status.
-   Respect reduced-motion preferences.
-   Keep touch targets large enough for mobile use.

------------------------------------------------------------------------

## 10. Tailwind CSS and CSS Token Mapping

The design tokens should be defined centrally rather than repeated as
unrelated arbitrary values throughout the project.

### 10.1 CSS custom properties

``` css
:root {
  /* Colors */
  --color-bg: #101114;
  --color-surface: #1B1C20;
  --color-surface-2: #292A2F;
  --color-primary: #D90012;
  --color-text: #F4F3F0;
  --color-muted: #99999F;
  --color-border: #38393E;
  --color-light-bg: #F0EFEC;
  --color-light-text: #101114;
  --color-light-muted: #55565B;

  /* Typography */
  --font-display: "Anton", Impact, sans-serif;
  --font-heading: "Bebas Neue", "Arial Narrow", sans-serif;
  --font-body: "Inter", Arial, sans-serif;

  /* Layout */
  --container-max: 1280px;
  --page-gutter: 64px;
  --section-space: 112px;

  /* Shape */
  --radius-small: 2px;
  --radius-medium: 6px;
  --radius-large: 10px;

  /* Motion */
  --motion-fast: 150ms;
  --motion-standard: 220ms;
  --motion-slow: 350ms;
}

@media (max-width: 767px) {
  :root {
    --page-gutter: 20px;
    --section-space: 72px;
  }
}
```

### 10.2 Tailwind mapping guidance

Map the central colors and font families into the Tailwind theme
configuration used by the project.

Suggested semantic names: - `bg-base` - `bg-surface` - `bg-elevated` -
`text-primary` - `text-muted` - `accent-sos` - `border-subtle` -
`bg-editorial-light`

Do not scatter arbitrary color values throughout markup when an existing
token already represents the intended role.

The exact configuration syntax depends on the Tailwind version and build
setup selected for implementation.

------------------------------------------------------------------------

## 11. Design Quality Checklist

Before considering a page or component visually complete, verify the
following.

### Brand consistency

-   [ ] SOS red is used as a controlled accent.
-   [ ] Dark editorial character is retained.
-   [ ] Typography hierarchy is consistent.
-   [ ] Authentic brand assets are prioritized.
-   [ ] The page does not look like a generic e-commerce template.

### Layout

-   [ ] Section spacing is consistent.
-   [ ] Editorial asymmetry does not harm reading order.
-   [ ] Product cards are aligned and scannable.
-   [ ] Mixed backgrounds create intentional visual rhythm.
-   [ ] Content is not excessively constrained or stretched.

### Components

-   [ ] Buttons have hover, focus, and active states.
-   [ ] Product cards have a clear interaction affordance.
-   [ ] Product modal is usable on mobile and desktop.
-   [ ] Badges and metadata remain secondary.
-   [ ] Navbar works at all supported widths.

### Responsive and accessibility

-   [ ] No unintended horizontal overflow.
-   [ ] Text remains readable on mobile.
-   [ ] Keyboard focus is visible.
-   [ ] Modal focus behavior is correct.
-   [ ] Reduced-motion settings are respected.
-   [ ] Contrast and touch target sizes are adequate.

### Content and imagery

-   [ ] Placeholder images are not presented as official SOS products.
-   [ ] Image crops preserve important subjects.
-   [ ] Product imagery is consistent.
-   [ ] Text overlays do not obscure campaign photography.
-   [ ] All meaningful images have suitable alt text.

------------------------------------------------------------------------

## 12. Design System Governance

-   Treat this document as the primary reference for visual decisions.
-   If a token changes, update this document and the implementation
    together.
-   New components should reuse existing tokens and interaction
    patterns.
-   Add new colors or type styles only when they solve a clear design
    need.
-   Keep product and campaign content separate from reusable component
    styling.
-   Any change that significantly alters the agreed editorial direction
    should be reviewed against the product goals in `PRD.md`.

------------------------------------------------------------------------

## 13. Relationship to PRD

`PRD.md` defines **what the website must do**: product scope, page
sections, functional requirements, user flows, and acceptance criteria.

`DesignSystem.md` defines **how the website should look and behave
visually**: colors, typography, layout, spacing, imagery, components,
motion, responsive rules, and accessibility standards.

Both documents should be used together during frontend implementation.
