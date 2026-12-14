# Phase 6 browser walkthrough

Date: 2026-12-14

This is a text walkthrough of the preview build. The available browser tools do not capture video.

## Walkthrough

1. Open the homepage and check the hero, navigation, and reduced-motion behavior.
2. Switch themes and confirm the page updates its theme label and colors.
3. Scroll through the complete What I bring content, use the Who I work with accordion, and confirm its enquiry link prefills the message field.
4. Visit Activities: see all four visual previews and their workplace takeaways without playing a game.
5. Follow the session enquiry link and confirm its message prefills the contact form.
6. Choose a task filter, then inspect the combined reviews and client-logo section.
7. Continue through formats, About, the combined reviews/client section, FAQ, and contact using page navigation.
8. Submit a valid-looking enquiry against a simulated server failure; confirm the error is announced and the draft stays in the form.
9. Open the success state using the enquiry return URL and confirm its message is announced.
10. Repeat responsive checks at phone, tablet, and desktop viewport sizes.

## Results

- Preview build passed with content validation enabled.
- No horizontal overflow at tested 375, 768, 1440, and 1920 CSS-pixel viewport widths.
- One page H1; all rendered images loaded and include intrinsic dimensions.
- Twenty visible sample-review cards each carry a sample badge. Unconsented quotes remain excluded.
- Theme switch worked. Tested text/action contrast exceeded WCAG AA thresholds in both themes.
- Reduced-motion mode hid the hero video, disabled both marquees, and allowed manual horizontal scrolling. The program content remains in normal document flow.
- No console warnings or errors in the final preview walkthrough.
- The activity section renders its illustrations and takeaways in server HTML; motion is a one-time entrance sequence and is skipped for reduced-motion preferences.
- The activity section has no game controls. Its single session CTA opens the enquiry form with a suggested message.
- Native form validation is present.
- The form failure test used a mocked 500 response. No enquiry was submitted or stored.

## Image optimization

Ten existing photos were converted to dimension-preserving WebP derivatives; the originals remain unchanged. The converted files total 704,692 bytes, compared with 4,987,600 bytes for their source files (about 86% smaller).

## Launch guard

The production content check correctly remains blocked by 25 items:

- `site.json`: `contact.confirmed` is false.
- `reviews.json`: `sample-01` through `sample-20` are placeholders.
- `reviews.json`: `real-1` through `real-4` have unconfirmed consent.

Twenty-two additional entries are flagged with `confirm: true`:

- Credentials: Certified Professional Trainer in Experiential Learning, IIPE Canada; GOAL Facilitator; NASM certified fitness coach.
- Sample tasks: Holed sheet; Balloon build; Loop walk; Group lift; Line formation; Partner press.
- Games: Tilt together; Build the bridge; Walk as one; Lift level.
- Formats: Half day; Full-day outbound; Residential offsite; Wellness series.
- FAQs: Does my team need to be fit?; How many people can join?; Where do you run sessions?; What happens after the session?; What does it cost?

None of these items were marked confirmed.

## Activity preview redesign follow-up

The former playable mini-games were replaced with four simultaneous, non-interactive visual previews. Each preview pairs the challenge with its existing workplace takeaway and a single session enquiry link. Preview animation runs once on entry; it does not loop, and reduced-motion users see the static scenes.

The design follows guidance on visual hierarchy and grouping from [Nielsen Norman Group](https://www.nngroup.com/articles/visual-hierarchy-ux-definition/), limiting upfront choices through [progressive disclosure](https://www.nngroup.com/articles/progressive-disclosure/), and using motion sparingly for comprehension rather than entertainment ([NN/g animation guidance](https://www.nngroup.com/articles/animation-purpose-ux/)). The motion preference follows [W3C guidance](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html).

Follow-up verification: preview build passed; all four previews rendered, no play controls remained, the enquiry CTA prefills its message, and the 375px mobile layout had no horizontal overflow. Reduced-motion mode left every preview visible without transforms.

## Reviews and client-logo section follow-up

The post-hero logo strip is now part of the reviews section, after a full-width review ticker. There is no summary card or edge fade. Review and logo tracks use the same direction and measured pixels-per-second speed, and keep moving when hovered or focused; they pause when the section is offscreen. Repeated groups are hidden from assistive technology. Reduced-motion users can scroll either row manually.

The existing opaque logo PNGs remain unchanged. Transparent monochrome derivatives remove their white backgrounds; HDFC’s solid color panel is also removed so it does not become a grey rectangle. Review titles, ratings, and relative times remain absent unless those fields contain real data. No aggregate rating or Trustpilot profile is shown.

Follow-up verification: preview build passed; no horizontal page overflow at 375, 768, 1440, or 1920 CSS pixels; both tickers continued moving on hover; reduced-motion mode stopped both tracks and allowed manual scrolling. The contact photo shows Richard's face at mobile and desktop sizes. The skills appear as structured cards with a one-time entrance animation; What I bring stays visible in normal scrolling. The dark theme uses a blue-black gradient and the existing Mona Sans family at a slightly tighter base scale.
