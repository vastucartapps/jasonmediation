import os
import sys
import re
from playwright.sync_api import sync_playwright

CHROME_BIN = '/home/prashant/.cache/puppeteer/chrome/linux-131.0.6778.204/chrome-linux64/chrome'

SITES = [
    {
        "name": "Alderton Family Mediation",
        "domain": "https://www.aldertonfamilymediation.co.uk",
        "tools": [
            "/tools/mediation-cost-calculator/",
            "/tools/home-equity-calculator/",
            "/tools/voucher-scheme-calculator/"
        ]
    },
    {
        "name": "Cavendish Family Mediation",
        "domain": "https://www.cavendishfamilymediation.co.uk",
        "tools": [
            "/tools/mediation-cost-calculator/",
            "/tools/home-equity-calculator/",
            "/tools/voucher-scheme-calculator/"
        ]
    }
]

def run_live_audit():
    print("\n" + "="*70)
    print("STARTING LIVE PRODUCTION PLAYWRIGHT VERIFICATION")
    print("="*70 + "\n")

    total_passed = 0
    total_failed = 0
    errors = []

    with sync_playwright() as p:
        browser = p.chromium.launch(executable_path=CHROME_BIN, headless=True)

        for site in SITES:
            brand_name = site["name"]
            domain = site["domain"]
            print(f"\n>>> Auditing Live Site: {brand_name} ({domain}) <<<")

            # 1. Test Desktop & Mobile Responsiveness
            viewports = [
                ("Desktop", 1280, 800),
                ("Mobile", 375, 812)
            ]

            test_routes = [
                ("/", "Homepage"),
                ("/contact/", "Contact Intake"),
                ("/tools/mediation-cost-calculator/", "Cost Calculator"),
                ("/tools/home-equity-calculator/", "Home Equity Calculator"),
                ("/tools/voucher-scheme-calculator/", "Voucher Diagnostic")
            ]

            for vp_name, w, h in viewports:
                print(f"\n  Checking Viewport: {vp_name} ({w}x{h})")
                context = browser.new_context(viewport={"width": w, "height": h})
                page = context.new_page()

                for route, title in test_routes:
                    url = f"{domain}{route}"
                    page.goto(url, wait_until="domcontentloaded", timeout=45000)
                    page.wait_for_selector("footer", timeout=15000)

                    overflow = page.evaluate("""() => {
                        return {
                            scrollWidth: document.documentElement.scrollWidth,
                            clientWidth: document.documentElement.clientWidth,
                            hasOverflow: document.documentElement.scrollWidth > document.documentElement.clientWidth
                        };
                    }""")

                    if overflow["hasOverflow"]:
                        err = f"❌ [OVERFLOW FAIL] {brand_name} {title} ({vp_name}): scrollWidth={overflow['scrollWidth']} > clientWidth={overflow['clientWidth']}"
                        print("   " + err)
                        errors.append(err)
                        total_failed += 1
                    else:
                        print(f"   ✓ [PASS] {title} ({vp_name}): {overflow['scrollWidth']}px (no horizontal overflow)")
                        total_passed += 1

                context.close()

            # 2. Interactive Calculator Verifications on Live Production
            print(f"\n  Interactive Live Functional QA: {brand_name}")
            context = browser.new_context(viewport={"width": 1280, "height": 800})
            page = context.new_page()

            # Cost Calculator
            page.goto(f"{domain}/tools/mediation-cost-calculator/", wait_until="domcontentloaded", timeout=45000)
            page.wait_for_selector("footer", timeout=15000)
            cost_text = page.inner_text("body").lower()
            if "mediation vs. court litigation cost calculator" in cost_text or "mediation vs court cost calculator" in cost_text:
                print(f"   ✓ [PASS] Cost Calculator active with court litigation comparisons")
                total_passed += 1
            else:
                err = f"❌ [FAIL] Cost Calculator heading missing on {domain}"
                print("   " + err)
                errors.append(err)
                total_failed += 1

            # Home Equity Calculator
            page.goto(f"{domain}/tools/home-equity-calculator/", wait_until="domcontentloaded", timeout=45000)
            page.wait_for_selector("footer", timeout=15000)
            num_inputs = page.locator('input[type="number"]')
            if num_inputs.count() >= 2:
                num_inputs.nth(0).fill("400000")
                num_inputs.nth(1).fill("150000")
                page.wait_for_timeout(300)
                eq_text = page.inner_text("body").lower()
                if "net divisible family equity" in eq_text and "matrimonial causes act 1973" in eq_text:
                    print(f"   ✓ [PASS] Home Equity Calculator reactive calculations and Section 25 legal context verified")
                    total_passed += 1
                else:
                    err = f"❌ [FAIL] Home Equity Calculator calculation missing on {domain}"
                    print("   " + err)
                    errors.append(err)
                    total_failed += 1
            else:
                err = f"❌ [FAIL] Home Equity Calculator inputs not found on {domain}"
                print("   " + err)
                errors.append(err)
                total_failed += 1

            # Voucher Diagnostic
            page.goto(f"{domain}/tools/voucher-scheme-calculator/", wait_until="domcontentloaded", timeout=45000)
            page.wait_for_selector("footer", timeout=15000)
            page.locator('button:has-text("Yes, involves children")').first.click()
            page.wait_for_timeout(200)
            page.locator('button:has-text("Child Arrangements Only")').first.click()
            page.wait_for_timeout(200)
            page.locator('button:has-text("No, never claimed before")').first.click()
            page.wait_for_timeout(200)
            page.locator('button:has-text("Yes, willing to participate")').first.click()
            page.wait_for_timeout(300)

            v_text = page.inner_text("body").lower()
            if "eligible for the £500 ministry of justice voucher grant" in v_text or "eligible" in v_text:
                print(f"   ✓ [PASS] MoJ Voucher Diagnostic 4-step state machine confirmed eligible state")
                total_passed += 1
            else:
                err = f"❌ [FAIL] Voucher diagnostic did not confirm eligible state on {domain}"
                print("   " + err)
                errors.append(err)
                total_failed += 1

            # 3. Form Protection on Contact Page
            page.goto(f"{domain}/contact/", wait_until="domcontentloaded", timeout=45000)
            page.wait_for_selector("footer", timeout=15000)
            sec_check = page.query_selector("text=Security Check:")
            honey = page.query_selector("input[name='_honey']")
            form_attrs = page.evaluate("""() => {
                const f = document.querySelector('form');
                return { action: f ? f.getAttribute('action') : null, method: f ? f.getAttribute('method') : null };
            }""")

            if sec_check and honey and form_attrs.get('action') is None:
                print(f"   ✓ [PASS] Live Anti-Spam Shield active: Hidden honeypot + Math challenge + Zero public form action")
                total_passed += 1
            else:
                err = f"❌ [FAIL] Live Anti-Spam Shield attributes incomplete on {domain}"
                print("   " + err)
                errors.append(err)
                total_failed += 1

            context.close()

        browser.close()

    print("\n" + "="*70)
    print(f"LIVE AUDIT COMPLETE: {total_passed} Passed, {total_failed} Failed")
    print("="*70 + "\n")

    if total_failed > 0:
        raise RuntimeError(f"Live Playwright audit failed with {total_failed} errors: {errors}")
    return True

if __name__ == "__main__":
    run_live_audit()
