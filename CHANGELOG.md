# Changelog

## v1.0.0 (2026-12-18)
- First release.
- Listens to Podia's `podia:checkout:purchase` event and reads `Podia.Conversion` on the thank-you page, then pushes one `podia_purchase` event with order_id, product_id, product_name and page_path.
- Run-once guard, junk event check, one push per order (a thank-you page refresh does not count it again).
