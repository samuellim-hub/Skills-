# Singapore beauty / aesthetics / spa prospects

B2B outreach list for marketing **beauty B2C lists** (eFusion-style) to clinics, medical spas, facial spas, and wellness/beauty chains in Singapore.

## Files

| File | Description |
|------|-------------|
| `sg-beauty-aesthetics-spa-prospects-200.csv` | Master list (~208 unique brands) |
| `sg-beauty-priority-outreach.csv` | Priority slice (~60: High fit + rows with public emails) |

## Columns

`rank`, `business_name`, `category`, `segment_fit`, `website`, `phone`, `email`, `outlets_approx`, `notes`, `source`, `verified_status`

- **segment_fit**: `High` = multi-outlet / known list-buying aesthetic or beauty groups; `Medium-High` = strong clinic brands; `Medium` = single-site or weaker fit.
- **verified_status**: `partial` = at least one public contact field filled from a source; `name_only` = brand confirmed but contacts not yet found (do **not** invent).

## Sources

- [BTL Aesthetics Singapore service providers directory](https://btlaesthetics.sg/) (fetched provider page; brand-level dedupe of outlets)
- Official clinic / group websites and contact pages
- Editorial / directory roundups (e.g. Sassy Mama aesthetic clinic guides, Certified Aesthetic, BeautyInsider, TripAdvisor spa lists, Fresha listings)
- Jean Yip Group public marketing contacts

Contacts are **public business** enquiry / marketing / clinic inboxes and published landlines — **not** personal mobile numbers scraped from staff profiles.

## Snapshot (after rebuild)

- Total unique brands: **208**
- High fit: **26** | Medium-High: **35** | Medium: **147**
- With email: **104** | phone: **123** | website: **149**

## Next step

Enrich decision-maker titles in **Apollo** (or similar): Marketing Manager, Growth, Business Development, Clinic Manager, Operations — then personalize outreach around B2C beauty lead lists / appointment demand gen.

Do not treat `name_only` rows as email-ready; verify on the brand site first.
