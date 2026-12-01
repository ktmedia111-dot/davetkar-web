# Design

World: calm luxury in the venue's own colours. Ivory paper like the white chandelier hall, deep burgundy taken from the henna-night velvet backdrop, black ink like the script logo. Inspired by the editorial restraint of aman.com (approved by the user 2026-12-01).

## Tokens (styles.css :root)
- Ivory `#f4eee5` page, paper `#faf6f0` booking band, ink `#241d18`, muted `#6a5d53`, rule `#dccfbf`.
- Wine `#6b1420` for accents, focus and selection; wine-deep `#480c15` for the henna section, with on-wine text `#f6e6e1` / `#e3c3bc`.
- WhatsApp green `#1f7a45`, used only on the WhatsApp icon and the mobile dock.

## Type
- Display: Cormorant Garamond 300–400, italic for the emphasised words in headings.
- Text and labels: Jost 300–400; labels are uppercase with 0.12–0.16em letter-spacing.
- Wordmark: Allura script. It stands in for the real logo until a vector logo file is supplied.
- All fonts are self-hosted in assets/fonts, with the latin-ext subsets for Turkish characters.

## Composition
- A 12-column grid; photos are offset rather than stacked in rows of cards; thin rules separate facts.
- Intro: on the first visit in a session, "davetkar" is written in Allura on ivory (an outline drawn left to right, then filled), then fades out. A CSS fallback hides it after 4.6 s. It is skipped when the visitor prefers reduced motion.
- The hero is a crossfading slideshow of four venue photos (decor, bow corner, henna stage, chandelier hall; decor first at the user's request), with a detail line and progress bars that change with it; it pauses when off screen or in a hidden tab. Hovers are subtle (lift, slow zoom). Animation is off when the visitor prefers reduced motion.
- Every action leads to WhatsApp. On phones a dock stays at the bottom and hides while the booking form is on screen.

## Imagery
Only real Davetkar photos, mostly KT Media's shoots at the venue (from @ktmediatr and @davetkarevent); the henna photos come from @davetkarevent. The user asked for no photographer credit on the page. Beren & Enes photos (nişan section and gallery) were added on the user's request. Each large photo shows the hall, the terrace or a night held at the venue. There are no cake or after-party photos yet, so those are mentioned in text only.
