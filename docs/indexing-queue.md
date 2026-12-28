# Indexing queue, buggiesforsale.com.au (priority order)

Rule: T/C pages with highest volume first. Request Google (GSC URL Inspection > Request indexing, about 10/day, stop on "Quota Exceeded") AND Bing (Webmaster Tools Submit URLs, 100/day) AND IndexNow (POST api.indexnow.org, key bfs-indexnow-key-2026). Tick a URL only after Google confirms "Indexing requested".

## Queue 1: the 10 posts published 2026-11-29 (highest volume first)
- [x] /blog/atv-sales-melbourne/ (210)
- [x] /blog/atv-for-sale-nsw/ (140)
- [x] /blog/golf-carts-for-sale-sydney/ (110)
- [x] /blog/golf-carts-for-sale-gold-coast/ (110)
- [x] /blog/golf-carts-for-sale-victoria/ (110)
- [x] /blog/quad-bikes-for-sale-qld/ (110)
- [x] /blog/utv-for-sale-sydney/ (90)
- [x] /blog/utv-for-sale-qld/ (70)
- [x] /blog/utv-for-sale-victoria/ (70)
- [x] /blog/quad-bikes-adelaide-for-sale/ (70)

Run log:
- 2026-12-05: all 10 Queue 1 URLs live (200) and sent to IndexNow (200). Google and Bing NOT requested: Search Console and Bing Webmaster Tools were signed out in the built-in browser. Nothing ticked.
- 2026-12-06: GSC and Bing Webmaster Tools still signed out in the built-in browser (both show the logged-out landing page). Google and Bing NOT requested. IndexNow re-sent for the 10 Queue 1 URLs (200). Nothing ticked.
- 2026-12-07: third run in a row with GSC and Bing Webmaster Tools signed out in the built-in browser. Google and Bing NOT requested. IndexNow re-sent for the 10 Queue 1 URLs (200). Nothing ticked. Owner needs to sign in to both in the pane.
- 2026-12-07 (owner asked, via Chrome; Search Console is Google account /u/1/): all 10 Queue 1 URLs confirmed "Indexing requested" in Google. Bing NOT submitted: URL quota 0 for the day (resets in about 6 hrs). IndexNow already sent today.
- 2026-12-08: GSC and Bing Webmaster Tools signed out in the built-in browser. Nothing requested in Google, nothing submitted to Bing (the 10 Queue 1 URLs are still not in Bing). Queue 2 and 3 not built, notifications not read. IndexNow re-sent for the 10 Queue 1 URLs (200).
- 2026-12-09: GSC signed out in the built-in browser (shows the logged-out landing page). Stopped per task rules. Queue 1 already fully ticked; Queue 2 and 3 cannot be built without GSC. Nothing requested, Bing and IndexNow not re-run (no new URLs).
- 2026-12-10: GSC still signed out in the built-in browser (logged-out landing page). Stopped per task rules. Queue 1 already fully ticked; Queue 2 and 3 cannot be built without GSC. Nothing requested, Bing and IndexNow not re-run.

- 2026-12-12 (scheduled run): GSC signed out in the built-in browser (logged-out landing page). Stopped per task rules. Nothing requested. Pending from 2026-12-11: electric-go-karts-melbourne, go-kart-dealers-melbourne.

## Queue 2: older blog posts shown "not indexed" in GSC (Pages report > Discovered/Crawled, currently not indexed)
Pull the list from GSC, rank by target keyword volume (data/keyword-report.json), append here.

## Queue 3: product, category and brand pages not indexed
Same method: GSC Pages report, highest-volume primary first.

## 2026-12-11 run (Chrome, GSC /u/1/ and Bing signed in)
- Bing URL Submission: 12 new blog URLs submitted (batches 1-3), "12 URLs submitted successfully", quota was 100.
- IndexNow: sent for all sitemap URLs after each push (HTTP 200).
- GSC "Request indexing" accepted: go-karts-for-sale-perth, utv-for-sale-brisbane, quad-bikes-for-sale-tasmania, go-kart-brisbane, go-karts-in-sydney, quad-bikes-perth, quad-bike-newcastle, electric-go-karts-adelaide. quad-bikes-sydney-for-sale already shows "URL is on Google".
- Quota Exceeded after that. Pending for next run (in this order): quad-bike-melbourne (unconfirmed), electric-go-karts-melbourne, go-kart-dealers-melbourne, then the 10 posts of 2026-11-29 queued above.

- 2026-12-11 (scheduled run, built-in pane, GSC signed in): quad-bike-melbourne already "URL is on Google" (indexed). electric-go-karts-melbourne: Request indexing hit "Quota Exceeded" (daily quota already used earlier today), stopped Google, not confirmed. Bing and IndexNow not re-run (already done today). Still pending: electric-go-karts-melbourne, go-kart-dealers-melbourne. GSC Overview: 461 indexed, 8 not indexed (Queue 2/3 not yet built).
- 2026-12-13 (scheduled run): GSC signed out in the built-in browser (logged-out landing page). Stopped per task rules. Nothing requested in Google, Bing not run. IndexNow sent for the 2 pending URLs. Pending: electric-go-karts-melbourne, go-kart-dealers-melbourne.

## 2026-12-13 run (Chrome, GSC /u/1/ signed in)
- Google "Indexing requested" confirmed: electric-go-karts-melbourne, go-kart-dealers-melbourne (both pending from 12-11, now done), used-electric-golf-buggy-for-sale, go-kart-purchase. childrens-side-by-side: dialog seen fading, very likely accepted.
- Unverified (screenshots failed, tab froze): e-go-kart, rzr-1000, farm-utv.
- Not requested yet: dune-buggy-sand, hunting-buggy. No Quota Exceeded seen.
- IndexNow sent for the 8 URLs below (HTTP 200). Bing not run (not signed in in the pane).
- GSC Pages report: 8 not indexed, all "Discovered - currently not indexed" (Queue 2):
  - [x] /blog/used-electric-golf-buggy-for-sale/
  - [x] /blog/go-kart-purchase/
  - [~] /blog/childrens-side-by-side/ (likely)
  - [ ] /blog/e-go-kart/ (unverified)
  - [ ] /blog/rzr-1000/ (unverified)
  - [ ] /blog/farm-utv/ (unverified)
  - [ ] /blog/dune-buggy-sand/
  - [ ] /blog/hunting-buggy/
- Notification bell not read.

- 2026-12-14 (scheduled run): GSC signed out in the built-in browser (logged-out landing page). Stopped per task rules. Nothing requested in Google, Bing not run. IndexNow re-sent for the 6 unticked Queue 2 URLs. Pending: e-go-kart, rzr-1000, farm-utv (unverified), dune-buggy-sand, hunting-buggy, childrens-side-by-side (likely).

- 2026-12-15 (scheduled run): GSC signed out in the built-in browser (logged-out landing page). Stopped per task rules. Nothing requested in Google, Bing not run. IndexNow re-sent for the 6 unticked Queue 2 URLs. Pending unchanged.

- 2026-12-15 (owner asked, via Chrome): Queue 2 complete. Already "URL is on Google": e-go-kart, rzr-1000, hunting-buggy, childrens-side-by-side. "Indexing requested" confirmed: farm-utv, dune-buggy-sand. No Quota Exceeded. Bing not run.
  - [x] /blog/childrens-side-by-side/
  - [x] /blog/e-go-kart/
  - [x] /blog/rzr-1000/
  - [x] /blog/farm-utv/
  - [x] /blog/dune-buggy-sand/
  - [x] /blog/hunting-buggy/
- 2026-12-15: Bing Webmaster Tools (Chrome): the 8 Queue 2 URLs submitted, 'Success: 8 URLs submitted', quota left 92.

## Queue 1b: the 10 posts published 2026-12-14 (rank by volume when GSC is available)
- [x] /blog/drift-go-kart/
- [x] /blog/club-tempo/
- [x] /blog/remote-control-buggy/
- [x] /blog/trailmaster-cheetah-for-sale/
- [x] /blog/electric-go-kart-for-adults/
- [x] /blog/lithium-ion-golf-cart-batteries/
- [x] /blog/polaris-rzr-200/
- [x] /blog/polaris-ranger-utv/
- [x] /blog/offroad-go-kart/
- [x] /blog/48v-lithium-golf-cart-battery/

- 2026-12-16 (scheduled run): GSC and Bing Webmaster Tools both signed out in the built-in browser. Nothing requested in Google, nothing submitted to Bing. All 10 Queue 1b URLs live (200) and sent to IndexNow (200). Queue 3 not built, notifications not read.

- 2026-12-17 (scheduled run): GSC signed out in the built-in browser (logged-out landing page). Stopped per task rules. Nothing requested in Google, Bing not run. Queue 1b IndexNow re-sent (see result). Queue 3 not built, notifications not read.

- 2026-12-19 (scheduled run): GSC signed out in the built-in browser (logged-out landing page). Stopped per task rules. Nothing requested in Google, Bing not run. IndexNow re-sent for the 10 Queue 1b URLs. Queue 3 not built, notifications not read.
- 2026-12-19 (second scheduled run): GSC still signed out in the built-in browser. Stopped per task rules. Nothing requested; Bing and IndexNow not re-run (IndexNow already sent today). Queue 1b still unticked.

- 2026-12-20 (scheduled run): GSC signed out in the built-in browser (logged-out landing page). Stopped per task rules. Nothing requested in Google, Bing not run. IndexNow re-sent for the 10 Queue 1b URLs. Queue 1b still unticked.

- 2026-12-21 (scheduled run): GSC signed out in the built-in browser (logged-out landing page). Stopped per task rules. Nothing requested in Google, Bing not run. IndexNow re-sent for the 10 Queue 1b URLs. Queue 1b still unticked.

- 2026-12-22 (scheduled run): GSC signed out in the built-in browser (logged-out landing page). Stopped per task rules. Nothing requested in Google, Bing not run. IndexNow re-sent for the 10 Queue 1b URLs (200). Queue 1b still unticked.

- 2026-12-25 (scheduled run): GSC signed out in the built-in browser (logged-out landing page). Stopped per task rules. Nothing requested in Google, Bing not run. IndexNow re-sent for the 10 Queue 1b URLs (200). Queue 1b still unticked.

- 2026-12-25 (second run, Chrome, GSC /u/1/ signed in): inspected /blog/drift-go-kart/ = "URL is not on Google" (Discovered - currently not indexed). Request indexing clicked, dialog showed "Submitting request" then closed; "Indexing requested" NOT seen, so not ticked. Chrome renderer kept timing out on input events, stopped Google there. Bing Webmaster Tools signed out in Chrome (redirects to /about), nothing submitted. IndexNow re-sent for the 10 Queue 1b URLs. No Quota Exceeded seen. Notification bell shows 12 messages, not read. Overview: 492 indexed pages.

- 2026-12-26 (scheduled run, Chrome, GSC /u/1/ signed in): all 10 Queue 1b URLs done in Google. 'Indexing requested' confirmed for drift-go-kart, remote-control-buggy, trailmaster-cheetah-for-sale, electric-go-kart-for-adults, lithium-ion-golf-cart-batteries, polaris-ranger-utv, offroad-go-kart, 48v-lithium-golf-cart-battery; already 'URL is on Google': club-tempo, polaris-rzr-200. No Quota Exceeded. Bing Webmaster Tools signed out in Chrome (redirects to /about), nothing submitted; the 10 Queue 1b URLs are still not in Bing. IndexNow sent for the 10 URLs (200). Notification bell (12 messages) not read. Queue 2 done, Queue 3 not built.

- 2026-12-27 (scheduled run, Chrome, GSC /u/1/ signed in): Pages report = 10 not indexed (all "Discovered - currently not indexed"): 8 are Queue 1b posts already requested 12-26 (report lag), 2 new. "Indexing requested" confirmed: /blog/atv-mechanical/ (90), /blog/atv-gold-coast/ (50). No Quota Exceeded. Bing Webmaster Tools signed out in Chrome (redirects to /about), nothing submitted; Queue 1b + these 2 URLs still not in Bing. IndexNow sent for 12 URLs (200). Notification bell (12 messages) not read. Queue 3: no product/category/brand pages in the not-indexed list, nothing to add.
  - [x] /blog/atv-mechanical/
  - [x] /blog/atv-gold-coast/

- 2026-12-28 (scheduled run, Chrome, GSC /u/1/ signed in): Queues 1, 1b and 2 all ticked. Pages report = 11 not indexed: 8 "Crawled - currently not indexed" (the Queue 1b posts requested 12-26, last crawled Dec 26, report lag), 2 "Discovered" (atv-gold-coast, atv-mechanical, requested 12-27), 1 "Blocked by robots.txt" (not inspected). No new URLs to request, nothing sent to Google today, no Quota Exceeded. Bing Webmaster Tools still signed out in Chrome (redirects to /about), nothing submitted; Queue 1b + atv-mechanical + atv-gold-coast still not in Bing. IndexNow sent for those 12 URLs (200). Notification bell now 13 messages, not read. Queue 3: nothing to add.
