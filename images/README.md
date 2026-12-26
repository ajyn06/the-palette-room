# Your pictures

JPG, PNG and WebP work. Big photos are shrunk for the web automatically, and your originals stay as they are.

- `gallery/`: every photo here shows on the Gallery page. Most are also used once elsewhere on the site.
- `classes/`: one photo for each class.
- `logo.png` (footer), `logo-wide.png` (header, gift card) and `icon.png` (browser tab) were cut from your logo in `gallery`.

To swap a picture, save the new one under the same name. If you rename a file, change its name in `src/shop.ts`
(classes, products) or in the page file under `src/pages/` as well.

If you replace `gallery/im2` with a different photo, the clickable pans on the home page need moving:
see the top of `src/pages/Home.tsx`.
