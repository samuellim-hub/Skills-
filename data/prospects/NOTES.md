# Singapore B2B prospect lists (eFusion.AI)

Internal B2B outreach lists for marketing **beauty / lifestyle / wealth-adjacent B2C consumer lists** to Singapore businesses. Brand/HQ deduped (not every outlet or salesperson). Public business contacts only — never invent emails/phones; `name_only` is OK until verified on the brand site.

## Files

| File | Category | Approx size |
|------|----------|-------------|
| `sg-beauty-aesthetics-spa-prospects-200.csv` | Aesthetic clinics, medispas, facial spas, wellness/beauty chains | ~208 |
| `sg-beauty-priority-outreach.csv` | Beauty priority slice | ~60 |
| `sg-ifa-insurance-prospects.csv` | MAS licensed FA firms, insurers (agency channel), insurance brokers, insurtech | ~129 |
| `sg-ifa-insurance-priority-outreach.csv` | IFA / insurance priority | ~55 |
| `sg-property-agency-prospects.csv` | CEA estate agencies, consultancies, proptech | ~105 |
| `sg-property-agency-priority-outreach.csv` | Property priority | ~55 |
| `sg-b2c-brand-prospects.csv` | F&B, education, fitness, dental/optical, wedding, baby, fashion/retail, ecommerce, wellness | ~160 |
| `sg-b2c-brand-priority-outreach.csv` | Other B2C priority | ~55 |
| `rebuild_prospects.py` | Beauty list rebuild helper (legacy) | — |
| `build_b2b_lists.py` | IFA / property / B2C builder | — |

## Columns

`rank`, `business_name`, `category`, `segment_fit`, `website`, `phone`, `email`, `outlets_approx`, `notes`, `source`, `verified_status`

- **segment_fit**: `High` / `Medium-High` / `Medium` — likelihood the brand buys B2C consumer lead lists (appointment, membership, policy, property enquiry, retail CRM).
- **verified_status**: `partial` = at least one public contact field from a source; `name_only` = brand confirmed, contacts not yet found.

## Category notes

### 1. Beauty / aesthetics / spa
- Multi-outlet aesthetic groups, medispas, facial spas, hair/wellness chains.
- Sources: BTL Aesthetics SG provider directory, official clinic sites, editorial roundups.
- Sell: beauty appointment / clinic-intent B2C lists.

### 2. IFA / insurance
- **Company/HQ rows only** — not individual FARs or tied agents.
- Core: all **71 MAS Licensed Financial Advisers** from the [MAS Financial Institutions Directory](https://eservices.mas.gov.sg/fid/institution?category=Licensed+Financial+Adviser&sector=Financial+Advisory) (phones/websites from FID; emails only when published on firm sites).
- Plus: major life insurers’ agency channels, [AFAS](https://www.afas.org.sg/membershiptype/firmsmembershiplist/) firm members, [SIBA](https://www.siba.sg/membership/) brokers, fee-only/exempt names (e.g. Providend), consumer insurtech/comparison brands.
- Sell: wealth, protection, retirement, lifestyle-adjacent consumer lists to FA firm / agency marketing desks.

### 3. Property agents
- CEA-registered **agencies** (PropNex, ERA, Huttons, OrangeTee, SRI, mid-tier) + proptech (Ohmyhome, Propseller, 99.co, PropertyGuru).
- Sources: [CEA industry statistics](https://www.cea.gov.sg/about-cea/newsroom-publications/industry-statistics/) top agencies; [PropKaki](https://www.propkaki.com/property-agency-finder) deal/agent rankings; official sites.
- Sell: homebuyer / seller / mortgage-adjacent / lifestyle move lists to agency marketing or proptech growth teams.

### 4. Other B2C brands
- Starter set across F&B chains, tuition/enrichment, fitness, dental/optical, wedding, baby/maternity, fashion/jewellery, H&B retail, ecommerce, TCM/wellness, digital insurers.
- Real public brands only; weak/unverified placeholders omitted.
- Sell: beauty & lifestyle lists where verticals overlap (H&B, wellness, family, wedding, retail CRM).

## Usage

1. Start with each category’s **priority-outreach** CSV (High fit + rows with public email/phone).
2. Do not email `name_only` rows until you confirm a public enquiry inbox on the brand site.
3. Personalize by vertical: beauty appointments → clinics; wealth leads → FA/insurers; movers/homebuyers → agencies; membership/CRM → fitness, tuition, retail.

## Next step (Apollo enrich)

Enrich decision-maker titles in **Apollo** (or similar) once authenticated:

- Beauty: Marketing Manager, Growth, Clinic Manager, Business Development  
- IFA/insurance: Marketing, Recruitment / Agency Development, Partnerships, BD  
- Property: Marketing, Digital Marketing, Agent Recruitment, Partnerships  
- Other B2C: CRM / Loyalty, Performance Marketing, Growth, Brand Marketing  

Then personalize outreach around the matching B2C list product (beauty, lifestyle, wealth-adjacent). Skip inventing contacts; use Apollo only to append verified people on top of these brand rows.

## Snapshot (this branch)

Run a quick count after regenerating:

```bash
python3 - <<'PY'
import csv
from pathlib import Path
for p in sorted(Path('data/prospects').glob('sg-*-prospects*.csv')):
    if 'priority' in p.name: continue
    rows=list(csv.DictReader(p.open()))
    print(p.name, len(rows),
          'High', sum(1 for r in rows if r['segment_fit']=='High'),
          'email', sum(1 for r in rows if r.get('email','').strip()),
          'phone', sum(1 for r in rows if r.get('phone','').strip()))
PY
```
