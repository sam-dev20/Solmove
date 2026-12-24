---
name: solmoves-motion-design
description: Add refined, purposeful, accessible, high-performance motion to SOLMOVES websites while preserving the brand's calm, welcoming, premium identity.
---

# SOLMOVES — Motion and Animation Direction

## 1. Motion philosophy

Animation should make SOLMOVES feel alive, considered, and easy to use—not loud or distracting.

The brand combines natural walnut, forest green, warm gold, and a welcoming fitness philosophy. Motion should feel:
- Smooth and composed.
- Organic but controlled.
- Confident, not aggressive.
- Helpful and informative.
- Premium through timing and restraint, not through constant movement.

**The product and the message always come first.** Animation must never delay access to content, hide important information, or make the interface harder to use.

Avoid flashy sports-brand effects, rapid zooms, excessive parallax, bouncing elements, constant looping motion, cursor-following gimmicks, and animations that make the product look physically different from the real reference.

## 2. Motion principles

### Purpose before decoration
Every animation must serve at least one purpose:
- Establish visual hierarchy.
- Guide attention to the product or a key action.
- Explain a transition or interaction.
- Give feedback after user input.
- Make navigation feel continuous.
- Reveal content in a readable sequence.

If an animation has no clear purpose, remove it.

### Natural easing
Prefer composed easing curves:
- General entrance: `cubic-bezier(0.22, 1, 0.36, 1)`
- UI state transition: `cubic-bezier(0.2, 0.8, 0.2, 1)`
- Gentle exit: `cubic-bezier(0.4, 0, 1, 1)`

Avoid linear motion for most interface transitions and avoid spring/bounce effects unless there is a strong usability reason.

### Consistency
Use a small set of durations:
- Micro feedback: 120–180ms.
- Button and control transitions: 160–220ms.
- Small reveals: 350–550ms.
- Hero or major section entrance: 600–900ms.
- Page transitions: 250–450ms.

These are starting points. Keep interactions responsive and do not make users wait.

## 3. Hero animation

Create a calm first impression:
1. Header appears with a subtle fade and short upward movement.
2. Headline and supporting copy enter in a short, readable sequence.
3. CTA appears with the text or immediately after it.
4. The treadmill image fades in with a very subtle scale settle (for example, 0.97 to 1).
5. A small gold accent may draw in once, if it supports the composition.

Guidelines:
- Do not animate every word individually.
- Do not make the product spin, morph, or float continuously.
- Avoid a long intro sequence. The hero must become usable almost immediately.
- Never hide the primary CTA until a long animation completes.

## 4. Scroll-triggered reveals

Use restrained reveal animations for selected sections:
- Fade in with a small vertical movement (approximately 12–24px).
- Trigger when an element enters the viewport.
- Animate once by default; do not repeatedly replay as the visitor scrolls up and down.
- Stagger related items slightly (approximately 60–100ms), but keep the total sequence short.
- Keep headings and paragraphs readable during the reveal.
- Do not animate every paragraph, card, icon, and image independently.

Use scroll reveals for:
- Brand promise / key benefits.
- Product details.
- Craftsmanship and materials.
- Lifestyle content.
- FAQ or support sections.

Avoid scroll-jacking and never take control of the user's scroll position.

## 5. Product image motion

The treadmill is the main visual asset. Treat it with respect.

Good options:
- A subtle entrance fade and scale settle.
- A gentle image crossfade when the user changes gallery images.
- A restrained hover response on desktop, such as a slight image scale (maximum around 1.02).
- A small thumbnail selection transition.
- A quiet highlight or border transition around the active gallery item.

Do not:
- Rotate or distort the treadmill image.
- Simulate a moving belt in a still product photograph.
- Add fake controls, lights, displays, or moving mechanical parts.
- Use aggressive 3D tilt that changes the perceived product shape.
- Apply a permanent floating animation to the product.

If a real 3D model or real product video is supplied later, it may be used with user-controlled playback and appropriate loading behavior.

## 6. Navigation and interaction motion

### Header
- A sticky header may gain a subtle background or border after scrolling.
- Transition the state smoothly (about 180–250ms).
- Avoid a large header collapse that shifts page content.
- Mobile menu should open and close with a short fade/slide and correct focus handling.

### Buttons
- Hover: subtle color shift and optional 1–2px lift.
- Pressed: return to baseline or scale very slightly (for example, 0.99).
- Focus: clear, high-contrast focus ring.
- Disabled: visibly disabled, with no misleading hover response.

Do not use large magnetic movement, cursor tracking, or delayed click response.

### Product gallery
- Crossfade between images.
- Keep the active thumbnail state obvious.
- Support keyboard arrows where appropriate and preserve accessible labels.
- Do not auto-advance the gallery unless there is a clear user benefit. If autoplay is used, provide pause controls.

### Forms and checkout
- Validate after suitable user interaction, not with aggressive shaking.
- Show inline errors near the relevant field.
- Use a short fade for success or error feedback.
- Keep entered values and error messages stable; do not unexpectedly move the form.
- Never animate a fake order-success state when no real order has been submitted.

## 7. Page transitions

If the project uses client-side routing:
- Use a short, subtle fade between pages.
- Avoid blank screens or long full-page transitions.
- Preserve browser back/forward behavior.
- Respect reduced-motion preferences.
- Do not replay long entrance animations on every small navigation action.

If page transitions introduce complexity or hurt performance, omit them.

## 8. Animation implementation guidance

Use the animation tools already present in the project. Do not add a large animation dependency for a few simple transitions.

Preferred implementation order:
1. CSS transitions and keyframes for simple UI motion.
2. Intersection Observer for scroll-triggered reveals.
3. The project's existing animation library for more complex sequences.
4. A dedicated animation library only when it provides clear value.

Implementation requirements:
- Animate `transform` and `opacity` where possible.
- Avoid animating layout properties such as `width`, `height`, `top`, `left`, and large blur filters when they cause layout or paint costs.
- Avoid unnecessary `will-change`; use it sparingly and remove it when no longer needed.
- Clean up observers, listeners, and animation instances.
- Avoid layout shifts and cumulative layout movement.
- Do not run expensive animations on every scroll event.
- Keep mobile performance smooth on mid-range Android devices.
- Lazy-load below-the-fold media and avoid loading large video backgrounds by default.

## 9. Accessibility and reduced motion

Respect the operating system preference:

```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    scroll-behavior: auto !important;
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

Also:
- Provide a usable experience when JavaScript is disabled or animations fail.
- Do not make essential content dependent on animation.
- Avoid flashing, rapid repeated movement, and large unexpected motion.
- Keep keyboard focus visible throughout transitions.
- Do not move focused elements unexpectedly.
- Ensure motion does not obscure text or controls.

## 10. Motion tokens

Use these as shared starting tokens and tune them consistently:

```css
:root {
  --motion-fast: 160ms;
  --motion-ui: 200ms;
  --motion-reveal: 480ms;
  --motion-hero: 760ms;

  --ease-standard: cubic-bezier(0.2, 0.8, 0.2, 1);
  --ease-emphasized: cubic-bezier(0.22, 1, 0.36, 1);
  --ease-exit: cubic-bezier(0.4, 0, 1, 1);
}
```

Example reveal pattern:

```css
.reveal {
  opacity: 0;
  transform: translateY(18px);
  transition:
    opacity var(--motion-reveal) var(--ease-emphasized),
    transform var(--motion-reveal) var(--ease-emphasized);
}

.reveal.is-visible {
  opacity: 1;
  transform: translateY(0);
}

@media (prefers-reduced-motion: reduce) {
  .reveal {
    opacity: 1;
    transform: none;
    transition: none;
  }
}
```

If using a reveal class, ensure content remains visible when the observer does not run. Do not leave essential content permanently hidden because JavaScript failed.

## 11. Avoid these patterns

- Long logo intros or loading screens.
- Text that types itself when normal text would be clearer.
- Endless floating, pulsing, or bouncing elements.
- Large parallax movement that makes the site tiring to browse.
- Scroll-jacking or forced scroll snapping.
- Auto-playing sound.
- Autoplaying full-screen video backgrounds.
- Excessive stagger delays.
- Motion that blocks clicking or reading.
- Animations that imply unverified treadmill functionality.
- Different motion styles on every section.

## 12. Final motion QA checklist

- [ ] Every animation has a clear purpose.
- [ ] The first screen becomes usable quickly.
- [ ] The product image remains visually faithful to the supplied treadmill.
- [ ] Motion timing and easing are consistent.
- [ ] Buttons and controls respond immediately.
- [ ] Scroll reveals do not hide content permanently.
- [ ] Mobile performance is smooth.
- [ ] No scroll-jacking or distracting continuous movement exists.
- [ ] Reduced-motion preferences are respected.
- [ ] Keyboard focus and screen-reader usability remain intact.
- [ ] No animation creates layout shifts or fake transactional feedback.

**Core principle:** SOLMOVES motion should feel like steady, natural progress—quietly guiding people through the experience without ever getting in their way.
