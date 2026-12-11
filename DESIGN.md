# Ride Dynamics design direction: "Setup Sheet"

Read this before changing any page, component or style. It is the design
direction for the site; `src/app/globals.css` and `src/app/sheet.css` are
its implementation.

## Identity

Ride Dynamics is a suspension tuning workshop at Yatala, Gold Coast. The
site reads like the **setup sheet** a tuner fills in for a bike: light
paper, ink, typed fields, measurement marks. Nothing about it should look
like a generic tech landing page.

The signature is **the spring**. The red coil-over shock from the logo is
drawn in CSS, and the display type compresses and rebounds as the page
scrolls, using the width axis of the typeface.

Design Read: *workshop brochure site for riders and racers, in a technical
drawing / setup sheet language, dial ENERGY 3 / RHYTHM 3 / MOTION 2.*

## Dials

| Dial | Value | Means here |
|---|---|---|
| ENERGY | 3 | Very large, very wide display type; one bold coil graphic per hero |
| RHYTHM | 3 | Sections differ: wide statement, card grid, ruled work order, dark workshop band, red call band, title-block footer |
| MOTION | 2 | Springs on headings and the shock, ticks on the work order, one fade per section opening. Nothing loops; the 3D part's idle turn stops after 4.5 s |

## Palette

| Token | Value | Use |
|---|---|---|
| paper | `#ecebe5` | Page background |
| card | `#f8f7f3` | Cards, plates, the title block |
| ink | `#151515` | Text, rules, labels, the dark workshop band |
| graphite | `#5b5953` | Secondary text (5.9:1 on paper) |
| red | `#e2231a` | **Action only**: buttons, phone, the call band; the logo coil; the scroll marker; focus rings |
| red-ink | `#b8160f` | Red text on paper when it must be small (5.6:1) |
| yellow | `#f6d50d` | **Highlighter only**: the one marked phrase per screen, and photo tape |

Rules:

- Red means "do this now" or "this is the spring". Labels, captions,
  stamps, ticks and link underlines are ink or graphite. Hover thickens an
  underline rather than turning it red.
- Text on red is solid white (4.68:1). Yellow or ink text on red fails AA.
- One yellow highlight per screen at most.

## Type

- **Archivo** (variable, width axis 62%-125%) for everything readable.
  Display type sits at 125% width and springs narrower on scroll. Chosen
  because the width axis is what makes the spring possible.
- **Courier Prime** for the typed fields of the sheet (labels, captions,
  the sheet header). It is a real typewriter face, which is the point of
  those fields; a coding font would say "software", not "workshop".
- No text below 12px.

## Motifs, and where they live

Each motif is used where it means something, not everywhere.

| Motif | Reason | Where |
|---|---|---|
| Engineering grid | The paper of a setup sheet / drawing | Home hero, inner page heroes, the 3D drafting plate, the footer. Nowhere else |
| Typed sheet header ("Sheet 04", page, location) | The head of a setup sheet; numbers match the footer's sheet index | Top of every page |
| Coil-over shock | The logo, and what the shop works on | Home hero and footer (compresses with the type), the coil mark beside the wordmark |
| Taped prints with "Fig." captions | Workshop photos are small files, so they are shown as prints, not stretched | Galleries |
| Ruled work order with tick boxes | A real job sheet | Services, and the homepage excerpt |
| Title block | The corner block of an engineering drawing | Footer |
| Dimension lines and corner marks | A drawing's figure | The 3D plate and the lead range card |

## Layout

- Suspension leads: the shop is "first and foremost a Motorcycle
  Suspension Tuning Shop", so suspension gets the large card and the
  first place; brakes and lubricants follow, smaller.
- Square corners everywhere; 1px ink rules separate things. The only
  shadows are the hard offset on hover for cards that open a page, and the
  soft drop under paper prints.
- Arrows appear only on cards and rows that open another page.
- Minimum tap target 44px on every link and button.

## Content

- All wording comes from `src/data`; it is the client's own text. Nothing
  new is claimed: no statistics, testimonials, opening hours or
  guarantees unless the client supplies them.
- The online store is switched off (`src/data/navigation.ts`), so nothing
  may promise purchases on the site while it is off.
- No em dashes in any text.
