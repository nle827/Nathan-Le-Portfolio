HOW TO ADD PHOTOS
1. Drop originals in the project's folder (images/shinsei/, images/cafe/, images/menacity/,
   images/trueline/) using the names below (jpg, png, tif, webp or avif; any extension
   works, just keep the name). Full-resolution camera exports are best.
2. Run:  npm run images        (or  npm run images:watch  to convert as you drop files)
3. Optimized files appear in the matching folder in images/web/ (images/web/shinsei/, ...).
   Commit and push those; the originals stay local. Link-preview cards (og-*.jpg) stay
   in images/web/ itself.

Any missing image falls back to a placeholder.
HEIC isn't supported: export iPhone photos as JPG first. Fuji RAF files: export as JPG.

MOBILE-SPECIFIC PHOTOS (optional, heroes only)
On phones, heroes fill a tall portrait screen, so a landscape photo gets cropped to a
narrow slice. The script crops automatically to the most detailed area, but for the best
result, add a vertical version named <name>-mobile.jpg next to it, e.g.
images/shinsei/shinsei-hero-mobile.jpg
(portrait, 2:3 or taller, at least 1200px wide).

nathan.jpg            Portrait for the intro card (vertical, 4:5), in images/ itself.
                      From images/_originals/DSCF7802.JPG: background blurred (using
                      nathan-cutout.jpg as the outline), reframed and lightly graded
                      (folders starting with _ are skipped by npm run images).
SHINSEI LINE, images/shinsei/ (each photo is named by its number in the gallery)
shinsei-hero.jpg            Homepage + page hero, horizontal 2400px+. The sword-draw still
                            for now; replace with the Standoff hero when it's final.
shinsei01.jpg               Static portrait in train light
shinsei03.jpg               Cinder block, Dakila
shinsei04.jpg               Cinder block, Mitsuki
shinsei05.jpg               Cinder block, close
shinsei06.jpg               Real Shadow, Dakila
shinsei07.jpg               Real Shadow, Mitsuki
shinsei10.jpg               E-commerce front
shinsei11.jpg               E-commerce details, hand in pocket
shinsei12.jpg               Belt and buttons detail
(02, 08 and 09 are videos, listed below.)

Shinsei videos: put the original exports in video/shinsei/ and ask Claude to encode them
into video/web/shinsei/ (there is no automatic script for video). Names the page expects:
  shinsei-film        Horizontal campaign film (with sound, plays on click)
  shinsei-cinderwalk  Cinder block walk           from "cinderwalk final.mp4"
  shinsei-shadow      Studio edit (b&w)           from "REAL SHADOW T1.mov"
  shinsei-turn        Turn, coat-open movement    from "COAT TURN SHORT.mp4"
Any slot without its file shows a placeholder until the file is added.
LANTERN HOUSE, images/cafe/ (all generated from the live code in /lantern; nothing to drop in by hand)
cafe-hero, cafe-site, cafe-web-*      Site screenshots         npm run capture:lantern
cafe-board-*, cafe-brand-*           Design file frames       npm run capture:lantern:board
Then run  npm run images. The walkthrough video (cafe-walkthrough) is made from frames:
ask Claude to regenerate it, or see scripts/capture-lantern.mjs.
trueline-*           images/trueline/. Trueline screenshots. Generated from the running app; already in place.
MENACITY, images/menacity/ (video originals in video/menacity/)
menacity-hero.jpg     Menacity hero (horizontal)
menacity-01.jpg       Lookbook (4:5)
menacity-02.jpg       Product detail (4:5)
menacity-site.jpg     Old store screenshot (16:9)
