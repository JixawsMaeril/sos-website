# Product Requirements Document (PRD)

# Save Our Souls (SOS) --- Brand Website

**Document status:** Initial draft\
**Product type:** Brand showcase / company profile website\
**Primary platform:** Responsive web\
**Implementation stack:** HTML, CSS, JavaScript, Tailwind CSS\
**Version:** 1.0

------------------------------------------------------------------------

## 1. Product Overview

Save Our Souls (SOS) is a clothing brand with an established visual
presence on Instagram. Its current communication features dark imagery,
strong red and white typography, graphic-based product presentation, and
product releases identified by batches.

The proposed website will serve as the brand's official digital
presence. Its primary purpose is to introduce the brand, present its
products in a coherent catalog, communicate its visual identity, and
direct interested visitors to the brand's ordering channels.

The website is a **brand-focused showcase**, not a full e-commerce
platform. Visitors will be able to explore products and view product
details, then contact SOS through WhatsApp or Instagram to place an
order.

### 1.1 Product vision

Create an editorial-style digital experience that feels like the
official website of an independent streetwear label, while keeping
product discovery and ordering straightforward.

### 1.2 Product objectives

1.  Establish a central and credible online presence for Save Our Souls.
2.  Communicate the brand's identity, story, and philosophy.
3.  Present all available products in one unified catalog.
4.  Provide visitors with clear product information.
5.  Make it easy to initiate an order through WhatsApp or Instagram.
6.  Deliver a consistent and usable experience on desktop and mobile
    devices.

### 1.3 Non-goals

The initial release will not include:

-   Shopping cart or cart management.
-   On-site checkout.
-   Payment gateway integration.
-   Automated payment verification.
-   Shipping calculation or shipment tracking.
-   Customer accounts, registration, or login.
-   Inventory management dashboard.
-   Admin CMS or product management backend.
-   Order database or automated order processing.
-   Batch-based catalog navigation as the primary catalog structure.

These may be considered in a future version if the brand's operational
needs change.

------------------------------------------------------------------------

## 2. Target Users

### 2.1 Primary users

**Potential customers** - Discover SOS through Instagram, social
sharing, or direct links. - Want to understand the brand and browse its
products. - Need product information before contacting the brand. -
Prefer to place orders through WhatsApp or Instagram DM.

### 2.2 Secondary users

**Brand owner / administrator** - Needs a website that represents SOS
consistently. - Needs a straightforward way to direct visitors to
official contact channels. - May update product information and imagery
through the website source files in the initial static implementation.

------------------------------------------------------------------------

## 3. Scope and Information Architecture

The initial website will be a single-page landing page with anchored
navigation. Product details will open in an in-page modal rather than
requiring a separate product page.

### 3.1 Main page sections

  -----------------------------------------------------------------------
  Order                   Section                 Purpose
  ----------------------- ----------------------- -----------------------
  1                       Navbar                  Main navigation and
                                                  persistent access to
                                                  ordering

  2                       Hero                    Introduce SOS and
                                                  establish the first
                                                  impression

  3                       About Us                Explain the brand, its
                                                  background, and
                                                  philosophy

  4                       Collection / Catalog    Display all products in
                                                  one unified catalog

  5                       Editorial / Campaign    Present campaign
                                                  imagery and visual
                                                  storytelling

  6                       Order Now               Direct visitors to
                                                  WhatsApp or Instagram

  7                       Contact                 Present official
                                                  contact and social
                                                  channels

  8                       Footer                  Provide secondary
                                                  navigation and brand
                                                  information
  -----------------------------------------------------------------------

### 3.2 Navigation

The navbar should provide links to: - Home - About - Collection -
Contact - Order Now

Navigation items should scroll to their corresponding page sections. The
Order Now action should be visually distinguishable and direct users to
the ordering section or ordering choices.

The navbar should remain accessible while scrolling (sticky behavior).
On mobile, navigation should collapse into a hamburger menu.

------------------------------------------------------------------------

## 4. Functional Requirements

### FR-01 --- Navbar and Navigation

**Description:** Visitors can navigate between the main sections of the
landing page.

**Requirements:** - Display the SOS brand mark or text logo. - Provide
navigation links for Home, About, Collection, and Contact. - Provide a
prominent Order Now action. - Use anchor-based smooth scrolling. -
Remain visible while scrolling through sticky positioning. - Provide a
mobile navigation menu. - Close the mobile menu after a navigation item
is selected. - Indicate the active section where practical.

**Acceptance criteria:** - Each navigation item leads to the correct
section. - The mobile menu can be opened and closed. - Selecting a
mobile navigation item navigates to the section and closes the menu. -
The navbar does not obscure section headings after anchor navigation.

### FR-02 --- Hero Section

**Description:** The hero introduces the SOS brand through campaign
photography and a concise brand statement.

**Requirements:** - Use campaign photography as the dominant visual. -
Display the Save Our Souls brand name. - Include a short headline or
brand statement. - Include a brief supporting description where
appropriate. - Provide an Explore Collection CTA that navigates to the
catalog. - Provide an optional About CTA. - Include a visual cue that
encourages scrolling.

**Content note:** Suggested copy such as "NOT MADE TO BLEND IN" is a
creative placeholder, not confirmed official brand copy. Final wording
must be approved by the brand owner.

**Acceptance criteria:** - The brand identity and primary CTA are
visible without requiring extensive scrolling on common screen sizes. -
The campaign image is displayed without distortion. - The Explore
Collection CTA navigates to the catalog.

### FR-03 --- About Us

**Description:** Introduce Save Our Souls and explain the brand's
identity.

**Requirements:** - Display an About Us heading. - Provide a concise
brand introduction. - Provide the brand story and philosophy once
supplied and approved. - Support an accompanying brand or editorial
image. - Use a layout that adapts to desktop and mobile screens.

**Content dependencies:** The following information has not yet been
confirmed and must not be invented: - Brand founding year. - Founder or
founding team. - Brand origin story. - Official interpretation or
philosophy behind the name "Save Our Souls". - Official mission, vision,
or values.

**Acceptance criteria:** - The section communicates the brand using
approved information. - Text remains readable on both desktop and
mobile. - The accompanying image does not break the section layout.

### FR-04 --- Product Catalog

**Description:** Display all products in one unified catalog, without
requiring visitors to select a batch first.

**Requirements:** - Display products in a responsive grid. - Each
product card should support: - Product image. - Product name. - Price. -
Batch information, if applicable. - Availability status, when
confirmed. - An action to view product details. - Allow visitors to open
a product detail modal. - The catalog should be structured so additional
products can be added. - Batch information may be displayed as product
metadata, but batch is not the primary catalog navigation. - Do not
display unverified stock or availability claims.

**Product data model (initial):**

  Field            Description                            Required
  ---------------- -------------------------------------- --------------------
  `id`             Unique product identifier              Yes
  `name`           Product name                           Yes
  `price`          Product price in IDR                   Yes
  `images`         Product image path(s)                  At least one
  `description`    Product description                    Recommended
  `batch`          Batch or release identifier            Optional
  `availability`   Availability status                    Only when verified
  `sizeOptions`    Available sizes, if relevant           Optional
  `orderMessage`   Optional product-specific order text   Optional

**Acceptance criteria:** - All configured products appear in the
catalog. - Product cards show the available product information. -
Missing optional information does not create broken or misleading UI. -
The catalog adapts to mobile and desktop widths. - Visitors can open the
correct product detail modal from each product card.

### FR-05 --- Product Detail Modal

**Description:** Show additional information about a selected product
without navigating away from the catalog.

**Requirements:** - Open when a product card is selected. - Display the
selected product's image or image gallery. - Display product name,
price, description, batch information, and verified availability when
available. - Provide WhatsApp and Instagram ordering actions. - Provide
a visible close control. - Close when the user selects the close
control. - Support Escape-key dismissal. - Support backdrop-click
dismissal where it does not interfere with modal controls. - Prevent
background page scrolling while the modal is open. - Restore focus
appropriately when the modal closes. - On mobile, the modal must fit the
viewport and remain usable.

**Acceptance criteria:** - The modal always displays the product
selected by the visitor. - Closing the modal returns the visitor to the
catalog. - The modal does not overflow the viewport on mobile. -
Keyboard users can reach and operate the modal controls.

### FR-06 --- Ordering via WhatsApp

**Description:** Allow visitors to contact the official SOS WhatsApp
account to ask about or order a product.

**Requirements:** - Provide a WhatsApp action in the Order Now
section. - Provide a WhatsApp action in each product detail modal. -
When launched from a product modal, prefill a message containing the
selected product name and other relevant details. - Encode the message
correctly for use in a WhatsApp URL. - Open WhatsApp using the official
configured business number. - If no product is selected, use a general
inquiry message.

**Example message (placeholder):**

"Hello SOS! I am interested in ordering: Product: \[Product Name\]
Quantity: 1 Is this product available?"

The final message may be localized into Indonesian or adjusted to the
brand's preferred tone.

**Configuration dependency:** The official WhatsApp number, including
country code, must be supplied before launch.

**Acceptance criteria:** - The WhatsApp action opens the correct
configured destination. - Product-specific messages contain the selected
product's name. - Message text is URL-encoded correctly. - No fabricated
phone number is used.

### FR-07 --- Ordering via Instagram

**Description:** Allow visitors to contact SOS through Instagram.

**Requirements:** - Provide an Instagram ordering action in the Order
Now section. - Provide an Instagram action in product details where
appropriate. - Link to the official SOS Instagram account or an approved
direct-message destination. - Do not invent or assume the account URL.

**Configuration dependency:** The official Instagram username and URL
must be confirmed.

**Acceptance criteria:** - Instagram actions lead to the official
configured account or approved messaging destination. - Links open
correctly on mobile and desktop.

### FR-08 --- Editorial / Campaign Gallery

**Description:** Present campaign imagery and additional visual content
to strengthen the brand experience.

**Requirements:** - Display a curated set of campaign, product, or brand
images. - Use an editorial gallery composition rather than a generic
social-media feed. - Support a small set of high-quality images (initial
target: 3--5). - Images should preserve their intended aspect ratios or
use deliberate cropping. - The section must remain responsive.

**Content dependency:** Actual campaign images must be supplied or
approved by the brand owner.

**Acceptance criteria:** - Gallery images load correctly. - Image
cropping does not obscure important content. - The gallery remains
usable on mobile.

### FR-09 --- Contact Section

**Description:** Present official ways to reach SOS.

**Requirements:** - Display the official Instagram link. - Display the
official WhatsApp contact. - Display an email address or location only
if supplied and approved. - Use clear labels so visitors understand each
contact option.

**Acceptance criteria:** - Every displayed contact link is valid and
official. - Unavailable contact details are omitted rather than
fabricated.

### FR-10 --- Footer

**Description:** Provide secondary navigation and reinforce brand
identity.

**Requirements:** - Display the SOS brand identity. - Include links to
relevant page sections. - Include official social links. - Include a
copyright notice. - Avoid displaying unconfirmed legal or business
information.

**Acceptance criteria:** - Footer links navigate to the correct
destinations. - Footer layout adapts to mobile and desktop.

### FR-11 --- Responsive Behavior

**Description:** Ensure the website is usable across common screen
sizes.

**Requirements:** - Support mobile, tablet, laptop, and desktop
layouts. - Use a mobile-first implementation approach. - Keep product
cards readable and interactive on small screens. - Prevent horizontal
overflow. - Ensure navigation, modals, and CTAs remain usable on touch
devices.

**Acceptance criteria:** - No unintended horizontal scrolling at
supported viewport widths. - Text, images, and controls remain readable
and accessible. - All primary interactions work on mobile and desktop.

### FR-12 --- Motion and Interaction

**Description:** Use subtle motion to improve feedback without
distracting from the photography and content.

**Requirements:** - Use restrained fade-in or reveal effects for
selected sections. - Use subtle hover transitions on buttons and product
cards. - Avoid excessive parallax, large animated typography, or
continuous decorative motion. - Respect the user's reduced-motion
preference. - Ensure content remains available if JavaScript animation
is unavailable.

**Acceptance criteria:** - Animations do not prevent access to
content. - Reduced-motion preferences are respected. - Interactions
remain responsive and do not cause layout shifts.

------------------------------------------------------------------------

## 5. Content and Asset Requirements

The website's quality depends heavily on authentic brand assets.
Placeholder content must be clearly identified during development and
replaced before public launch.

### 5.1 Required assets

  Asset                            Purpose                     Status
  -------------------------------- --------------------------- -----------------
  Official SOS logo / wordmark     Navbar and footer           Needed
  Hero campaign photograph         Hero section                Needed
  Product photographs              Catalog and product modal   Needed
  About / brand imagery            About section               Needed
  Campaign gallery images          Editorial section           Needed
  Official Instagram URL           Ordering and contact        Needed
  Official WhatsApp number         Ordering and contact        Needed
  Brand story and philosophy       About section               Needed
  Product names and descriptions   Catalog and modal           Needed
  Confirmed product prices         Catalog and modal           Partially known
  Verified product availability    Catalog and modal           Needed

### 5.2 Information visible in the supplied Instagram screenshots

The supplied screenshots show: - Brand name: Save Our Souls. - Instagram
category: Clothing (brand). - Product promotion organized around Batch
1, Batch 2, and Batch 3. - A displayed price of Rp 75.000 in promotional
content. - A displayed launch price of Rp 70.000 in another post. -
Graphic tote-bag-style products and artwork.

These observations are not sufficient to confirm the complete product
list, current prices, current stock, product specifications, or whether
earlier batch products remain available. Confirm all product data with
the brand owner before publication.

### 5.3 Content integrity rules

-   Do not invent the founding year, brand history, founder, or official
    philosophy.
-   Do not present suggested marketing copy as an official slogan
    without approval.
-   Do not assume a product is available based on an old Instagram post.
-   Do not use reference or generated imagery as if it were an actual
    SOS product.
-   Do not publish unverified contact information.
-   Clearly distinguish temporary development placeholders from approved
    brand content.

------------------------------------------------------------------------

## 6. Technical Requirements

### 6.1 Technology stack

The implementation will use:

-   **HTML** for semantic page structure.
-   **Tailwind CSS** for utility-based styling.
-   **CSS** for custom styles or cases not covered conveniently by
    utility classes.
-   **Vanilla JavaScript** for navigation interactions, product
    rendering, modal behavior, and ordering links.

No frontend framework is required for the initial version.

### 6.2 Suggested project structure

``` text
save-our-souls/
├── index.html
├── assets/
│   ├── images/
│   │   ├── hero/
│   │   ├── products/
│   │   ├── about/
│   │   └── editorial/
│   └── icons/
├── css/
│   └── custom.css
├── js/
│   ├── products.js
│   ├── catalog.js
│   ├── modal.js
│   ├── ordering.js
│   └── main.js
└── README.md
```

This is a suggested organization. The final structure may be simplified
for a small implementation, provided responsibilities remain clear.

### 6.3 Implementation expectations

-   Keep product data separate from catalog rendering logic.
-   Avoid duplicating product markup manually for every item.
-   Use reusable JavaScript functions for modal and order-link behavior.
-   Keep official contact details in a clear configuration location.
-   Use semantic HTML elements.
-   Use descriptive alternative text for meaningful images.
-   Use optimized image assets and appropriate image dimensions.
-   Avoid unnecessary third-party dependencies.
-   Ensure external links use safe link attributes when opened in a new
    tab.

### 6.4 Tailwind CSS setup

Tailwind CSS must be configured using a build process appropriate to the
chosen project setup. A compiled stylesheet should be used for
production. A development-only CDN setup should not be assumed to be the
final production configuration.

------------------------------------------------------------------------

## 7. Non-Functional Requirements

### 7.1 Performance

-   Optimize and compress photographs.
-   Prefer modern image formats such as WebP or AVIF when supported by
    the delivery pipeline.
-   Lazy-load below-the-fold images.
-   Avoid unnecessary JavaScript and large animation libraries.
-   Prevent layout shifts by specifying image dimensions or aspect
    ratios.

### 7.2 Accessibility

-   Use semantic landmarks and heading hierarchy.
-   Provide accessible names for interactive controls.
-   Ensure keyboard access to navigation and modal controls.
-   Maintain sufficient text contrast.
-   Provide meaningful alt text for content images.
-   Respect reduced-motion preferences.

### 7.3 Usability

-   Keep primary actions easy to identify.
-   Make product information easy to scan.
-   Ensure the ordering process is clear.
-   Avoid requiring account creation or unnecessary steps to contact the
    brand.

### 7.4 Compatibility

-   Support current versions of major browsers, including Chrome,
    Safari, Firefox, and Edge.
-   Test common Android and iOS mobile browsers.

### 7.5 Maintainability

-   Keep product information structured and easy to update.
-   Keep contact configuration separate from presentation markup.
-   Use clear file and function names.
-   Avoid unnecessary complexity for a static brand website.

------------------------------------------------------------------------

## 8. User Flows

### 8.1 Browse and order a product

1.  Visitor opens the SOS website.
2.  Visitor views the hero campaign.
3.  Visitor navigates to the Collection section.
4.  Visitor selects a product card.
5.  Product detail modal opens.
6.  Visitor reviews product information.
7.  Visitor chooses WhatsApp or Instagram.
8.  Visitor continues the conversation with the SOS administrator.
9.  The administrator confirms availability and provides the next
    purchase steps.

### 8.2 Learn about the brand

1.  Visitor opens the website.
2.  Visitor selects About from the navbar or scrolls to About Us.
3.  Visitor reads the brand introduction and story.
4.  Visitor explores the catalog or contacts the brand.

### 8.3 Contact SOS directly

1.  Visitor navigates to Order Now or Contact.
2.  Visitor chooses WhatsApp or Instagram.
3.  The official communication destination opens.

------------------------------------------------------------------------

## 9. Acceptance Criteria --- MVP Release

The initial release is considered ready when:

-   [ ] All required landing-page sections are implemented.
-   [ ] Navbar navigation works on desktop and mobile.
-   [ ] Hero campaign image and approved brand statement are displayed.
-   [ ] About Us contains approved brand information.
-   [ ] All configured products appear in one catalog.
-   [ ] Product cards open the correct detail modal.
-   [ ] Product modal can be closed using its close control and Escape
    key.
-   [ ] WhatsApp ordering works with the official configured number.
-   [ ] Product-specific WhatsApp messages contain the correct product
    name.
-   [ ] Instagram ordering links to the official account or approved
    destination.
-   [ ] Editorial gallery displays approved brand imagery.
-   [ ] Contact and footer links work.
-   [ ] Layout is responsive and has no unintended horizontal overflow.
-   [ ] Reduced-motion preferences are respected.
-   [ ] Images are optimized and have appropriate alternative text.
-   [ ] No fabricated brand history, contact details, product
    information, or availability claims remain.
-   [ ] All temporary placeholder content is either replaced or
    intentionally removed before launch.

------------------------------------------------------------------------

## 10. Risks and Dependencies

  -----------------------------------------------------------------------
  Risk / Dependency       Impact                  Mitigation
  ----------------------- ----------------------- -----------------------
  Authentic campaign      Hero may not represent  Request approved
  imagery is unavailable  SOS accurately          campaign photos

  Product photos are      Catalog quality and     Collect consistent
  incomplete              trust may suffer        product images

  Product data is         Incorrect product       Verify product names,
  unconfirmed             information may be      prices, and
                          published               availability

  Official contact        Ordering actions cannot Obtain verified
  details are missing     be completed            WhatsApp and Instagram
                                                  destinations

  Brand story is          About section may be    Request approved brand
  unavailable             generic                 background and
                                                  philosophy

  Static implementation   Product maintenance may Keep product data in a
  requires manual updates become inconvenient     separate structured
                                                  file
  -----------------------------------------------------------------------

------------------------------------------------------------------------

## 11. Future Considerations

The following features are outside the initial scope but may be
evaluated later:

-   Dedicated product detail pages.
-   Product category or batch filters.
-   Content management interface.
-   Inventory and availability management.
-   Shopping cart and checkout.
-   Payment gateway.
-   Order management dashboard.
-   Analytics for catalog engagement and ordering CTA clicks.
-   Integration with social media content.

These features should only be introduced when they solve a demonstrated
business need.

------------------------------------------------------------------------

## 12. Open Questions

The following decisions are still required before the website can be
finalized:

1.  What is the official SOS logo or approved wordmark file?
2.  What is the approved brand story and philosophy?
3.  What are the complete product names, descriptions, and current
    prices?
4.  Which products are currently available?
5.  What are the official WhatsApp number and Instagram URL?
6.  Which campaign and product photographs may be used on the website?
7.  Should the website content be written in Indonesian, English, or
    bilingual?
8.  Is there an official tagline, or should the proposed hero copy be
    replaced?

------------------------------------------------------------------------

## 13. Document Boundary

This PRD defines the product purpose, target users, scope, information
architecture, functional behavior, content requirements, technical
expectations, user flows, and release acceptance criteria.

**Visual design system details are intentionally excluded** and will be
documented separately. This includes color tokens, typography
specifications, spacing scales, component styling, border treatments,
visual effects, and detailed design rules.

The PRD should be used alongside the separate Design System document
during implementation.
