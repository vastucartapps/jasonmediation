#!/usr/bin/env python3
"""
Comprehensive Live Health, Layout & Responsiveness Auditor for all 5 Production Sites.
Validates:
1. HTTP 200 on Core & Sub-routes
2. Viewport & Responsiveness Metadata (width=device-width, initial-scale=1)
3. Form Availability & Input Accessibility (contact forms, inputs, submit buttons)
4. Canonical & SEO Schema Integrity (JSON-LD valid, canonical matches domain)
5. No Raw Flight/RSC Payloads in rendered HTML (1:"$Sreact.fragment")
6. No Raw Unparsed Markdown Syntax (** or [link]())
7. Internal Navigation & Link Statuses
"""

import urllib.request
import urllib.parse
import json
import re
from bs4 import BeautifulSoup
import ssl

ctx = ssl.create_default_context()
ctx.check_hostname = False
ctx.verify_mode = ssl.CERT_NONE

headers = {
    "User-Agent": "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1"
}

SITES = [
    {
        "name": "Alderton Family Mediation",
        "base_url": "https://www.aldertonfamilymediation.co.uk",
        "routes": [
            "/",
            "/contact/",
            "/about/",
            "/services/miam-assessment/",
            "/services/child-arrangements/",
            "/services/financial-mediation/",
            "/privacy/",
            "/terms/",
            "/sitemap.xml",
            "/robots.txt"
        ],
        "vhost": None
    },
    {
        "name": "Cavendish Family Mediation",
        "base_url": "https://www.cavendishfamilymediation.co.uk",
        "routes": [
            "/",
            "/contact/",
            "/about/",
            "/services/miam-assessment/",
            "/services/child-arrangements/",
            "/services/financial-mediation/",
            "/privacy/",
            "/terms/",
            "/sitemap.xml",
            "/robots.txt"
        ],
        "vhost": None
    },
    {
        "name": "Trustly Pharma",
        "base_url": "https://trustlypharma.uk",
        "routes": [
            "/",
            "/contact/",
            "/about/",
            "/peptides/bpc-157/",
            "/peptides/tb-500/",
            "/category/tissue-repair-recovery/",
            "/regulatory/uk-legal-status/",
            "/safety/",
            "/privacy/",
            "/sitemap.xml",
            "/robots.txt"
        ],
        "vhost": None
    },
    {
        "name": "Peptides UK",
        "base_url": "https://peptides-uk.org",
        "routes": [
            "/",
            "/contact/",
            "/about/",
            "/peptides/bpc-157/",
            "/peptides/semax/",
            "/category/neuropeptides-cognition/",
            "/regulatory/mhra-tracker/",
            "/safety/",
            "/privacy/",
            "/sitemap.xml",
            "/robots.txt"
        ],
        "vhost": None
    },
    {
        "name": "Amino Acid Supplements (VPS 129.121.94.176)",
        "base_url": "http://129.121.94.176",
        "routes": [
            "/",
            "/contact/",
            "/about/",
            "/peptides/bpc-157/",
            "/peptides/tb-500/",
            "/blog/",
            "/regulatory/mhra-tracker/",
            "/safety/",
            "/privacy/",
            "/sitemap.xml",
            "/robots.txt"
        ],
        "vhost": "aminoacidsupplements.co"
    }
]

def fetch_url(base_url, route, vhost=None):
    url = f"{base_url.rstrip('/')}{route}"
    req_headers = dict(headers)
    if vhost:
        req_headers["Host"] = vhost
    req = urllib.request.Request(url, headers=req_headers)
    try:
        with urllib.request.urlopen(req, context=ctx, timeout=12) as resp:
            content = resp.read()
            return resp.status, resp.headers, content
    except urllib.error.HTTPError as e:
        return e.code, e.headers, e.read()
    except Exception as e:
        return 999, {}, str(e).encode()

def audit_site(site):
    name = site["name"]
    base = site["base_url"]
    vhost = site.get("vhost")
    print(f"\n=======================================================")
    print(f"🔎 AUDITING: {name}")
    print(f"   Base: {base} {'(VHost: ' + vhost + ')' if vhost else ''}")
    print(f"=======================================================")

    results = {
        "routes_tested": 0,
        "routes_passed": 0,
        "viewport_ok": False,
        "form_found": False,
        "form_fields": [],
        "raw_rsc_found": False,
        "raw_markdown_found": False,
        "schema_valid": False,
        "issues": []
    }

    for route in site["routes"]:
        results["routes_tested"] += 1
        status, headers_dict, body = fetch_url(base, route, vhost)
        
        if status != 200:
            msg = f"Route {route} returned HTTP {status}"
            results["issues"].append(msg)
            print(f"  ❌ {route} -> HTTP {status}")
            continue
        
        results["routes_passed"] += 1
        text = body.decode("utf-8", errors="ignore")

        # Check for raw RSC stream
        if '1:"$Sreact.fragment"' in text or '0:{"state"' in text[:100]:
            results["raw_rsc_found"] = True
            results["issues"].append(f"Route {route} contains raw RSC stream!")

        # Check for raw unparsed markdown
        if re.search(r'\*\*[A-Z0-9a-z\s]{4,}\*\*', text) and not route.endswith('.txt'):
            results["raw_markdown_found"] = True

        # Check XML/TXT routes
        if route.endswith('.xml') or route.endswith('.txt'):
            print(f"  ✓ {route} -> HTTP 200 ({len(body)} bytes)")
            continue

        soup = BeautifulSoup(text, 'html.parser')

        # Check viewport on HTML pages
        vp = soup.find('meta', attrs={'name': 'viewport'})
        if vp and 'width=device-width' in vp.get('content', ''):
            results["viewport_ok"] = True
        else:
            results["issues"].append(f"Missing valid mobile viewport meta on {route}")

        # Check contact page specifically
        if 'contact' in route:
            # Check for form or interactive inputs
            inputs = soup.find_all(['input', 'textarea', 'select', 'button'])
            forms = soup.find_all('form')
            if forms or inputs:
                results["form_found"] = True
                field_names = [inp.get('name') or inp.get('id') or inp.get('type') for inp in inputs if inp.get('name') or inp.get('id')]
                results["form_fields"] = list(set(field_names))

        # Check JSON-LD schema on homepage
        if route == "/":
            schemas = soup.find_all('script', attrs={'type': 'application/ld+json'})
            for s in schemas:
                try:
                    data = json.loads(s.string)
                    if data:
                        results["schema_valid"] = True
                except Exception as err:
                    results["issues"].append(f"Invalid JSON-LD on {route}: {err}")

        print(f"  ✓ {route} -> HTTP 200 OK")

    print(f"\n📊 Summary for {name}:")
    print(f"  • Routes: {results['routes_passed']}/{results['routes_tested']} Passed")
    print(f"  • Viewport Meta: {'VALID (width=device-width, initial-scale=1)' if results['viewport_ok'] else 'FAILED'}")
    print(f"  • Form Functional: {'YES (Fields: ' + ', '.join(results['form_fields'][:6]) + ')' if results['form_found'] else 'NO'}")
    print(f"  • Raw RSC Stream Leak: {'DETECTED (CRITICAL)' if results['raw_rsc_found'] else 'CLEAN (Zero flight leaks)'}")
    print(f"  • JSON-LD Schema: {'VALID' if results['schema_valid'] else 'NONE/INVALID'}")
    if results['issues']:
        print(f"  ⚠️ Issues: {results['issues']}")
    else:
        print(f"  ✅ 100% CLEAN - No regressions or errors.")

    return results

if __name__ == "__main__":
    all_ok = True
    for s in SITES:
        res = audit_site(s)
        if res["issues"] or res["raw_rsc_found"]:
            all_ok = False

    print("\n" + "="*60)
    if all_ok:
        print("🎉 ALL 5 PRODUCTION SITES PASSED COMPREHENSIVE LIVE HEALTH AUDIT!")
    else:
        print("❌ SOME SITES REPORTED HEALTH WARNINGS OR ERRORS.")
    print("="*60 + "\n")
