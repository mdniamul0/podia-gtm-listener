# Podia GTM Event Listener

**Free Google Tag Manager listener that pushes one `podia_purchase` event to the dataLayer when someone buys a Podia course, download, coaching session, community plan or membership.**

![Podia GTM Event Listener](docs/banner.png)

Full guide, videos and the advanced version: **https://mdniamul.com/gtm-event-listeners/podia-gtm-listener/**

Use it for Podia tracking in GA4, Google Ads conversions and Meta Pixel purchases. It uses Podia's own JavaScript tracking API: the `podia:checkout:purchase` event and the `Podia.Conversion` object on the checkout thank-you page. Podia's tracking API and custom code need a plan with custom code (Mover or Shaker today).

## What it pushes

```js
window.dataLayer.push({
  event: 'podia_purchase',
  order_id: '7804512',          // Podia order ID, use it as the transaction ID
  product_id: '1183420',        // Podia product ID
  product_name: 'Design for Developers',
  page_path: '/thanks/design-for-developers'
});
```

## Built-in safety checks

- Runs once even if the code is added twice.
- Ignores empty or broken events that carry no Podia order ID.
- Podia's event and the thank-you page both report a sale, but each order ID is pushed once.
- A refresh of the thank-you page does not count the sale again (in the same browser tab).
- Product details are only read from `Podia.Conversion` on the thank-you page.

## Install (6 steps)

1. Copy the code from `podia-gtm-listener.html`.
2. In Podia go to Settings → Analytics → Third-party code and paste it in the **Website tracking code** box, above your GTM code. Or add it in GTM as a Custom HTML tag on All Pages (use one place, not both).
3. Save. Check your Podia plan allows custom code.
4. In GTM create a Custom Event trigger `CE - podia_purchase` with event name `podia_purchase`.
5. Add that trigger to your GA4 purchase, Google Ads conversion and Meta Purchase tags. Use `order_id` as the transaction ID.
6. Buy a free or 100% discount product in GTM Preview, check the event shows up once, then publish.

**Good to know:** Podia adds custom code before the closing `</body>` tag and says it does not officially support Google Tag Manager. GTM loaded there normally still runs, so always test in Preview. Podia's code does not run inside the logged-in customer Home Feed. If you connected your Meta Pixel inside Podia, do not add a second browser Purchase tag.

## Files

| File | What it is |
|---|---|
| `podia-gtm-listener.html` | The listener, ready for Podia's Website tracking code box or a GTM Custom HTML tag |
| `podia-gtm-listener.js` | The same code without `<script>` tags |
| `examples/sample-datalayer-output.json` | What the push looks like |
| `docs/banner.png` | Banner |

## Videos

- Install the free code: https://mdniamul.com/gtm-event-listeners/podia-gtm-listener/#install-video
- What the advanced code collects: https://mdniamul.com/gtm-event-listeners/podia-gtm-listener/#advanced

## Advanced version

The advanced listener adds:

- Sale value, currency, value in cents, product type and a free product flag
- Two more events: `podia_checkout_start` and `podia_signup`
- Podia customer ID, email, first and last name, account date and logged-in status
- Podia's own event ID (order ID or customer ID) for Meta and TikTok deduplication
- SHA-256 hashed email, phone, name, city, state, zip and country for Google Ads Enhanced Conversions and Meta CAPI
- UTM source, medium and campaign, plus ad click IDs (gclid, gbraid, wbraid, fbclid, ttclid, msclkid, li_fat_id and more)
- Marketing cookies (_ga, _gcl_au, _fbp, _fbc, _uetsid, _ttp, hubspotutk and more)
- IP address and location with 3 providers, device and browser details, landing page and referrers
- `event_id` for deduplication, plus client_id, session_id and external_id
- One purchase per order for 2 days, consent check, a PDF setup guide and a GTM import file with 103 ready Data Layer Variables

Price on request. Message me on [WhatsApp](https://wa.me/8801776485758), [book a call](https://calendly.com/mdniamul), or see the full [GTM event listener library](https://mdniamul.com/gtm-event-listeners/).

## Troubleshooting

- **No event:** your Podia plan has no custom code, or the code is not saved in the Website tracking code box, or GTM does not load. Test in a private window, not while logged in as the creator.
- **Two events per sale:** the code is in Podia and in GTM at the same time, or an older Podia listener is still published.
- **See the raw data:** run this in the browser console, then buy a free product:
  ```js
  document.addEventListener('podia:checkout:purchase', function(e){ console.log('Podia purchase', e.detail); });
  ```
  On the thank-you page you can also run `console.log(window.Podia && window.Podia.Conversion)`.

## About

Made by **MD Niamul**, Conversion Tracking and Server-Side Tracking Specialist (GA4, GTM, sGTM, Stape Partner). Website: [mdniamul.com](https://mdniamul.com)

## License

MIT. See [LICENSE](LICENSE).
