#!/usr/bin/env python3
"""Build SG B2B prospect CSVs: IFA/insurance, property agencies, other B2C brands."""

from __future__ import annotations

import csv
import json
import re
from pathlib import Path

ROOT = Path("/workspace/data/prospects")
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

FAKE_EMAIL = re.compile(
    r"^(user@domain\.com|johndoe@|fionleo@deegix|jennifer\.lin@|pcs_anti_scam@)",
    re.I,
)


def clean_email(e: str) -> str:
    e = (e or "").strip().lower()
    if not e or FAKE_EMAIL.search(e):
        return ""
    return e


def write_csv(path: Path, rows: list[dict]) -> None:
    for i, r in enumerate(rows, 1):
        r["rank"] = i
        for c in COLS:
            r.setdefault(c, "")
    with path.open("w", newline="", encoding="utf-8") as f:
        w = csv.DictWriter(f, fieldnames=COLS)
        w.writeheader()
        w.writerows([{c: r.get(c, "") for c in COLS} for r in rows])


def priority_slice(rows: list[dict], n: int = 55) -> list[dict]:
    high = [r for r in rows if r.get("segment_fit") == "High"]
    mh = [r for r in rows if r.get("segment_fit") == "Medium-High"]
    rest = [r for r in rows if r.get("segment_fit") not in ("High", "Medium-High")]
    # Prefer rows with email, then phone
    def score(r):
        return (
            2 if (r.get("email") or "").strip() else 0,
            1 if (r.get("phone") or "").strip() else 0,
        )

    high = sorted(high, key=score, reverse=True)
    mh = sorted(mh, key=score, reverse=True)
    rest = sorted(rest, key=score, reverse=True)
    out = (high + mh + rest)[:n]
    return out


# --- IFA / insurance ---
# Seed from MAS FID scrape + curated extras (brokers, insurers agency channels, fee-only)

HIGH_FA = {
    "AIA FINANCIAL ADVISERS PRIVATE LIMITED",
    "FINEXIS ADVISORY PTE. LTD.",
    "FINANCIAL ALLIANCE PTE LTD",
    "GREAT EASTERN FINANCIAL ADVISERS PRIVATE LIMITED",
    "IPP FINANCIAL ADVISERS PTE. LTD.",
    "MANULIFE FINANCIAL ADVISERS PTE. LTD.",
    "PROFESSIONAL INVESTMENT ADVISORY SERVICES PTE LTD",
    "PROMISELAND FINANCIAL ADVISORY PTE. LTD.",
    "PRUDENTIAL FINANCIAL ADVISERS SINGAPORE PTE. LTD.",
    "RAY ALLIANCE FINANCIAL ADVISERS PTE. LTD.",
    "SINGLIFE FINANCIAL ADVISERS PTE. LTD.",
    "SYNERGY FINANCIAL ADVISERS LTD.",
    "ALPHA WEALTH FINANCIAL ADVISERS PTE. LTD.",
    "AVALLIS FINANCIAL PTE. LTD.",
    "GYC FINANCIAL ADVISORY PTE LTD",
}

MH_FA = {
    "IFAST FINANCIAL PTE. LTD.",
    "AUTOWEALTH PRIVATE LIMITED",
    "ETERNAL FINANCIAL ADVISORY PTE. LTD.",
    "GEN FINANCIAL ADVISORY PTE. LTD.",
    "INFINITY FINANCIAL ADVISORY PTE. LTD.",
    "LEGACY FA PTE. LTD.",
    "SINGCAPITAL PRIVATE LIMITED",
    "TOKIO MARINE FINANCIAL ADVISERS (SINGAPORE) PRIVATE LIMITED",
    "ATHENA BEST FINANCIAL (SINGAPORE) PTE. LIMITED",
    "CNRST PTE. LTD.",
    "FRONTIER WEALTH MANAGEMENT PTE. LTD.",
    "GenRiver Financial Pte. Ltd.",
    "GLOBAL FINANCIAL CONSULTANTS PTE. LTD.",
    "IHARVEST WEALTH MANAGEMENT PTE. LTD.",
    "INFINITUM FINANCIAL ADVISORY PTE. LTD.",
    "LIFE PLANNING ASSOCIATES PRIVATE LIMITED",
    "PONI FINANCIAL ADVISORY PTE. LTD.",
    "SG ALLIANCE PTE. LTD.",
    "STELLAR FINANCIAL PTE. LTD.",
    "UNICORN FINANCIAL SOLUTIONS PTE. LIMITED",
    "WYNNES FINANCIAL ADVISERS PTE. LTD.",
    "APEIRON WEALTH ADVISORY PTE. LTD.",
    "AIA INTERNATIONAL WEALTH PRIVATE LIMITED",
}


def title_case_firm(name: str) -> str:
    # Keep known brand casing lightly
    specials = {
        "FINEXIS ADVISORY PTE. LTD.": "finexis advisory Pte. Ltd.",
        "IFAST FINANCIAL PTE. LTD.": "iFAST Financial Pte. Ltd.",
        "IPP FINANCIAL ADVISERS PTE. LTD.": "IPP Financial Advisers Pte. Ltd.",
        "GYC FINANCIAL ADVISORY PTE LTD": "GYC Financial Advisory Pte Ltd",
        "CNRST PTE. LTD.": "CNRST Pte. Ltd.",
        "GenRiver Financial Pte. Ltd.": "GenRiver Financial Pte. Ltd.",
        "PROMISELAND FINANCIAL ADVISORY PTE. LTD.": "PromiseLand Financial Advisory Pte. Ltd.",
        "SG ALLIANCE PTE. LTD.": "SG Alliance Pte. Ltd.",
        "WYNNES FINANCIAL ADVISERS PTE. LTD.": "WYNNES Financial Advisers Pte. Ltd.",
    }
    if name in specials:
        return specials[name]
    # Title-ish
    parts = []
    for w in name.replace(".", ". ").split():
        if w.upper() in {"PTE", "LTD", "LTD.", "PTE.", "LLC", "LIMITED", "PRIVATE"}:
            parts.append(w.title().replace("Pte", "Pte").replace("Ltd", "Ltd"))
        elif w.upper() in {"AIA", "FA", "FPA", "IPP", "LSG", "PAFA", "PC", "SG", "YF"}:
            parts.append(w.upper())
        else:
            parts.append(w.capitalize() if w.isupper() else w)
    s = " ".join(parts)
    s = s.replace("Pte. Ltd.", "Pte. Ltd.").replace("Pte Ltd", "Pte Ltd")
    return s


EXTRAS_IFA = [
    # Fee-only / notable exempt or client-facing wealth (company-level)
    dict(
        business_name="Providend Ltd",
        category="Fee-only financial adviser",
        segment_fit="High",
        website="https://www.providend.com",
        phone="+65 6309 2488",
        email="",
        outlets_approx="1",
        notes="Fee-only FA; MAS exempt FA / CMS — company HQ, not individual agents",
        source="MAS FID / Official site",
        verified_status="partial",
    ),
    dict(
        business_name="Havend Pte. Ltd.",
        category="Financial advisory firm",
        segment_fit="Medium-High",
        website="https://www.havend.com",
        phone="+65 6309 3340",
        email="",
        outlets_approx="1",
        notes="MAS-listed FA firm; company-level outreach",
        source="MAS FID",
        verified_status="partial",
    ),
    # Major insurers — agency / distribution orgs (buy consumer lead lists)
    dict(
        business_name="AIA Singapore",
        category="Life insurer (agency channel)",
        segment_fit="High",
        website="https://www.aia.com.sg",
        phone="+65 6248 8000",
        email="",
        outlets_approx="",
        notes="Insurer HQ; large tied-agent / FA ecosystem — market B2C wealth/lifestyle lists to agency leaders",
        source="Official site / MAS",
        verified_status="partial",
    ),
    dict(
        business_name="Prudential Assurance Company Singapore",
        category="Life insurer (agency channel)",
        segment_fit="High",
        website="https://www.prudential.com.sg",
        phone="+65 1800 333 0333",
        email="",
        outlets_approx="",
        notes="Insurer HQ + Prudential FA arm; agency recruitment & lead gen buyers",
        source="Official site",
        verified_status="partial",
    ),
    dict(
        business_name="Great Eastern Life Assurance",
        category="Life insurer (agency channel)",
        segment_fit="High",
        website="https://www.greateasternlife.com",
        phone="+65 6248 2211",
        email="",
        outlets_approx="",
        notes="Insurer HQ + GEFA; company-level list marketing",
        source="Official site",
        verified_status="partial",
    ),
    dict(
        business_name="Manulife Singapore",
        category="Life insurer (agency channel)",
        segment_fit="High",
        website="https://www.manulife.com.sg",
        phone="+65 6833 8188",
        email="",
        outlets_approx="",
        notes="Insurer + Manulife FA; agency/lead buyers",
        source="Official site",
        verified_status="partial",
    ),
    dict(
        business_name="Singlife (Singapore Life Ltd)",
        category="Life insurer (agency channel)",
        segment_fit="High",
        website="https://singlife.com",
        phone="+65 6827 9988",
        email="",
        outlets_approx="",
        notes="Insurer + Singlife FA; digital + agency distribution",
        source="Official site",
        verified_status="partial",
    ),
    dict(
        business_name="Income Insurance Limited",
        category="Life/general insurer (agency channel)",
        segment_fit="High",
        website="https://www.income.com.sg",
        phone="+65 6788 1777",
        email="",
        outlets_approx="",
        notes="Formerly NTUC Income; agency + Income Advisory FA",
        source="Official site",
        verified_status="partial",
    ),
    dict(
        business_name="Tokio Marine Life Insurance Singapore",
        category="Life insurer (agency channel)",
        segment_fit="Medium-High",
        website="https://www.tokiomarine.com",
        phone="+65 6221 6111",
        email="",
        outlets_approx="",
        notes="Insurer + Tokio Marine FA arm",
        source="Official site",
        verified_status="partial",
    ),
    dict(
        business_name="FWD Singapore",
        category="Life insurer (digital/agency)",
        segment_fit="Medium-High",
        website="https://www.fwd.com.sg",
        phone="+65 6820 8888",
        email="",
        outlets_approx="",
        notes="Digital-first life insurer; partnership distribution",
        source="Official site",
        verified_status="partial",
    ),
    dict(
        business_name="HSBC Life (Singapore)",
        category="Life insurer",
        segment_fit="Medium-High",
        website="https://www.hsbc.com.sg/insurance",
        phone="",
        email="",
        outlets_approx="",
        notes="Bank-affiliated life insurer; verify current brand contacts",
        source="Public brand",
        verified_status="name_only",
    ),
    dict(
        business_name="China Life Insurance (Singapore)",
        category="Life insurer",
        segment_fit="Medium",
        website="https://www.chinalife.com.sg",
        phone="",
        email="",
        outlets_approx="",
        notes="Life insurer; agency channel",
        source="Public brand",
        verified_status="name_only",
    ),
    dict(
        business_name="Singapore Life Ltd (legacy Aviva brand residual)",
        category="Life insurer",
        segment_fit="Medium",
        website="https://singlife.com",
        phone="",
        email="",
        outlets_approx="",
        notes="Merged into Singlife ecosystem — prefer Singlife row for outreach",
        source="Industry news",
        verified_status="name_only",
    ),
    # SIBA / notable brokers (company-level; some retail/SME personal lines)
    dict(
        business_name="Aon Singapore Pte Ltd",
        category="Insurance broker",
        segment_fit="Medium",
        website="https://www.aon.com/singapore",
        phone="",
        email="",
        outlets_approx="1",
        notes="Global broker; more corporate EB — Medium fit for B2C lifestyle lists",
        source="SIBA members directory",
        verified_status="name_only",
    ),
    dict(
        business_name="Marsh (Singapore) Pte Ltd",
        category="Insurance broker",
        segment_fit="Medium",
        website="https://www.marsh.com",
        phone="",
        email="",
        outlets_approx="1",
        notes="Global broker; corporate-heavy",
        source="SIBA members directory",
        verified_status="name_only",
    ),
    dict(
        business_name="Howden Insurance Brokers (S.) Pte. Limited",
        category="Insurance broker",
        segment_fit="Medium-High",
        website="https://www.howdengroup.com",
        phone="",
        email="",
        outlets_approx="1",
        notes="Broker with SME/personal lines presence",
        source="SIBA members directory",
        verified_status="name_only",
    ),
    dict(
        business_name="Arthur J. Gallagher (Singapore) Pte. Ltd.",
        category="Insurance broker",
        segment_fit="Medium",
        website="https://www.ajg.com",
        phone="",
        email="",
        outlets_approx="1",
        notes="Global broker",
        source="MAS / industry",
        verified_status="name_only",
    ),
    dict(
        business_name="Willis Towers Watson Brokers (Singapore) Pte Ltd",
        category="Insurance broker",
        segment_fit="Medium",
        website="https://www.wtwco.com",
        phone="",
        email="",
        outlets_approx="1",
        notes="Global broker / WTW",
        source="SIBA members directory",
        verified_status="name_only",
    ),
    dict(
        business_name="Lockton Companies (Singapore) Pte Ltd",
        category="Insurance broker",
        segment_fit="Medium",
        website="https://www.lockton.com",
        phone="",
        email="",
        outlets_approx="1",
        notes="Independent global broker",
        source="SIBA members directory",
        verified_status="name_only",
    ),
    dict(
        business_name="Galaxy Insurance Consultants Pte Ltd",
        category="Insurance broker",
        segment_fit="Medium-High",
        website="",
        phone="",
        email="",
        outlets_approx="1",
        notes="SIBA + AFAS associate member",
        source="SIBA / AFAS",
        verified_status="name_only",
    ),
    dict(
        business_name="Mitsui Bussan Pana Harrison Pte. Ltd.",
        category="Insurance broker",
        segment_fit="Medium",
        website="",
        phone="",
        email="",
        outlets_approx="1",
        notes="SIBA / AFAS associate",
        source="SIBA / AFAS",
        verified_status="name_only",
    ),
    dict(
        business_name="Bolttech Insurance Brokers Pte Ltd",
        category="Insurance broker / insurtech",
        segment_fit="Medium-High",
        website="https://www.bolttech.io",
        phone="",
        email="",
        outlets_approx="1",
        notes="Insurtech broker; digital distribution",
        source="SIBA members directory",
        verified_status="name_only",
    ),
    dict(
        business_name="Times Insurance Brokers Pte Ltd",
        category="Insurance broker",
        segment_fit="Medium-High",
        website="",
        phone="",
        email="",
        outlets_approx="1",
        notes="Local general broker (SIBA)",
        source="SIBA members directory",
        verified_status="name_only",
    ),
    dict(
        business_name="Associated Insurance Brokers Pte Ltd",
        category="Insurance broker",
        segment_fit="Medium",
        website="",
        phone="",
        email="",
        outlets_approx="1",
        notes="SIBA member",
        source="SIBA members directory",
        verified_status="name_only",
    ),
    dict(
        business_name="Dickson Insurance Brokers Pte Ltd",
        category="Insurance broker",
        segment_fit="Medium",
        website="",
        phone="",
        email="",
        outlets_approx="1",
        notes="SIBA member",
        source="SIBA members directory",
        verified_status="name_only",
    ),
    dict(
        business_name="Shenton Insurance Brokers Pte Ltd",
        category="Insurance broker",
        segment_fit="Medium",
        website="",
        phone="",
        email="",
        outlets_approx="1",
        notes="SIBA member",
        source="SIBA members directory",
        verified_status="name_only",
    ),
    dict(
        business_name="Odeon Insurance Brokers Pte Ltd",
        category="Insurance broker",
        segment_fit="Medium",
        website="",
        phone="",
        email="",
        outlets_approx="1",
        notes="SIBA member",
        source="SIBA members directory",
        verified_status="name_only",
    ),
    dict(
        business_name="Tan Insurance Brokers Pte Ltd",
        category="Insurance broker",
        segment_fit="Medium",
        website="",
        phone="",
        email="",
        outlets_approx="1",
        notes="SIBA member",
        source="SIBA members directory",
        verified_status="name_only",
    ),
    dict(
        business_name="Willy Insurance Brokers Pte Ltd",
        category="Insurance broker",
        segment_fit="Medium",
        website="",
        phone="",
        email="",
        outlets_approx="1",
        notes="SIBA member",
        source="SIBA members directory",
        verified_status="name_only",
    ),
    dict(
        business_name="LCH Insurance Brokers Pte Ltd",
        category="Insurance broker",
        segment_fit="Medium",
        website="",
        phone="",
        email="",
        outlets_approx="1",
        notes="SIBA member",
        source="SIBA members directory",
        verified_status="name_only",
    ),
    dict(
        business_name="KIB Insurance Brokers (S) Pte Ltd",
        category="Insurance broker",
        segment_fit="Medium",
        website="",
        phone="",
        email="",
        outlets_approx="1",
        notes="SIBA member",
        source="SIBA members directory",
        verified_status="name_only",
    ),
    dict(
        business_name="Comfortdelgro Insurance Brokers Pte Ltd",
        category="Insurance broker",
        segment_fit="Medium",
        website="",
        phone="",
        email="",
        outlets_approx="1",
        notes="SIBA member; ComfortDelGro group",
        source="SIBA members directory",
        verified_status="name_only",
    ),
    dict(
        business_name="Specialist Risk Group Singapore Pte Ltd",
        category="Insurance broker",
        segment_fit="Medium",
        website="",
        phone="",
        email="",
        outlets_approx="1",
        notes="SIBA member",
        source="SIBA members directory",
        verified_status="name_only",
    ),
    dict(
        business_name="Sime Darby Insurance Brokers (S) Pte Ltd",
        category="Insurance broker",
        segment_fit="Medium",
        website="",
        phone="",
        email="",
        outlets_approx="1",
        notes="SIBA member",
        source="SIBA members directory",
        verified_status="name_only",
    ),
    dict(
        business_name="Amspex Insurance Brokers Pte Ltd",
        category="Insurance broker",
        segment_fit="Medium-High",
        website="",
        phone="",
        email="",
        outlets_approx="1",
        notes="MAS-registered broker (CapitalMarkets.SG directory)",
        source="CapitalMarkets.SG / MAS",
        verified_status="name_only",
    ),
    dict(
        business_name="MoneySmart Financial (comparison / lead channel)",
        category="Insurtech / comparison marketplace",
        segment_fit="High",
        website="https://www.moneysmart.sg",
        phone="",
        email="",
        outlets_approx="1",
        notes="Consumer finance marketplace — competitor-adjacent but buys/partners on leads",
        source="Public brand",
        verified_status="name_only",
    ),
    dict(
        business_name="SingSaver",
        category="Insurtech / comparison marketplace",
        segment_fit="High",
        website="https://www.singsaver.com.sg",
        phone="",
        email="",
        outlets_approx="1",
        notes="Consumer comparison / lead marketplace",
        source="Public brand",
        verified_status="name_only",
    ),
    dict(
        business_name="PolicyPal",
        category="Insurtech",
        segment_fit="Medium-High",
        website="https://www.policypal.com",
        phone="",
        email="",
        outlets_approx="1",
        notes="Insurance management / distribution tech",
        source="Public brand",
        verified_status="name_only",
    ),
    dict(
        business_name="Dashu Insurance Agency / digital agency brands",
        category="Insurance agency (digital)",
        segment_fit="Medium",
        website="",
        phone="",
        email="",
        outlets_approx="",
        notes="Placeholder skipped — remove if not independently verified; use only verified agencies",
        source="remove",
        verified_status="name_only",
    ),
    dict(
        business_name="Avrio Wealth Pte Ltd",
        category="Financial advisory firm",
        segment_fit="Medium-High",
        website="",
        phone="",
        email="",
        outlets_approx="1",
        notes="AFAS ordinary firm member — verify on MAS FID before outreach",
        source="AFAS firm membership",
        verified_status="name_only",
    ),
    dict(
        business_name="Bill Morrisons Capital Pte Ltd",
        category="Financial advisory firm",
        segment_fit="Medium",
        website="",
        phone="+65 9678 0851",
        email="",
        outlets_approx="1",
        notes="MAS licensed FA (also AFAS)",
        source="MAS FID / AFAS",
        verified_status="partial",
    ),
    dict(
        business_name="Metropolitan Broking Services Pte Ltd",
        category="Insurance broking / FA",
        segment_fit="Medium",
        website="",
        phone="+65 6344 3838",
        email="",
        outlets_approx="1",
        notes="MAS FID + AFAS",
        source="MAS FID / AFAS",
        verified_status="partial",
    ),
]


def build_ifa() -> list[dict]:
    mas = json.loads(Path("/tmp/mas_fa_enriched.json").read_text())
    rows = []
    for f in mas:
        name = f["name"]
        display = title_case_firm(name)
        if name in HIGH_FA:
            fit = "High"
        elif name in MH_FA:
            fit = "Medium-High"
        else:
            fit = "Medium"
        email = clean_email(f.get("email", ""))
        phone = (f.get("phone") or "").strip()
        website = (f.get("website") or "").strip()
        if website and not website.startswith("http"):
            website = "https://" + website
        status = "partial" if (email or phone or website) else "name_only"
        rows.append(
            dict(
                business_name=display,
                category="Licensed financial adviser (MAS)",
                segment_fit=fit,
                website=website,
                phone=phone,
                email=email,
                outlets_approx="1",
                notes="Company/HQ FA firm — not individual FAR; verify licence on MAS FID",
                source="MAS Financial Institutions Directory",
                verified_status=status,
            )
        )
    # extras
    seen = {r["business_name"].lower() for r in rows}
    # also normalize key
    def key(n):
        return re.sub(r"[^a-z0-9]+", "", n.lower())

    seen_k = {key(r["business_name"]) for r in rows}
    for e in EXTRAS_IFA:
        if e.get("source") == "remove":
            continue
        if key(e["business_name"]) in seen_k:
            continue
        # skip duplicate Singlife residual if Singlife already there
        if "aviva" in e["business_name"].lower():
            continue
        rows.append(e)
        seen_k.add(key(e["business_name"]))
    # Rank: High first
    order = {"High": 0, "Medium-High": 1, "Medium": 2}
    rows.sort(key=lambda r: (order.get(r["segment_fit"], 9), r["business_name"].lower()))
    return rows


# --- Property agencies (PropKaki top ~100 + known proptech) ---
PROPERTY = [
    ("PropNex Realty Pte Ltd", "Major estate agency", "High", "https://www.propnex.com", "", "", "14000", "Largest CEA agency by agent count (CEA industry stats)"),
    ("ERA Realty Network Pte Ltd", "Major estate agency", "High", "https://www.era.com.sg", "", "", "8500", "2nd largest by agents (CEA)"),
    ("Huttons Asia Pte Ltd", "Major estate agency", "High", "https://www.huttons.com.sg", "", "", "5800", "3rd largest by agents (CEA)"),
    ("OrangeTee & Tie Pte Ltd", "Major estate agency", "High", "https://www.orangetee.com", "", "", "2500", "4th largest; research + agency"),
    ("SRI Pte Ltd", "Major estate agency", "High", "https://www.sri.com.sg", "", "", "1600", "5th largest by agents (CEA)"),
    ("C&H Properties Pte Ltd", "Estate agency", "High", "", "", "", "190", "CEA top-10 by agents"),
    ("SN Real Estate Pte Ltd", "Estate agency", "High", "", "", "", "170", "CEA top-10 by agents"),
    ("Century 21 Singapore", "Estate agency franchise", "High", "https://www.century21.com.sg", "", "", "130", "CEA top-10; franchise network"),
    ("CBRE Pte Ltd", "Commercial / residential consultancy", "Medium-High", "https://www.cbre.com.sg", "", "", "100", "CEA top-10; more institutional"),
    ("KF Property Network Pte Ltd", "Estate agency", "Medium-High", "", "", "", "90", "CEA top-10 by agents"),
    ("Singapore Estate Agency Pte Ltd", "Estate agency", "Medium-High", "", "", "", "55", "PropKaki high deal volume"),
    ("Mindlink Groups Pte Ltd", "Estate agency", "Medium-High", "", "", "", "87", "PropKaki ranked"),
    ("Landplus Property Network Pte Ltd", "Estate agency", "Medium-High", "", "", "", "40", "PropKaki ranked"),
    ("Asiapac Real Estate Services Pte Ltd", "Estate agency", "Medium-High", "", "", "", "31", "PropKaki ranked"),
    ("Alister & Lee Properties", "Estate agency", "Medium", "", "", "", "13", "PropKaki ranked"),
    ("Realstar Premier Group Pte Ltd", "Estate agency", "Medium-High", "", "", "", "87", "PropKaki ranked"),
    ("Knight Frank Pte Ltd", "Property consultancy", "Medium-High", "https://www.knightfrank.com.sg", "", "", "30", "International consultancy + agency"),
    ("Propseller Pte Ltd", "Proptech / agency", "High", "https://www.propseller.com", "", "", "16", "Proptech sales org"),
    ("Tokio Property Services Pte Ltd", "Estate agency", "Medium", "", "", "", "8", "PropKaki ranked"),
    ("Asset Property Pte Ltd", "Estate agency", "Medium-High", "", "", "", "42", "PropKaki ranked"),
    ("List International Realty Pte Ltd", "Estate agency", "Medium-High", "", "", "", "39", "PropKaki ranked"),
    ("LHG Properties Pte Ltd", "Estate agency", "Medium", "", "", "", "22", "PropKaki ranked"),
    ("Your Estate Specialist LLP", "Estate agency", "Medium", "", "", "", "32", "PropKaki ranked"),
    ("Jinson Property Pte Ltd", "Estate agency", "Medium", "", "", "", "6", "PropKaki ranked"),
    ("Zenith Real Estate Services Pte Ltd", "Estate agency", "Medium", "", "", "", "16", "PropKaki ranked"),
    ("Ohmyhome Pte Ltd", "Proptech / agency", "High", "https://www.ohmyhome.com", "", "", "20", "Listed proptech; lead-gen native"),
    ("Yes Property Pte Ltd", "Estate agency", "Medium", "", "", "", "15", "PropKaki ranked"),
    ("J Asia Homes Pte Ltd", "Estate agency", "Medium", "", "", "", "3", "PropKaki ranked"),
    ("Bluenest Pte Ltd", "Estate agency", "Medium", "", "", "", "4", "PropKaki ranked"),
    ("Ripton Realty Pte Ltd", "Estate agency", "Medium-High", "", "", "", "35", "PropKaki ranked"),
    ("Crestbrick Pte Ltd", "Estate agency", "Medium-High", "", "", "", "33", "PropKaki ranked"),
    ("PLB Realty Pte Ltd", "Estate agency", "Medium", "", "", "", "23", "PropKaki ranked"),
    ("Cartus Corporation Pte Ltd", "Relocation / estate", "Medium", "", "", "", "8", "Corporate relocation"),
    ("Vesper Homes Pte Ltd", "Estate agency", "Medium", "", "", "", "7", "PropKaki ranked"),
    ("Storeys Pte Ltd", "Estate agency / proptech", "Medium-High", "https://www.storeys.com", "", "", "13", "Proptech-oriented agency"),
    ("Senturion Real Estate Pte Ltd", "Estate agency", "Medium-High", "", "", "", "32", "PropKaki ranked"),
    ("SLP International Property Consultants Pte Ltd", "Property consultancy", "Medium", "", "", "", "36", "PropKaki ranked"),
    ("FER Properties Pte Ltd", "Estate agency", "Medium", "", "", "", "20", "PropKaki ranked"),
    ("Tag Realty Pte Ltd", "Estate agency", "Medium", "", "", "", "17", "PropKaki ranked"),
    ("Francis Tan Realty", "Estate agency", "Medium", "", "", "", "10", "PropKaki ranked"),
    ("Deans Realtors Pte Ltd", "Estate agency", "Medium", "", "", "", "22", "PropKaki ranked"),
    ("Citiscape Properties", "Estate agency", "Medium", "", "", "", "4", "PropKaki ranked"),
    ("Apex Link Properties Pte Ltd", "Estate agency", "Medium", "", "", "", "5", "PropKaki ranked"),
    ("Halcyon Real Estate Pte Ltd", "Estate agency", "Medium", "", "", "", "6", "PropKaki ranked"),
    ("Jones Lang LaSalle Property Consultants Pte Ltd", "Property consultancy", "Medium-High", "https://www.jll.com.sg", "", "", "8", "JLL SG"),
    ("Sheen Realty Pte Ltd", "Estate agency", "Medium", "", "", "", "7", "PropKaki ranked"),
    ("Home Hunt Pte Ltd", "Estate agency", "Medium", "", "", "", "2", "PropKaki ranked"),
    ("R H Property Pte Ltd", "Estate agency", "Medium", "", "", "", "11", "PropKaki ranked"),
    ("Exon Property Pte Ltd", "Estate agency", "Medium", "", "", "", "10", "PropKaki ranked"),
    ("Yes Realty LLP", "Estate agency", "Medium", "", "", "", "10", "PropKaki ranked"),
    ("Unison Agency Pte Ltd", "Estate agency", "Medium", "", "", "", "13", "PropKaki ranked"),
    ("McDowell Realty Network", "Estate agency", "Medium", "", "", "", "18", "PropKaki ranked"),
    ("J.A.N.E. Realty", "Estate agency", "Medium", "", "", "", "5", "PropKaki ranked"),
    ("Citiprop Property Management Pte Ltd", "Estate / PM", "Medium", "", "", "", "12", "PropKaki ranked"),
    ("Starts Singapore Pte Ltd", "Estate agency", "Medium", "", "", "", "5", "PropKaki ranked"),
    ("Wild Wild West Properties Pte Ltd", "Estate agency", "Medium", "", "", "", "11", "PropKaki ranked"),
    ("Ronald Wee Realty Pte Ltd", "Estate agency", "Medium", "", "", "", "6", "PropKaki ranked"),
    ("Pegasus Property Solutions Pte Ltd", "Estate agency", "Medium", "", "", "", "10", "PropKaki ranked"),
    ("Nexdoor Pte Ltd", "Estate agency / proptech", "Medium-High", "", "", "", "3", "PropKaki ranked"),
    ("Wiplus Realty Services Pte Ltd", "Estate agency", "Medium", "", "", "", "4", "PropKaki ranked"),
    ("Asianprime Properties Pte Ltd", "Estate agency", "Medium", "", "", "", "6", "PropKaki ranked"),
    ("Iconic Realty Pte Ltd", "Estate agency", "Medium", "", "", "", "1", "PropKaki ranked"),
    ("Brilliance Capital Pte Ltd", "Estate agency", "Medium", "", "", "", "20", "PropKaki ranked"),
    ("Connection Real Estate Pte Ltd", "Estate agency", "Medium", "", "", "", "7", "PropKaki ranked"),
    ("Citygarden Property Services Pte Ltd", "Estate agency", "Medium", "", "", "", "6", "PropKaki ranked"),
    ("AKG Realty Pte Ltd", "Estate agency", "Medium", "", "", "", "3", "PropKaki ranked"),
    ("Ascend Property Consultants Pte Ltd", "Estate agency", "Medium", "", "", "", "3", "PropKaki ranked"),
    ("Heng Fatt Property Pte Ltd", "Estate agency", "Medium", "", "", "", "12", "PropKaki ranked"),
    ("Cityhomes Pte Ltd", "Estate agency", "Medium", "", "", "", "13", "PropKaki ranked"),
    ("Colossians Real Estate Pte Ltd", "Estate agency", "Medium", "", "", "", "3", "PropKaki ranked"),
    ("AF Holdings Pte Ltd", "Estate agency", "Medium", "", "", "", "6", "PropKaki ranked"),
    ("Excel Active Properties Pte Ltd", "Estate agency", "Medium", "", "", "", "3", "PropKaki ranked"),
    ("PSG International Realty Pte Ltd", "Estate agency", "Medium", "", "", "", "6", "PropKaki ranked"),
    ("Cross Connections Network Pte Ltd", "Estate agency", "Medium", "", "", "", "5", "PropKaki ranked"),
    ("Steve Tay Real Estate Pte Ltd", "Estate agency", "Medium", "", "", "", "10", "PropKaki ranked"),
    ("Finchley Realty LLP", "Estate agency", "Medium", "", "", "", "8", "PropKaki ranked"),
    ("Mutual Benefits Realty Pte Ltd", "Estate agency", "Medium", "", "", "", "4", "PropKaki ranked"),
    ("Sally Kong Realty Pte Ltd", "Estate agency", "Medium", "", "", "", "3", "PropKaki ranked"),
    ("Dream Builders Realty Pte Ltd", "Estate agency", "Medium", "", "", "", "7", "PropKaki ranked"),
    ("Newhouse Properties Pte Ltd", "Estate agency", "Medium", "", "", "", "4", "PropKaki ranked"),
    ("ST Plus Properties Pte Ltd", "Estate agency", "Medium", "", "", "", "2", "PropKaki ranked"),
    ("Territory Properties Pte Ltd", "Estate agency", "Medium", "", "", "", "7", "PropKaki ranked"),
    ("Inter-State Realty (Pte) Ltd", "Estate agency", "Medium", "", "", "", "6", "PropKaki ranked"),
    ("Solid Rock Properties International Pte Ltd", "Estate agency", "Medium", "", "", "", "11", "PropKaki ranked"),
    ("J.Karpenter Real Estate LLP", "Estate agency", "Medium", "", "", "", "7", "PropKaki ranked"),
    ("Eastgate Realty Pte Ltd", "Estate agency", "Medium", "", "", "", "3", "PropKaki ranked"),
    ("Landvin Pte Ltd", "Estate agency", "Medium", "", "", "", "3", "PropKaki ranked"),
    ("Savills (Singapore) Pte Ltd", "Property consultancy", "Medium-High", "https://www.savills.com.sg", "", "", "", "International consultancy"),
    ("Colliers International (Singapore)", "Property consultancy", "Medium-High", "https://www.colliers.com/en-sg", "", "", "", "International consultancy"),
    ("Cushman & Wakefield Singapore", "Property consultancy", "Medium", "https://www.cushmanwakefield.com", "", "", "", "International consultancy"),
    ("99.co", "Proptech marketplace", "High", "https://www.99.co", "", "", "1", "Listing marketplace — partner/lead channel"),
    ("PropertyGuru Singapore", "Proptech marketplace", "High", "https://www.propertyguru.com.sg", "", "", "1", "Dominant listing portal"),
    ("EdgeProp Singapore", "Proptech / media", "Medium-High", "https://www.edgeprop.sg", "", "", "1", "SPH proptech / listings"),
    ("HDB Resale Portal partners / agency marketing desks", "skip", "Medium", "", "", "", "", "skip"),
]


def build_property() -> list[dict]:
    rows = []
    for name, cat, fit, web, phone, email, outlets, notes in PROPERTY:
        if cat == "skip" or name.lower().startswith("hdb resale"):
            continue
        status = "partial" if (web or phone or email) else "name_only"
        rows.append(
            dict(
                business_name=name,
                category=cat,
                segment_fit=fit,
                website=web,
                phone=phone,
                email=email,
                outlets_approx=outlets,
                notes=notes + "; brand/HQ dedupe (not every salesperson)",
                source="CEA industry stats / PropKaki agency ranking / Official sites",
                verified_status=status,
            )
        )
    order = {"High": 0, "Medium-High": 1, "Medium": 2}
    rows.sort(key=lambda r: (order.get(r["segment_fit"], 9), r["business_name"].lower()))
    return rows


# --- Other B2C brands (curated real SG consumer brands) ---
B2C = [
    # F&B chains
    ("BreadTalk Group", "F&B group", "High", "https://www.breadtalk.com", "", "", "100+", "Multi-brand bakery/F&B group"),
    ("Ya Kun International", "F&B chain", "High", "https://www.yakun.com", "", "", "50+", "Kaya toast chain"),
    ("Toast Box (BreadTalk)", "F&B chain", "High", "https://www.toastbox.com.sg", "", "", "40+", "Kopitiam-style chain"),
    ("Killiney Kopitiam", "F&B chain", "Medium-High", "https://www.killiney-kopitiam.com", "", "", "30+", "Local coffee chain"),
    ("Starbucks Singapore (Coffee Day / licensee)", "F&B chain", "Medium", "https://www.starbucks.com.sg", "", "", "100+", "International coffee; corporate marketing"),
    ("Coffee Bean & Tea Leaf Singapore", "F&B chain", "Medium-High", "https://www.coffeebean.com.sg", "", "", "40+", "Cafe chain"),
    ("LiHO Tea", "F&B chain", "High", "https://www.liho.com.sg", "", "", "100+", "Bubble tea chain"),
    ("KOI Thé Singapore", "F&B chain", "High", "https://www.koithe.com", "", "", "50+", "Bubble tea"),
    ("Gong Cha Singapore", "F&B chain", "High", "https://www.gongchagroup.com.sg", "", "", "50+", "Bubble tea"),
    ("Share Tea Singapore", "F&B chain", "Medium-High", "", "", "", "20+", "Bubble tea"),
    ("Each A Cup", "F&B chain", "Medium-High", "https://www.eachacup.com.sg", "", "", "30+", "Local drinks chain"),
    ("Swensen's Singapore", "F&B chain", "High", "https://swensens.com.sg", "", "", "20+", "Family restaurant / ice cream"),
    ("Pastamania", "F&B chain", "Medium-High", "https://www.pastamania.com.sg", "", "", "20+", "Casual dining"),
    ("Sakae Sushi", "F&B chain", "High", "https://www.sakaesushi.com.sg", "", "", "30+", "Conveyor sushi chain"),
    ("Sushi Tei", "F&B chain", "Medium-High", "https://www.sushitei.com", "", "", "20+", "Japanese casual"),
    ("Paradise Group Holdings", "F&B group", "High", "https://www.paradise-group.com", "", "", "50+", "Multi-brand F&B (Beauty in the Pot etc.)"),
    ("Tung Lok Group", "F&B group", "Medium-High", "https://www.tunglok.com", "", "", "20+", "Chinese restaurant group"),
    ("Les Amis Group", "F&B group", "Medium", "https://www.lesamis.com.sg", "", "", "10+", "Premium F&B"),
    ("Jumbo Group", "F&B group", "High", "https://www.jumboseafood.com.sg", "", "", "15+", "Seafood / multi-brand"),
    ("No Signboard Seafood / Seafood restaurant groups", "F&B", "Medium", "", "", "", "", "skip_weak"),
    ("Old Chang Kee", "F&B chain", "High", "https://www.oldchangkee.com", "", "", "80+", "Snack chain"),
    ("Bengawan Solo", "F&B / bakery retail", "High", "https://www.bengawansolo.com.sg", "", "", "40+", "Kueh / bakery retail"),
    ("Four Leaves", "Bakery retail", "Medium-High", "https://www.fourleaves.com.sg", "", "", "30+", "Japanese bakery"),
    ("Awfully Chocolate", "F&B / dessert", "Medium-High", "https://www.awfullychocolate.com", "", "", "10+", "Dessert brand"),
    ("Boost Juice Singapore", "F&B chain", "Medium", "", "", "", "10+", "Juice chain"),
    ("SaladStop!", "F&B chain", "Medium-High", "https://www.saladstop.com.sg", "", "", "15+", "Healthy F&B"),
    ("Grain Traders / healthy bowls brands", "F&B", "Medium", "", "", "", "", "skip_weak"),
    ("McDonald's Singapore", "F&B chain", "Medium", "https://www.mcdonalds.com.sg", "", "", "130+", "QSR — corporate media buying"),
    ("KFC Singapore", "F&B chain", "Medium", "https://www.kfc.com.sg", "", "", "80+", "QSR"),
    ("Pizza Hut Singapore", "F&B chain", "Medium", "https://www.pizzahut.com.sg", "", "", "50+", "QSR"),
    ("Deliveroo / food delivery marketing desks", "skip", "Medium", "", "", "", "", "skip"),
    # Education / tuition
    ("The Learning Lab", "Education / tuition", "High", "https://thelearninglab.com.sg", "", "", "10", "Premium tuition chain"),
    ("Mind Stretcher", "Education / tuition", "High", "https://mindstretcher.com", "", "", "29", "Large tuition network"),
    ("Kumon Singapore", "Education / enrichment", "High", "https://kumon.sg", "", "", "100+", "Franchise enrichment"),
    ("Mathnasium Singapore", "Education / enrichment", "Medium-High", "https://www.mathnasium.com.sg", "", "", "10+", "Math franchise"),
    ("Eye Level Learning", "Education / enrichment", "Medium-High", "https://www.myeyelevel.com", "", "", "20+", "Enrichment franchise"),
    ("The Intellectual Club / TMC Academy residual", "skip", "Medium", "", "", "", "", "skip"),
    ("Cerebral Learning / popular centres", "skip", "Medium", "", "", "", "", "skip_weak"),
    ("Academia (tuition)", "Education / tuition", "Medium-High", "https://www.academia.com.sg", "", "", "5+", "Known tuition brand"),
    ("Heuristics Edu Services", "Education / tuition", "Medium-High", "", "", "", "10+", "Math heuristics brand"),
    ("The Learning Code / coding schools", "skip", "Medium", "", "", "", "", "skip_weak"),
    ("MindChamps", "Early childhood / education", "High", "https://www.mindchamps.org", "", "", "30+", "Preschool + enrichment franchise"),
    ("Julia Gabriel Education / Chiltern House", "Early childhood", "Medium-High", "https://www.juliagabriel.com", "", "", "10+", "Premium early childhood"),
    ("EtonHouse International", "Early childhood / school", "Medium-High", "https://www.etonhouse.com.sg", "", "", "10+", "International preschool/schools"),
    ("Busy Bees / Pat's Schoolhouse", "Early childhood", "High", "https://www.patsschoolhouse.com", "", "", "20+", "Preschool chain"),
    ("My First Skool (NTUC First Campus)", "Early childhood", "High", "https://www.myfirstskool.com", "", "", "100+", "Large preschool network"),
    ("PCF Sparkletots", "Early childhood", "High", "https://www.pcf.org.sg", "", "", "100+", "Islandwide preschool"),
    ("British Council Singapore (English)", "Education", "Medium-High", "https://www.britishcouncil.sg", "", "", "5+", "Language education"),
    ("Kaplan Singapore", "Private education", "Medium-High", "https://www.kaplan.com.sg", "", "", "5+", "Private education"),
    ("PSB Academy", "Private education", "Medium-High", "https://www.psb-academy.edu.sg", "", "", "3+", "Private education"),
    ("MDIS", "Private education", "Medium", "https://www.mdis.edu.sg", "", "", "1", "Private education"),
    ("Innova Academy / Chinese enrichment brands", "skip", "Medium", "", "", "", "", "skip_weak"),
    ("Berlitz Singapore", "Language education", "Medium", "https://www.berlitz.com/en-sg", "", "", "3+", "Language school"),
    # Fitness
    ("Anytime Fitness Singapore", "Fitness chain", "High", "https://www.anytimefitness.sg", "", "", "40+", "24h gym franchise"),
    ("Fitness First Singapore", "Fitness chain", "High", "https://www.fitnessfirst.com.sg", "", "", "10+", "Premium gym"),
    ("Virgin Active Singapore", "Fitness chain", "High", "https://www.virginactive.com.sg", "", "", "5+", "Premium club"),
    ("True Fitness", "Fitness chain", "High", "https://www.truefitness.com.sg", "", "", "10+", "Local gym chain"),
    ("Amore Fitness", "Fitness / ladies", "High", "https://www.amorefitness.com", "", "", "10+", "Ladies fitness + spa adjacency"),
    ("F45 Training Singapore", "Boutique fitness", "High", "https://f45training.sg", "", "", "15+", "HIIT boutique"),
    ("Barry's Singapore", "Boutique fitness", "Medium-High", "https://www.barrys.com", "", "", "3+", "Boutique HIIT"),
    ("GuardUp / boxing studios", "skip", "Medium", "", "", "", "", "skip_weak"),
    ("Yoga Movement", "Boutique fitness / yoga", "High", "https://www.yogamovement.com", "", "", "10+", "Yoga chain"),
    ("Absolute Yoga / Pure Yoga SG", "Yoga", "Medium-High", "", "", "", "5+", "Yoga studios"),
    ("CrossFit boxes (multi-box operators)", "skip", "Medium", "", "", "", "", "skip_weak"),
    ("ActiveSG / SportSG (public)", "skip", "Low", "", "", "", "", "skip"),
    ("My Gym Singapore", "Kids fitness", "Medium-High", "https://mygym.com.sg", "", "", "4", "Kids gym"),
    ("The Little Gym Singapore", "Kids fitness", "Medium-High", "", "", "", "2+", "Kids gym franchise"),
    ("Contours Express / Curves legacy", "skip", "Medium", "", "", "", "", "skip_weak"),
    ("Celebrity Fitness (historic SG exits)", "skip", "Medium", "", "", "", "", "skip"),
    ("Gymshark retail / sports apparel multi-brand stores", "skip", "Medium", "", "", "", "", "skip_weak"),
    ("Decathlon Singapore", "Sports retail", "Medium", "https://www.decathlon.sg", "", "", "10+", "Sports retail — membership CRM"),
    # Dental / optical
    ("Q&M Dental Group", "Dental chain", "High", "https://www.qandm.com.sg", "", "", "80+", "Largest SG dental group (listed)"),
    ("Raffles Dental", "Dental", "Medium-High", "https://www.rafflesmedicalgroup.com", "", "", "10+", "Raffles Medical Group"),
    ("Pacific Healthcare / Pacific Dental", "Dental / medical", "Medium-High", "", "", "", "10+", "Multi-clinic group"),
    ("My Family Dental", "Dental chain", "Medium-High", "", "", "", "10+", "Neighbourhood dental chain"),
    ("T32 Dental Centre", "Dental specialty", "Medium-High", "https://www.t32dental.com", "", "", "5+", "Specialty dental"),
    ("Nuffield Dental", "Dental specialty", "Medium-High", "https://www.nuffielddental.com.sg", "", "", "5+", "Implant/specialty"),
    ("The Dental Studio (Paragon / Wheelock)", "Dental", "Medium", "", "", "", "3+", "Aesthetic dental"),
    ("Healthway Medical Dental", "Dental / GP group", "Medium-High", "https://www.healthwaymedical.com", "", "", "20+", "Multi-clinic group"),
    ("Eagle Eye Centre", "Optical / ophthalmology", "High", "https://www.eagleeyecentre.com.sg", "", "", "5+", "Eye specialist chain"),
    ("Asia Pacific Eye Centre", "Optical / ophthalmology", "Medium-High", "", "", "", "3+", "Eye specialist"),
    ("W Optics", "Optical retail", "High", "https://www.woptics.com.sg", "", "", "20+", "Optical retail chain"),
    ("Owndays Singapore", "Optical retail", "High", "https://www.owndays.com/sg", "", "", "20+", "Optical retail"),
    ("Optical 88", "Optical retail", "High", "https://www.optical88.com.sg", "", "", "30+", "Optical retail"),
    ("Site for Eyes / spectacle chains", "skip", "Medium", "", "", "", "", "skip_weak"),
    ("Lenskart Singapore", "Optical retail / ecommerce", "High", "https://www.lenskart.sg", "", "", "10+", "Optical + ecom"),
    ("Eye Care Clinic / neighbourhood optoms", "skip", "Medium", "", "", "", "", "skip_weak"),
    # Wedding
    ("The Wedding Present Co. / major planners", "skip", "Medium", "", "", "", "", "skip_weak"),
    ("Faraway Dreams Wedding", "Wedding planner", "Medium-High", "", "", "", "1", "Known wedding brand — verify contacts"),
    ("The Wedding Entourage", "Wedding planner", "Medium-High", "", "", "", "1", "Wedding services"),
    ("Solemnisation / ROM vendors clusters", "skip", "Medium", "", "", "", "", "skip"),
    ("Bridal ateliers (The Bridal Room etc.)", "Wedding retail", "Medium", "", "", "", "1", "Bridal retail — verify brand names before outreach"),
    ("Clifton & Co / photography brands", "Wedding photography", "Medium", "", "", "", "1", "Wedding creative — verify"),
    ("Allure by Vogue / bridal", "Wedding retail", "Medium", "", "", "", "1", "Bridal — verify"),
    # Baby / maternity
    ("Mothercare Singapore", "Baby retail", "High", "https://www.mothercare.com.sg", "", "", "5+", "Baby retail"),
    ("Pigeon Singapore / baby brands distributors", "Baby products", "Medium", "", "", "", "", "Distributor — verify"),
    ("Kiddy Palace", "Baby / kids retail", "High", "https://www.kiddypalace.com.sg", "", "", "10+", "Kids retail chain"),
    ("Toys'R'Us Singapore", "Kids retail", "Medium-High", "https://www.toysrus.com.sg", "", "", "5+", "Toys retail"),
    ("Motherswork", "Maternity / baby retail", "High", "https://www.motherswork.com.sg", "", "", "5+", "Maternity & baby"),
    ("Mummys Market / ecommerce baby", "Baby ecommerce", "Medium-High", "", "", "", "1", "Baby ecom — verify"),
    ("Hegen", "Baby products brand", "Medium-High", "https://hegen.com", "", "", "1", "SG-born baby brand"),
    ("Pigeon Baby Class / hospital maternity packages", "skip", "Medium", "", "", "", "", "skip_weak"),
    ("Thomson Medical", "Maternity hospital / group", "High", "https://www.thomsonmedical.com", "", "", "5+", "Maternity & women's health"),
    ("KK Women's listings / private O&G groups", "skip", "Medium", "", "", "", "", "skip"),
    ("Raffles Hospital Women's Centre", "Maternity / women's health", "Medium-High", "https://www.rafflesmedicalgroup.com", "", "", "1", "Private women's health"),
    ("Astra Women's Specialists / O&G groups", "Women's health", "Medium-High", "", "", "", "5+", "O&G group — verify"),
    # Fashion / retail / ecommerce
    ("Love, Bonito", "Fashion ecommerce / retail", "High", "https://www.lovebonito.com", "", "", "10+", "SG fashion brand; list/CRM heavy"),
    ("Love & Co / jewellery", "Jewellery retail", "Medium-High", "https://www.loveandco.com", "", "", "10+", "Jewellery chain"),
    ("Goldheart Jewelry", "Jewellery retail", "High", "https://www.goldheart.com", "", "", "20+", "Jewellery chain"),
    ("Lee Hwa Jewellery", "Jewellery retail", "Medium-High", "https://www.leehwa.com.sg", "", "", "10+", "Jewellery"),
    ("SK Jewellery", "Jewellery retail", "Medium-High", "", "", "", "10+", "Jewellery chain"),
    ("Charles & Keith", "Fashion retail", "High", "https://www.charleskeith.com", "", "", "20+", "SG fashion/footwear global brand"),
    ("Pedro", "Fashion retail", "High", "https://www.pedroshoes.com", "", "", "15+", "Sister brand to C&K"),
    ("Lovebonito / LB Beauty adjacency already covered", "skip", "High", "", "", "", "", "skip"),
    ("OSIM International", "Wellness retail", "High", "https://www.osim.com", "", "", "20+", "Wellness devices; AsterSpring parent ecosystem"),
    ("GNC Live Well Singapore", "Wellness retail", "Medium-High", "https://www.gnc.com.sg", "", "", "20+", "Supplements retail"),
    ("Guardian Singapore", "Health & beauty retail", "High", "https://www.guardian.com.sg", "", "", "100+", "H&B retail CRM"),
    ("Watsons Singapore", "Health & beauty retail", "High", "https://www.watsons.com.sg", "", "", "100+", "H&B retail CRM"),
    ("Unity Pharmacy", "Pharmacy retail", "Medium-High", "https://www.unity.com.sg", "", "", "50+", "Pharmacy chain"),
    ("Sasa Singapore", "Beauty retail", "Medium-High", "https://www.sasa.com.sg", "", "", "20+", "Beauty retail"),
    ("Sephora Singapore", "Beauty retail", "High", "https://www.sephora.sg", "", "", "10+", "Beauty retail CRM"),
    ("The Body Shop Singapore", "Beauty retail", "Medium-High", "https://www.thebodyshop.com.sg", "", "", "10+", "Beauty retail"),
    ("Lazada Singapore (seller marketing)", "Ecommerce marketplace", "Medium", "https://www.lazada.sg", "", "", "1", "Marketplace — brand sellers more than portal HQ"),
    ("Shopee Singapore (seller marketing)", "Ecommerce marketplace", "Medium", "https://shopee.sg", "", "", "1", "Marketplace"),
    ("Qoo10 Singapore", "Ecommerce marketplace", "Medium-High", "https://www.qoo10.sg", "", "", "1", "Marketplace with strong beauty vertical"),
    ("Zalora Singapore", "Fashion ecommerce", "High", "https://www.zalora.sg", "", "", "1", "Fashion ecom"),
    ("StyleTheory", "Fashion rental / retail", "Medium-High", "https://www.styletheory.co", "", "", "1", "Fashion rental SG brand"),
    ("Circles.Life", "Telco consumer brand", "Medium-High", "https://www.circles.life", "", "", "1", "Digital telco — aggressive performance marketing"),
    ("GOMO / mobile virtual brands", "Telco", "Medium", "https://www.gomo.sg", "", "", "1", "Digital telco"),
    ("MyRepublic", "Telco / broadband", "Medium-High", "https://myrepublic.net", "", "", "1", "Consumer broadband"),
    ("StarHub consumer marketing", "Telco", "Medium", "https://www.starhub.com", "", "", "1", "Telco CRM"),
    ("Singtel consumer marketing", "Telco", "Medium", "https://www.singtel.com", "", "", "1", "Telco CRM"),
    ("Grab Singapore (consumer growth)", "Superapp", "Medium", "https://www.grab.com/sg", "", "", "1", "Superapp — partner more than list buyer"),
    ("bank consumer acquisition desks (DBS/OCBC/UOB)", "skip", "Medium", "", "", "", "", "skip"),
    ("CTE / enrichment STEM brands (Coding Lab, etc.)", "Education / STEM", "Medium-High", "https://codinglab.com.sg", "", "", "5+", "Coding enrichment"),
    ("Literacy India / speech & drama (Act 3, etc.)", "skip", "Medium", "", "", "", "", "skip_weak"),
    ("Act 3 International", "Enrichment / arts", "Medium", "https://www.act3international.com.sg", "", "", "1", "Speech & drama"),
    ("School of Music / Cristofori / Yamaha music schools", "Enrichment music", "Medium-High", "https://www.yamaha.com.sg", "", "", "10+", "Music school network"),
    ("Cristofori Music", "Enrichment music", "Medium-High", "https://www.cristofori.com", "", "", "10+", "Music education"),
    ("Aureus Academy", "Enrichment music", "High", "https://www.aureusacademy.com", "", "", "10+", "Music academy chain"),
    ("Julia Gabriel Centre", "Enrichment", "Medium-High", "https://www.juliagabriel.com", "", "", "5+", "Speech & drama / enrichment"),
    ("The Little Arts Academy / NAPFA sports enrichment", "skip", "Medium", "", "", "", "", "skip_weak"),
    ("Swim School brands (Happy Fish, Swimfaster)", "Sports enrichment", "Medium-High", "", "", "", "5+", "Swim schools — verify brand sites"),
    ("Happy Fish Swim School", "Sports enrichment", "Medium-High", "", "", "", "5+", "Swim school chain"),
    ("Chinese First / Chinese enrichment", "Education", "Medium", "", "", "", "5+", "Chinese enrichment — verify"),
    ("Chengzhu Mandarin Centre", "Education", "Medium-High", "", "", "", "5+", "Mandarin enrichment"),
    ("Tien Hsia Language School", "Education", "Medium", "", "", "", "5+", "Language school"),
    ("NTUC LearningHub (B2B leaning)", "skip", "Medium", "", "", "", "", "skip"),
    ("FairPrice Group / membership CRM", "Retail supermarket", "Medium", "https://www.fairprice.com.sg", "", "", "100+", "Membership CRM — lifestyle adjacency"),
    ("Sheng Siong", "Retail supermarket", "Medium", "https://www.shengsiong.com.sg", "", "", "60+", "Supermarket CRM"),
    ("Cold Storage / Giant (Dairy Farm)", "Retail supermarket", "Medium", "https://www.coldstorage.com.sg", "", "", "50+", "Dairy Farm Group"),
    ("Don Don Donki Singapore", "Retail", "Medium-High", "https://www.dondondonki.com", "", "", "5+", "Retail destination"),
    ("MUJI Singapore", "Lifestyle retail", "Medium", "https://www.muji.com/sg", "", "", "10+", "Lifestyle retail"),
    ("Ikea Singapore", "Home retail", "Medium", "https://www.ikea.com/sg", "", "", "3", "Home retail CRM"),
    ("Courts Singapore", "Electronics retail", "Medium-High", "https://www.courts.com.sg", "", "", "10+", "Electronics / furniture"),
    ("Harvey Norman Singapore", "Electronics retail", "Medium-High", "https://www.harveynorman.com.sg", "", "", "10+", "Electronics retail"),
    ("Challenger", "Electronics retail", "Medium", "https://www.challenger.sg", "", "", "20+", "Electronics"),
    ("Gain City", "Electronics retail", "Medium", "", "", "", "10+", "Electronics chain"),
    ("Best Denki", "Electronics retail", "Medium", "https://www.bestdenki.com.sg", "", "", "10+", "Electronics"),
    ("Hipvan", "Furniture ecommerce", "Medium-High", "https://www.hipvan.com", "", "", "1", "Furniture ecom"),
    ("Castlery", "Furniture ecommerce", "High", "https://www.castlery.com", "", "", "1", "SG furniture brand / DTC"),
    ("Nitori Singapore", "Home retail", "Medium", "", "", "", "3+", "Home retail"),
    ("Perfume & cosmetics indie brands (The History of Whoo counters etc.)", "skip", "Medium", "", "", "", "", "skip_weak"),
    ("TWG Tea", "Lifestyle F&B retail", "Medium-High", "https://twgtea.com", "", "", "20+", "Premium tea retail/F&B"),
    ("RAS Luxury Oils / wellness DTC", "Wellness DTC", "Medium", "", "", "", "1", "Wellness brand — verify"),
    ("Garuu / local fashion DTC cluster", "skip", "Medium", "", "", "", "", "skip_weak"),
    ("In Good Company", "Fashion retail", "Medium-High", "https://ingoodcompany.asia", "", "", "5+", "Local fashion multi-brand"),
    ("Supermama", "Lifestyle retail / gifts", "Medium", "https://www.supermama.sg", "", "", "1", "Design lifestyle"),
    ("Naiise (historic)", "skip", "Medium", "", "", "", "", "skip"),
    ("Club21 / luxury retail groups", "Fashion retail", "Medium", "https://www.club21global.com", "", "", "5+", "Luxury multi-brand — less list-buy"),
    ("FJ Benjamin", "Fashion retail distributor", "Medium", "https://www.fjbenjamin.com", "", "", "1", "Brand distributor"),
    ("Boutique fitness: Absolute Cycle / Kick Turn", "Boutique fitness", "Medium-High", "", "", "", "3+", "Cycling studios — verify"),
    ("Absolute Cycle", "Boutique fitness", "Medium-High", "https://www.absolutecycle.sg", "", "", "3+", "Indoor cycling"),
    ("SoulCycle-style local alternatives", "skip", "Medium", "", "", "", "", "skip_weak"),
    ("Physio & rehab chains (The Physio Circle etc.)", "Healthcare outpatient", "Medium-High", "", "", "", "5+", "Physio chains — verify"),
    ("Core Concepts / physio brands", "Healthcare outpatient", "Medium", "", "", "", "5+", "Physio — verify"),
    ("Traditional Chinese Medicine chains (Eu Yan Sang)", "TCM / wellness retail", "High", "https://www.euyansang.com.sg", "", "", "50+", "TCM retail + clinics"),
    ("Wong Lo Kat / herbal — skip", "skip", "Medium", "", "", "", "", "skip"),
    ("Eu Yan Sang Clinic network", "TCM clinics", "High", "https://www.euyansang.com.sg", "", "", "20+", "TCM clinical services"),
    ("Bao Zhong Tang / TCM groups", "TCM", "Medium", "", "", "", "5+", "TCM — verify"),
    ("Dentalcorp-style consolidators beyond Q&M", "skip", "Medium", "", "", "", "", "skip_weak"),
    ("Smilepoint Dental", "Dental", "Medium-High", "", "", "", "5+", "Dental group — verify"),
    ("Cigna / private health insurers consumer", "Health insurance", "Medium-High", "", "", "", "1", "Health insurer lead gen"),
    ("AXA Singapore (insurance consumer)", "Insurer consumer", "Medium-High", "https://www.axa.com.sg", "", "", "1", "General/life consumer"),
    ("MSIG Singapore", "General insurer", "Medium", "https://www.msig.com.sg", "", "", "1", "General insurance"),
    ("HL Assurance", "General insurer", "Medium", "https://www.hlas.com.sg", "", "", "1", "General insurance"),
    ("Sompo Insurance Singapore", "General insurer", "Medium", "https://www.sompo.com.sg", "", "", "1", "General insurance"),
    ("DirectAsia", "Digital general insurer", "High", "https://www.directasia.com", "", "", "1", "Digital insurer — performance marketing heavy"),
    ("Etiqa Insurance Singapore", "Insurer", "Medium-High", "https://www.etiqa.com.sg", "", "", "1", "Bank-affiliated insurer"),
    ("Chubb Life Singapore", "Life insurer", "Medium", "https://www.chubb.com/sg-en", "", "", "1", "Life/accident"),
]


def build_b2c() -> list[dict]:
    rows = []
    for name, cat, fit, web, phone, email, outlets, notes in B2C:
        if cat == "skip" or notes in ("skip", "skip_weak") or name.lower().endswith("(historic)"):
            continue
        if "skip" in notes.lower() and notes.startswith("skip"):
            continue
        status = "partial" if (web or phone or email) else "name_only"
        rows.append(
            dict(
                business_name=name,
                category=cat,
                segment_fit=fit,
                website=web,
                phone=phone,
                email=email,
                outlets_approx=outlets,
                notes=notes + "; brand/HQ for B2C list sales (beauty/lifestyle/wealth-adjacent)",
                source="Public brand sites / industry directories / retail presence",
                verified_status=status,
            )
        )
    # dedupe by key
    seen = set()
    deduped = []
    for r in rows:
        k = re.sub(r"[^a-z0-9]+", "", r["business_name"].lower())
        if k in seen:
            continue
        seen.add(k)
        deduped.append(r)
    order = {"High": 0, "Medium-High": 1, "Medium": 2}
    deduped.sort(key=lambda r: (order.get(r["segment_fit"], 9), r["business_name"].lower()))
    return deduped


def stats(rows: list[dict]) -> dict:
    return {
        "total": len(rows),
        "high": sum(1 for r in rows if r.get("segment_fit") == "High"),
        "email": sum(1 for r in rows if (r.get("email") or "").strip()),
        "phone": sum(1 for r in rows if (r.get("phone") or "").strip()),
        "website": sum(1 for r in rows if (r.get("website") or "").strip()),
    }


def main() -> None:
    ifa = build_ifa()
    write_csv(ROOT / "sg-ifa-insurance-prospects.csv", ifa)
    write_csv(ROOT / "sg-ifa-insurance-priority-outreach.csv", priority_slice(ifa, 55))
    print("IFA", stats(ifa))

    prop = build_property()
    write_csv(ROOT / "sg-property-agency-prospects.csv", prop)
    write_csv(ROOT / "sg-property-agency-priority-outreach.csv", priority_slice(prop, 55))
    print("PROP", stats(prop))

    b2c = build_b2c()
    write_csv(ROOT / "sg-b2c-brand-prospects.csv", b2c)
    write_csv(ROOT / "sg-b2c-brand-priority-outreach.csv", priority_slice(b2c, 55))
    print("B2C", stats(b2c))


if __name__ == "__main__":
    main()
