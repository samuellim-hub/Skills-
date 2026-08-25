#!/usr/bin/env python3
"""Rebuild SG beauty/aesthetics/spa prospect CSVs from existing list + BTL fetch + verified public contacts."""

from __future__ import annotations

import csv
import re
from pathlib import Path

ROOT = Path("/workspace/data/prospects")
BTL_PATH = Path(
    "/home/ubuntu/.cursor/projects/workspace/agent-tools/c975a1fc-b16d-455a-9edb-297dce28fb7f.txt"
)
MAIN_OUT = ROOT / "sg-beauty-aesthetics-spa-prospects-200.csv"
PRIORITY_OUT = ROOT / "sg-beauty-priority-outreach.csv"
NOTES_OUT = ROOT / "NOTES.md"

COLS = [
    "rank",
    "business_name",
    "category",
    "segment_fit",
    "website",
    "phone",
    "email",
    "outlets_approx",
    "notes",
    "source",
    "verified_status",
]


def norm_key(name: str) -> str:
    s = name.lower()
    s = re.sub(r"\(.*?\)", " ", s)
    s = s.replace("&", " and ").replace("•", " ").replace("®️", " ")
    s = re.sub(r"[^a-z0-9]+", " ", s)
    drop = {
        "pte",
        "ltd",
        "singapore",
        "sg",
        "the",
        "by",
        "dr",
        "branch",
        "paragon",
        "orchard",
        "suntec",
        "city",
        "connexion",
        "marine",
        "parade",
        "novena",
        "scotts",
        "bedok",
        "serangoon",
        "toa",
        "payoh",
        "singpost",
        "bidadari",
        "woodleigh",
        "bukit",
        "panjang",
        "z",
    }
    tokens = [t for t in s.split() if t not in drop]
    s = " ".join(tokens)
    # Canonical merges for known duplicate brands
    aliases = [
        (r"^sl aesthetic clinic( / sl aesthetic group)?$", "sl aesthetic clinic"),
        (r"^sl aesthetic clinic sl aesthetic group$", "sl aesthetic clinic"),
        (r"^sl aesthetic group$", "sl aesthetic clinic"),
        (r"^ageless medical( / medi aesthetics)?$", "ageless medical"),
        (r"^ageless medi aesthetics$", "ageless medical"),
        (r"^calvin chan aesthetic( and)? laser clinic$", "calvin chan aesthetic and laser clinic"),
        (r"^dr\.? steven ang aesthetic and family clinic$", "dr steven ang aesthetic and family clinic"),
        (r"^eileen tan skin(,)? laser and hair transplant clinic$", "eileen tan skin laser and hair transplant clinic"),
        (r"^specialist skin clinic( and associates)?$", "specialist skin clinic"),
        (r"^(the )?clifford clinic$", "the clifford clinic"),
        (r"^zion aesthetic(s)? clinic$", "zion aesthetics clinic"),
        (r"^cambridge medical group.*medical aesthetics$", "cambridge medical group medical aesthetics"),
        (r"^dr\.? cindy.?s? medical aesthetics.*$", "dr cindy medical aesthetics"),
        (r"^vidaskin.*$", "vidaskin medical aesthetic clinic"),
        (r"^orchard clinic.*$", "orchard clinic"),
        (r"^2 shy beauty.*$", "2 shy beauty"),
        (r"^a\.?m aesthetics.*$", "am aesthetics"),
        (r"^clearsk.*$", "clearsk aesthetics"),
        (r"^healthsprings.*$", "healthsprings aesthetics"),
        (r"^bmf clinic$", "bmf the aesthetics people"),
        (r"^bellezza aesthetics$", "bellezza aesthetics"),
        (r"^mh plastic surgery.*$", "mh plastic surgery"),
        (r"^ll cheong skin and laser clinic.*$", "ll cheong skin and laser clinic"),
        (r"^trinity medical centre.*$", "trinity aesthetics"),
        (r"^the aivee clinic.*$", "the aivee clinic"),
        (r"^sw1 clinic.*$", "sw1 clinic"),
        (r"^ids aesthetics.*$", "ids aesthetics"),
        (r"^v medical aesthetics.*$", "v medical aesthetics group"),
        (r"^mode medical clinic$", "mode medical clinic"),
        (r"^mode aesthetics$", "mode aesthetics"),
    ]
    for pat, repl in aliases:
        if re.match(pat, s):
            return repl
    return s


def fmt_phone(raw: str) -> str:
    if not raw:
        return ""
    digits = re.sub(r"\D", "", raw)
    if digits.startswith("65") and len(digits) >= 10:
        local = digits[2:10]
        return f"+65 {local[:4]} {local[4:]}"
    if len(digits) == 8:
        return f"+65 {digits[:4]} {digits[4:]}"
    return raw.strip()


def parse_btl(path: Path) -> dict[str, dict]:
    text = path.read_text(encoding="utf-8", errors="ignore")
    parts = re.split(r"\n## ", text)
    brands: dict[str, dict] = {}
    for i, part in enumerate(parts):
        if i == 0:
            continue
        lines = part.strip().splitlines()
        if not lines:
            continue
        name = lines[0].strip()
        body = "\n".join(lines[1:])
        brand = re.sub(r"\s*\([^)]*\)\s*$", "", name).strip()
        brand = re.sub(
            r"\s+(Serangoon|Bedok|Singpost|Toa Payoh|Novena|Scotts|Orchard|"
            r"Parkway Parade|Bidadari/?Woodleigh|Bukit Panjang|Marine Parade|"
            r"Connexion|z)\s*$",
            "",
            brand,
            flags=re.I,
        ).strip(" z®️")
        phones = [fmt_phone(p) for p in re.findall(r"\(65\)\s*[\d\s]+", body)]
        emails = re.findall(r"[\w.+\-]+@[\w.\-]+\.\w+", body)
        urls = re.findall(r"https?://[^\s)]+", body)
        key = norm_key(brand)
        rec = brands.setdefault(
            key,
            {
                "name": brand,
                "phones": [],
                "emails": [],
                "urls": [],
                "outlets": 0,
            },
        )
        rec["outlets"] += 1
        for p in phones:
            if p and p not in rec["phones"]:
                rec["phones"].append(p)
        for e in emails:
            if e and e not in rec["emails"]:
                rec["emails"].append(e)
        for u in urls:
            u = u.rstrip("/")
            if u and u not in rec["urls"]:
                rec["urls"].append(u)
    return brands


def better_name(a: str, b: str) -> str:
    # Prefer shorter clean brand names without outlet suffixes / long legal fluff
    score = lambda n: (
        0 if re.search(r"\b(Pte|Ltd|Branch|Paragon|Orchard Branch)\b", n) else 1,
        -len(n),
    )
    return a if score(a) >= score(b) else b


def merge_row(base: dict, upd: dict) -> dict:
    out = dict(base)
    for k in ("website", "phone", "email", "notes", "source", "category", "segment_fit", "verified_status"):
        if not str(out.get(k, "")).strip() and str(upd.get(k, "")).strip():
            out[k] = upd[k]
    # Prefer filling empties; also upgrade email/phone/website if existing empty
    for k in ("website", "phone", "email"):
        if not str(out.get(k, "")).strip() and str(upd.get(k, "")).strip():
            out[k] = upd[k]
    # outlets: take max numeric-ish
    try:
        oa = int(str(out.get("outlets_approx") or 0) or 0)
        ub = int(str(upd.get("outlets_approx") or 0) or 0)
        out["outlets_approx"] = max(oa, ub) or out.get("outlets_approx") or ""
    except ValueError:
        pass
    if upd.get("business_name"):
        out["business_name"] = better_name(out.get("business_name", ""), upd["business_name"])
    # notes append source if enriched
    if upd.get("_enriched") and out.get("email") and "BTL" not in (out.get("source") or ""):
        src = out.get("source") or ""
        if "BTL" not in src:
            out["source"] = (src + " / BTL").strip(" /") if src else "BTL Aesthetics SG providers"
    return out


# Manual public-business enrichments (verified via official pages / directories; not personal mobiles)
MANUAL_ENRICH = {
    "estheclinic singapore": {
        "email": "enquiry@estheclinic.com.sg",
        "phone": "+65 8809 4706",
        "website": "https://estheclinic.com.sg",
        "notes": "Multi-outlet French facial/aesthetic clinics; public enquiry email",
        "source": "Official site",
        "verified_status": "partial",
        "outlets_approx": 5,
        "segment_fit": "High",
    },
    "jean yip group": {
        "email": "marketing@jeanyipgroup.com",
        "phone": "+65 6846 2285",
        "website": "https://jeanyipgroup.com",
        "notes": "HQ marketing enquiry; multi-brand beauty/hair/facial chain",
        "source": "Official site / Jean Yip offers",
        "verified_status": "partial",
        "outlets_approx": 60,
        "segment_fit": "High",
        "category": "Beauty / spa / hair group",
    },
    "natureland": {
        "email": "info@natureland.com.sg",
        "phone": "+65 6788 6780",
        "website": "https://www.natureland.com.sg",
        "notes": "Natureland Spa Premium; public info email",
        "source": "Official contact page",
        "verified_status": "partial",
        "segment_fit": "High",
    },
    "skinlab the medical spa": {
        "email": "contact@skinlabmedspa.com",
        "phone": "+65 6235 3246",
        "website": "https://skinlabmedspa.com",
        "notes": "Medical spa chain; public contact email",
        "source": "Public directories / Facebook",
        "verified_status": "partial",
        "segment_fit": "High",
    },
    "mode medical clinic": {
        "website": "https://modemedical.sg",
        "notes": "MODE Medical; verify marketing contacts",
        "source": "Official site",
        "verified_status": "name_only",
        "segment_fit": "Medium-High",
    },
    "mode aesthetics": {
        "website": "https://modeaesthetics.sg",
        "notes": "Related MODE brand; verify contacts",
        "source": "Official site",
        "verified_status": "name_only",
        "segment_fit": "Medium-High",
    },
    "elements wellness group": {
        "email": "ask@elements.com.sg",
        "phone": "+65 6737 3772",
        "website": "https://elementswellnessgroup.com",
        "segment_fit": "High",
    },
    "astria medical aesthetics": {
        "email": "enquiries@astria.com.sg",
        "phone": "+65 8113 6578",
        "website": "https://www.astria.com.sg",
        "notes": "Public enquiries@ from official site",
        "source": "Official site / Sassy Mama",
        "verified_status": "partial",
        "segment_fit": "Medium-High",
    },
    "mirage aesthetic": {
        "email": "customersupport@mirageaesthetic.com",
        "phone": "+65 6797 2100",
        "website": "https://www.mirageaesthetic.com",
        "notes": "Multi-outlet; public customersupport@",
        "source": "Official contact page",
        "verified_status": "partial",
        "segment_fit": "High",
    },
    "healthsprings aesthetics": {
        "email": "aesthetics@healthsprings.com.sg",
        "phone": "+65 9088 8775",
        "website": "https://www.healthspringsaesthetics.com.sg",
        "notes": "Public aesthetics@ inbox",
        "source": "Official site / BTL",
        "verified_status": "partial",
        "segment_fit": "High",
    },
    "kenko wellness spa": {
        "email": "info@kenko.com.sg",
        "phone": "+65 6737 0010",
        "website": "https://kenko.com.sg",
        "notes": "Public info@ from site",
        "source": "Official site",
        "verified_status": "partial",
        "segment_fit": "High",
    },
    "only aesthetics": {
        "email": "hello@onlyaesthetics.sg",
        "phone": "+65 6223 4434",
        "website": "https://www.onlyaesthetics.sg",
        "notes": "Multi-outlet ONLY Clinic group",
        "source": "Official site",
        "verified_status": "partial",
        "segment_fit": "High",
    },
    "v medical aesthetics group": {
        "email": "enquiry@vaestheticsclinic.com.sg",
        "phone": "",
        "website": "https://www.vaestheticsclinic.com.sg",
        "notes": "Large multi-outlet chain; public enquiry@",
        "source": "Official site",
        "verified_status": "partial",
        "segment_fit": "High",
        "outlets_approx": 21,
    },
    "sl aesthetic clinic": {
        "email": "contact@slclinic.com.sg",
        "website": "https://slclinic.com.sg",
        "notes": "10-outlet group; public contact@",
        "source": "Official contact page / BTL",
        "verified_status": "partial",
        "segment_fit": "High",
        "outlets_approx": 10,
    },
    "spa esprit group": {
        "email": "info@spaesprit.com",
        "website": "https://www.spaespritgroup.com",
        "notes": "Holding co; brand sites + info@spaesprit.com",
        "source": "Spa Esprit site",
        "verified_status": "partial",
        "segment_fit": "High",
    },
    "asterspring osim": {
        "email": "customerservice@asterspring.com",
        "website": "https://www.asterspring.com",
        "notes": "Facial spa chain; public customerservice@",
        "source": "Official site",
        "verified_status": "partial",
        "segment_fit": "High",
    },
    "cienna aesthetics": {
        "phone": "+65 6518 4826",
        "website": "https://www.ciennaaesthetics.com.sg",
        "source": "Sassy Mama",
        "verified_status": "partial",
        "segment_fit": "Medium-High",
    },
    "emberwood aesthetics": {
        "phone": "+65 8029 7713",
        "website": "https://www.emberwoodaesthetics.com",
        "source": "Sassy Mama",
        "verified_status": "partial",
        "segment_fit": "Medium-High",
    },
    "in eternity clinic": {
        "phone": "+65 8815 3008",
        "website": "https://www.ineternityclinic.com",
        "source": "Sassy Mama",
        "verified_status": "partial",
        "segment_fit": "Medium-High",
    },
    "mirae medical aesthetics": {
        "phone": "+65 8971 3116",
        "website": "https://www.miraeaesthetics.sg",
        "source": "Sassy Mama",
        "verified_status": "partial",
        "segment_fit": "Medium-High",
    },
    "ensoul medical clinic": {
        "email": "info@ensoulclinic.com",
        "website": "https://www.ensoulclinic.com",
        "source": "Official site / Sassy Mama",
        "verified_status": "partial",
        "segment_fit": "Medium-High",
    },
    "illumia medical": {
        "email": "im@klhealth.sg",
        "website": "https://www.illumiamedical.com",
        "source": "Official site",
        "verified_status": "partial",
        "segment_fit": "Medium-High",
    },
    "edwin lim medical aesthetic clinic": {
        "email": "hello@edwinlimclinic.sg",
        "website": "https://edwinlimclinic.sg",
        "notes": "Public hello@ from site",
        "source": "Official site",
        "verified_status": "partial",
        "segment_fit": "Medium-High",
        "outlets_approx": 2,
    },
    "m aesthetic clinic": {
        "email": "enquiry@m-aesthetic.com.sg",
        "website": "https://www.m-aesthetic.com.sg",
        "source": "Official site",
        "verified_status": "partial",
        "segment_fit": "Medium-High",
    },
    "svenson hair centres": {
        "email": "enquiry@svensonhair.com.sg",
        "website": "https://www.svenson.com.sg",
        "source": "Official site",
        "verified_status": "partial",
        "segment_fit": "Medium-High",
    },
    "truglowaesthetics": {},  # placeholder skip
}

# Additional real brands to reach ~200 unique (name_only OK if contacts unknown)
NEW_BRANDS = [
    {
        "business_name": "Veritas Medical Aesthetics",
        "category": "Aesthetic clinic",
        "segment_fit": "Medium-High",
        "website": "https://veritas.com.sg",
        "phone": "+65 6283 3885",
        "email": "ask@veritas.com.sg",
        "outlets_approx": 1,
        "notes": "Capitol Singapore; public ask@ email from directory",
        "source": "Official / Express Business Directory",
        "verified_status": "partial",
    },
    {
        "business_name": "Amaris B. Clinic",
        "category": "Aesthetic / body sculpting clinic",
        "segment_fit": "Medium-High",
        "website": "https://www.amaris-b.com",
        "phone": "+65 6536 4211",
        "email": "",
        "outlets_approx": 1,
        "notes": "Dr Ivan Puah; Arab Street. Email not confirmed publicly — phone listed on site",
        "source": "Official site",
        "verified_status": "partial",
    },
    {
        "business_name": "Kowayo Aesthetic Clinic",
        "category": "Aesthetic clinic / medispa",
        "segment_fit": "Medium-High",
        "website": "https://kowayo.com",
        "phone": "+65 6884 4280",
        "email": "clinic@kowayo.com",
        "outlets_approx": 1,
        "notes": "Est. 2014; public clinic@ from site",
        "source": "Official site",
        "verified_status": "partial",
    },
    {
        "business_name": "Dream Aesthetics & Plastic Surgery",
        "category": "Plastic surgery / aesthetics",
        "segment_fit": "Medium-High",
        "website": "https://www.dreamplasticsurgery.com",
        "phone": "+65 6871 8888",
        "email": "info@dreamplasticsurgery.com",
        "outlets_approx": 1,
        "notes": "Paragon; public info@ email",
        "source": "Public directory / official",
        "verified_status": "partial",
    },
    {
        "business_name": "Allure Plastic Surgery",
        "category": "Plastic surgery / aesthetics",
        "segment_fit": "Medium-High",
        "website": "https://www.allureplasticsurgery.sg",
        "phone": "+65 6734 9988",
        "email": "info@allureplasticsurgery.sg",
        "outlets_approx": 1,
        "notes": "Wisma Atria; public info@ from contact page",
        "source": "Official contact page",
        "verified_status": "partial",
    },
    {
        "business_name": "SENZE Boutique Spa (Senze Salus)",
        "category": "Facial spa",
        "segment_fit": "High",
        "website": "https://www.senzesalus.com",
        "phone": "",
        "email": "",
        "outlets_approx": 1,
        "notes": "Formerly SK-II Boutique Spa; flagship facial spa — verify BD contacts",
        "source": "Official site",
        "verified_status": "name_only",
    },
    {
        "business_name": "Chrysalis Spa",
        "category": "Facial spa / wellness",
        "segment_fit": "Medium-High",
        "website": "https://chrysalis.com.sg",
        "phone": "+65 6481 9270",
        "email": "",
        "outlets_approx": 3,
        "notes": "AMK Hub / Jurong Point / Centrepoint facial spa chain",
        "source": "Official site",
        "verified_status": "partial",
    },
    {
        "business_name": "Cheryl W",
        "category": "Beauty / facial chain (Jean Yip)",
        "segment_fit": "High",
        "website": "https://jeanyipgroup.com",
        "phone": "",
        "email": "marketing@jeanyipgroup.com",
        "outlets_approx": 10,
        "notes": "Jean Yip Group brand; route via JY marketing",
        "source": "Jean Yip Group",
        "verified_status": "partial",
    },
    {
        "business_name": "Joyre Medispa / Joyre TCMedi Spa",
        "category": "Medispa / aesthetic spa chain",
        "segment_fit": "High",
        "website": "https://www.joyre.com.sg",
        "phone": "",
        "email": "",
        "outlets_approx": 5,
        "notes": "Multi-outlet medispa; verify HQ marketing contacts",
        "source": "Fresha / public listings",
        "verified_status": "name_only",
    },
    {
        "business_name": "Bioskin",
        "category": "Facial / body beauty chain",
        "segment_fit": "Medium-High",
        "website": "https://www.bioskin.com.sg",
        "phone": "",
        "email": "",
        "outlets_approx": 5,
        "notes": "Face/body/scalp treatment chain; verify contacts",
        "source": "Public listings",
        "verified_status": "name_only",
    },
    {
        "business_name": "Willow Stream Spa (Fairmont Singapore)",
        "category": "Hotel spa",
        "segment_fit": "Medium",
        "website": "https://www.fairmont.com/en/hotels/singapore/fairmont-singapore/wellness/spa.html",
        "phone": "+65 6339 7777",
        "email": "",
        "outlets_approx": 1,
        "notes": "Hotel spa; B2B list buyers less likely than clinic chains",
        "source": "Fairmont Singapore",
        "verified_status": "partial",
    },
    {
        "business_name": "Mary Chia Wellness & Lifestyle",
        "category": "Beauty / wellness chain",
        "segment_fit": "High",
        "website": "https://www.marychia.com",
        "phone": "",
        "email": "",
        "outlets_approx": 10,
        "notes": "Listed beauty/wellness group; verify HQ contacts",
        "source": "Public listings",
        "verified_status": "name_only",
    },
    {
        "business_name": "AsterSpring (OSIM)",
        "category": "Facial spa chain",
        "segment_fit": "High",
        "website": "https://www.asterspring.com",
        "phone": "",
        "email": "customerservice@asterspring.com",
        "outlets_approx": 10,
        "notes": "Facial spa chain under OSIM; public customerservice@",
        "source": "Official site",
        "verified_status": "partial",
    },
    {
        "business_name": "Shakura Beauty",
        "category": "Facial / pigmentation beauty chain",
        "segment_fit": "Medium-High",
        "website": "https://www.shakura.com.sg",
        "phone": "",
        "email": "",
        "outlets_approx": 5,
        "notes": "Pigmentation-focused beauty centres; verify contacts",
        "source": "Public listings",
        "verified_status": "name_only",
    },
    {
        "business_name": "Yun Nam Hair Care",
        "category": "Hair / scalp treatment chain",
        "segment_fit": "Medium",
        "website": "https://www.yunnam.com",
        "phone": "",
        "email": "",
        "outlets_approx": 10,
        "notes": "Hair-loss / scalp chain; adjacent to beauty list buyers",
        "source": "Public listings",
        "verified_status": "name_only",
    },
    {
        "business_name": "IVI Aesthetic",
        "category": "Aesthetic clinic",
        "segment_fit": "Medium",
        "website": "",
        "phone": "",
        "email": "",
        "outlets_approx": 1,
        "notes": "Listed on Fresha (Jurong Point); verify website/contacts",
        "source": "Fresha",
        "verified_status": "name_only",
    },
    {
        "business_name": "Ucara Face Spa",
        "category": "Facial spa",
        "segment_fit": "Medium",
        "website": "",
        "phone": "",
        "email": "",
        "outlets_approx": 1,
        "notes": "Facial spa listed on Fresha; verify contacts",
        "source": "Fresha",
        "verified_status": "name_only",
    },
    {
        "business_name": "Adonis Beauty",
        "category": "Facial beauty salon",
        "segment_fit": "Medium",
        "website": "",
        "phone": "",
        "email": "",
        "outlets_approx": 1,
        "notes": "Facial treatment salon (Jurong); verify contacts",
        "source": "Fresha",
        "verified_status": "name_only",
    },
    {
        "business_name": "Face of Man",
        "category": "Men's facial spa",
        "segment_fit": "Medium",
        "website": "https://www.faceofman.com.sg",
        "phone": "",
        "email": "",
        "outlets_approx": 3,
        "notes": "Men's facial specialist; verify contacts",
        "source": "Public listings",
        "verified_status": "name_only",
    },
    {
        "business_name": "The Aesthetics Medical Clinic",
        "category": "Aesthetic clinic",
        "segment_fit": "Medium",
        "website": "",
        "phone": "",
        "email": "",
        "outlets_approx": 1,
        "notes": "Listed CSC Bukit Batok; verify website/contacts",
        "source": "Fresha",
        "verified_status": "name_only",
    },
    {
        "business_name": "Avone Beauty Secrets",
        "category": "Aesthetics / wellness centre",
        "segment_fit": "Medium",
        "website": "",
        "phone": "",
        "email": "",
        "outlets_approx": 1,
        "notes": "JEM listing; verify contacts",
        "source": "Fresha",
        "verified_status": "name_only",
    },
    {
        "business_name": "Cheongdam Facial (Ceongdam)",
        "category": "Korean facial spa",
        "segment_fit": "Medium",
        "website": "",
        "phone": "",
        "email": "",
        "outlets_approx": 1,
        "notes": "Korean facial at Jurong Point; verify brand contacts",
        "source": "Fresha",
        "verified_status": "name_only",
    },
    {
        "business_name": "Skingo",
        "category": "Skin / beauty clinic",
        "segment_fit": "Medium",
        "website": "",
        "phone": "",
        "email": "",
        "outlets_approx": 1,
        "notes": "Listed Jurong West; verify contacts",
        "source": "Fresha",
        "verified_status": "name_only",
    },
    {
        "business_name": "U Skin Aesthetic",
        "category": "Aesthetic clinic",
        "segment_fit": "Medium",
        "website": "",
        "phone": "",
        "email": "",
        "outlets_approx": 1,
        "notes": "Venture Drive listing; verify contacts",
        "source": "Fresha",
        "verified_status": "name_only",
    },
    {
        "business_name": "W Aesthetic Plastic Surgery",
        "category": "Plastic surgery / aesthetics",
        "segment_fit": "Medium-High",
        "website": "https://www.waesthetics.com",
        "phone": "+65 6570 2528",
        "email": "drwong@waesthetics.com",
        "outlets_approx": 1,
        "notes": "Public clinic email listed on site (doctor practice inbox)",
        "source": "Official site",
        "verified_status": "partial",
    },
    {
        "business_name": "Ideal Medispa",
        "category": "Medispa",
        "segment_fit": "Medium",
        "website": "https://www.idealmedispa.com",
        "phone": "",
        "email": "",
        "outlets_approx": 1,
        "notes": "Medispa brand; verify contacts",
        "source": "Public listings",
        "verified_status": "name_only",
    },
    {
        "business_name": "Perfect Medical Health & Beauty",
        "category": "Beauty / facial chain",
        "segment_fit": "Medium-High",
        "website": "https://www.perfectmedical.com.sg",
        "phone": "",
        "email": "",
        "outlets_approx": 3,
        "notes": "HK-origin beauty brand in SG; verify contacts",
        "source": "Public listings",
        "verified_status": "name_only",
    },
    {
        "business_name": "Amrita Spa (Raffles Hotel / Fairmont)",
        "category": "Hotel spa",
        "segment_fit": "Medium",
        "website": "https://www.raffles.com/singapore/spa/",
        "phone": "",
        "email": "",
        "outlets_approx": 1,
        "notes": "Historic Raffles/Fairmont spa brand; hotel channel",
        "source": "Hotel site",
        "verified_status": "name_only",
    },
]


def empty_row(name: str) -> dict:
    return {
        "rank": "",
        "business_name": name,
        "category": "Aesthetic / spa / wellness",
        "segment_fit": "Medium",
        "website": "",
        "phone": "",
        "email": "",
        "outlets_approx": "",
        "notes": "",
        "source": "",
        "verified_status": "name_only",
    }


def keys_match(a: str, b: str) -> bool:
    """Strict brand match: exact, or one fully contains the other with length guard."""
    if not a or not b:
        return False
    if a == b:
        return True
    # Avoid short-token false positives (e.g. 'cal' in 'medical', 'clinic' in many names)
    if min(len(a), len(b)) < 8:
        return False
    return a in b or b in a


def fit_rank(fit: str) -> int:
    return {"High": 0, "Medium-High": 1, "Medium": 2, "Low": 3}.get(fit, 9)


def contact_score(r: dict) -> int:
    return (
        (3 if r.get("email") else 0)
        + (2 if r.get("phone") else 0)
        + (1 if r.get("website") else 0)
        + (1 if str(r.get("outlets_approx") or "0").isdigit() and int(r.get("outlets_approx") or 0) >= 3 else 0)
    )


def main() -> None:
    btl = parse_btl(BTL_PATH)
    with MAIN_OUT.open(newline="", encoding="utf-8") as f:
        existing = list(csv.DictReader(f))

    merged: dict[str, dict] = {}

    for r in existing:
        key = norm_key(r["business_name"])
        row = {c: (r.get(c) or "").strip() for c in COLS}
        if key in merged:
            merged[key] = merge_row(merged[key], row)
            # keep richer contact fields explicitly
            for fld in ("website", "phone", "email"):
                if not merged[key].get(fld) and row.get(fld):
                    merged[key][fld] = row[fld]
                elif row.get(fld) and not merged[key].get(fld):
                    merged[key][fld] = row[fld]
            merged[key]["business_name"] = better_name(
                merged[key]["business_name"], row["business_name"]
            )
        else:
            merged[key] = row

    # Enrich from BTL
    for key, b in btl.items():
        # find matching existing key or create
        match_key = key if key in merged else None
        if not match_key:
            for ek in merged:
                if keys_match(key, ek):
                    match_key = ek
                    break
        upd = empty_row(b["name"])
        upd["category"] = "Aesthetic clinic"
        upd["website"] = b["urls"][0] if b["urls"] else ""
        upd["phone"] = b["phones"][0] if b["phones"] else ""
        upd["email"] = b["emails"][0] if b["emails"] else ""
        upd["outlets_approx"] = b["outlets"]
        upd["source"] = "BTL Aesthetics SG providers"
        upd["verified_status"] = "partial" if (upd["email"] or upd["phone"]) else "name_only"
        upd["notes"] = "BTL Singapore provider directory (brand-level, outlets deduped)"
        if match_key:
            # fill missing only
            cur = merged[match_key]
            if not cur.get("website") and upd["website"]:
                cur["website"] = upd["website"]
            if not cur.get("phone") and upd["phone"]:
                cur["phone"] = upd["phone"]
            if not cur.get("email") and upd["email"]:
                cur["email"] = upd["email"]
            try:
                cur["outlets_approx"] = max(
                    int(str(cur.get("outlets_approx") or 0) or 0),
                    int(upd["outlets_approx"] or 0),
                ) or cur.get("outlets_approx")
            except ValueError:
                pass
            if "BTL" not in (cur.get("source") or ""):
                cur["source"] = ((cur.get("source") or "") + " / BTL").strip(" /")
            if cur.get("email") or cur.get("phone"):
                if cur.get("verified_status") == "name_only":
                    cur["verified_status"] = "partial"
            merged[match_key] = cur
        else:
            merged[key] = {c: upd.get(c, "") for c in COLS}

    # Manual enrichments — fill blanks; upgrade fit/status when better known
    for key, patch in MANUAL_ENRICH.items():
        if not patch:
            continue
        match_key = key if key in merged else None
        if not match_key:
            for ek in merged:
                if keys_match(key, ek):
                    match_key = ek
                    break
        if not match_key:
            continue
        cur = merged[match_key]
        for fld, val in patch.items():
            if not val:
                continue
            if fld in ("email", "phone", "website", "outlets_approx", "category"):
                if not str(cur.get(fld) or "").strip():
                    cur[fld] = val
            elif fld == "segment_fit":
                if fit_rank(val) < fit_rank(cur.get("segment_fit") or "Medium"):
                    cur[fld] = val
            elif fld == "verified_status":
                order = {"name_only": 0, "partial": 1, "verified": 2}
                if order.get(val, 0) > order.get(cur.get("verified_status") or "name_only", 0):
                    cur[fld] = val
            elif fld == "notes":
                if val and val not in (cur.get("notes") or ""):
                    cur["notes"] = f"{cur['notes']}; {val}" if cur.get("notes") else val
            elif fld == "source":
                if val and val not in (cur.get("source") or ""):
                    cur["source"] = f"{cur['source']} / {val}" if cur.get("source") else val
        merged[match_key] = cur

    # Add new brands
    for nb in NEW_BRANDS:
        key = norm_key(nb["business_name"])
        if any(keys_match(key, ek) for ek in merged):
            continue
        row = empty_row(nb["business_name"])
        for c in COLS:
            if c != "rank" and nb.get(c) is not None:
                row[c] = nb.get(c, row.get(c, ""))
        merged[key] = row

    rows = list(merged.values())
    # Normalize phones
    for r in rows:
        r["phone"] = fmt_phone(r.get("phone", ""))
        r["email"] = (r.get("email") or "").strip()
        r["website"] = (r.get("website") or "").strip()
        if not r.get("segment_fit"):
            r["segment_fit"] = "Medium"
        if not r.get("verified_status"):
            r["verified_status"] = (
                "partial" if (r.get("email") or r.get("phone") or r.get("website")) else "name_only"
            )
        if not r.get("category"):
            r["category"] = "Aesthetic / spa / wellness"

    # Sort: High fit first, then contact richness, then name
    rows.sort(
        key=lambda r: (
            fit_rank(r.get("segment_fit") or "Medium"),
            -contact_score(r),
            (r.get("business_name") or "").lower(),
        )
    )

    # Cap / pad around 200 — keep all if slightly over
    if len(rows) > 210:
        rows = rows[:205]

    for i, r in enumerate(rows, 1):
        r["rank"] = str(i)
        for c in COLS:
            r.setdefault(c, "")

    with MAIN_OUT.open("w", newline="", encoding="utf-8") as f:
        w = csv.DictWriter(f, fieldnames=COLS)
        w.writeheader()
        for r in rows:
            w.writerow({c: r.get(c, "") for c in COLS})

    # Priority: High fit + anyone with email, target ~60
    priority = [r for r in rows if r.get("segment_fit") == "High" or r.get("email")]
    # Prefer High, then Medium-High with email, then Medium with email
    priority.sort(
        key=lambda r: (
            fit_rank(r.get("segment_fit") or "Medium"),
            0 if r.get("email") else 1,
            -contact_score(r),
            (r.get("business_name") or "").lower(),
        )
    )
    # Ensure all High included; fill to ~60 with emailed prospects
    highs = [r for r in priority if r.get("segment_fit") == "High"]
    rest = [r for r in priority if r.get("segment_fit") != "High" and r.get("email")]
    priority_final = highs + rest
    priority_final = priority_final[:60]
    for i, r in enumerate(priority_final, 1):
        r = dict(r)
        r["rank"] = str(i)
        priority_final[i - 1] = r

    with PRIORITY_OUT.open("w", newline="", encoding="utf-8") as f:
        w = csv.DictWriter(f, fieldnames=COLS)
        w.writeheader()
        for r in priority_final:
            w.writerow({c: r.get(c, "") for c in COLS})

    # Stats
    n = len(rows)
    stats = {
        "total": n,
        "High": sum(1 for r in rows if r.get("segment_fit") == "High"),
        "Medium-High": sum(1 for r in rows if r.get("segment_fit") == "Medium-High"),
        "Medium": sum(1 for r in rows if r.get("segment_fit") == "Medium"),
        "with_email": sum(1 for r in rows if r.get("email")),
        "with_phone": sum(1 for r in rows if r.get("phone")),
        "with_website": sum(1 for r in rows if r.get("website")),
        "priority": len(priority_final),
    }

    notes = f"""# Singapore beauty / aesthetics / spa prospects

B2B outreach list for marketing **beauty B2C lists** (eFusion-style) to clinics, medical spas, facial spas, and wellness/beauty chains in Singapore.

## Files

| File | Description |
|------|-------------|
| `sg-beauty-aesthetics-spa-prospects-200.csv` | Master list (~{stats['total']} unique brands) |
| `sg-beauty-priority-outreach.csv` | Priority slice (~{stats['priority']}: High fit + rows with public emails) |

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

- Total unique brands: **{stats['total']}**
- High fit: **{stats['High']}** | Medium-High: **{stats['Medium-High']}** | Medium: **{stats['Medium']}**
- With email: **{stats['with_email']}** | phone: **{stats['with_phone']}** | website: **{stats['with_website']}**

## Next step

Enrich decision-maker titles in **Apollo** (or similar): Marketing Manager, Growth, Business Development, Clinic Manager, Operations — then personalize outreach around B2C beauty lead lists / appointment demand gen.

Do not treat `name_only` rows as email-ready; verify on the brand site first.
"""
    NOTES_OUT.write_text(notes, encoding="utf-8")
    print(stats)


if __name__ == "__main__":
    main()
