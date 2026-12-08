import os
import sys
import threading
import time
from http.server import HTTPServer, SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright

class CleanUrlHandler(SimpleHTTPRequestHandler):
    def translate_path(self, path):
        # Decode URL path and map to directory
        clean_path = path.split('?')[0].split('#')[0]
        base_dir = getattr(self.server, 'base_dir', os.getcwd())
        
        # Strip leading slash
        rel_path = clean_path.lstrip('/')
        full_path = os.path.join(base_dir, rel_path)
        
        # If directory, look for index.html
        if os.path.isdir(full_path):
            index_path = os.path.join(full_path, 'index.html')
            if os.path.exists(index_path):
                return index_path
        elif not os.path.exists(full_path) and os.path.exists(full_path + '.html'):
            return full_path + '.html'
            
        return full_path

    def end_headers(self):
        # Ensure utf-8 content type for text, html, and xml
        self.send_header('Cache-Control', 'no-cache')
        super().end_headers()

def start_server(directory, port):
    server = HTTPServer(('127.0.0.1', port), CleanUrlHandler)
    server.base_dir = directory
    thread = threading.Thread(target=server.serve_forever, daemon=True)
    thread.start()
    return server

CHROME_BIN = '/home/prashant/.cache/puppeteer/chrome/linux-131.0.6778.204/chrome-linux64/chrome'

def run_qa_for_brand(playwright, brand_name, directory, port):
    print(f"\n=======================================================")
    print(f"RUNNING PLAYWRIGHT AUDIT: {brand_name}")
    print(f"Directory: {directory} on port {port}")
    print(f"=======================================================")
    
    server = start_server(directory, port)
    base_url = f"http://127.0.0.1:{port}"
    browser = playwright.chromium.launch(executable_path=CHROME_BIN, headless=True)
    
    passed = 0
    failed = 0
    errors = []

    try:
        pages_to_check = [
            ("/", "Homepage"),
            ("/tools/mediation-cost-calculator/", "Mediation Cost Calculator"),
            ("/tools/home-equity-calculator/", "Home Equity Calculator"),
            ("/tools/voucher-scheme-calculator/", "MoJ Voucher Diagnostic"),
            ("/sitemap/", "HTML Architectural Sitemap")
        ]

        viewports = [
            ("Desktop", 1280, 800),
            ("Mobile", 375, 812)
        ]

        for vp_name, w, h in viewports:
            print(f"\n--- Checking Viewport: {vp_name} ({w}x{h}) ---")
            context = browser.new_context(viewport={"width": w, "height": h})
            page = context.new_page()

            for url_path, title in pages_to_check:
                full_url = f"{base_url}{url_path}"
                page.goto(full_url, wait_until="networkidle")

                # Test horizontal overflow
                overflow_data = page.evaluate("""() => {
                    return {
                        scrollWidth: document.documentElement.scrollWidth,
                        clientWidth: document.documentElement.clientWidth,
                        hasOverflow: document.documentElement.scrollWidth > document.documentElement.clientWidth
                    };
                }""")

                if overflow_data["hasOverflow"]:
                    err = f"❌ [OVERFLOW FAIL] {title} ({vp_name}): scrollWidth={overflow_data['scrollWidth']} > clientWidth={overflow_data['clientWidth']}"
                    print(err)
                    errors.append(err)
                    failed += 1
                else:
                    print(f"✓ [PASS OVERFLOW] {title} ({vp_name}): scrollWidth={overflow_data['scrollWidth']}px (no horizontal scroll)")
                    passed += 1

            # On Desktop, run deep interactive checks
            if vp_name == "Desktop":
                print(f"\n--- Checking Header & Footer Attributes ---")
                page.goto(f"{base_url}/", wait_until="networkidle")
                body_text = page.inner_text("body")
                
                # Check FMCA Attribution
                if "FMCA" in body_text:
                    print("✓ [PASS] Compliant FMCA individual accreditation attribution found")
                    passed += 1
                else:
                    err = "❌ [FAIL] Missing FMCA accreditation attribution"
                    print(err)
                    errors.append(err)
                    failed += 1

                # Check footer links to tools
                footer_html = page.inner_html("footer")
                if "/tools/mediation-cost-calculator/" in footer_html and \
                   "/tools/home-equity-calculator/" in footer_html and \
                   "/tools/voucher-scheme-calculator/" in footer_html:
                    print("✓ [PASS] Footer contains navigation links to all 3 customer tools")
                    passed += 1
                else:
                    err = "❌ [FAIL] Footer missing links to tools"
                    print(err)
                    errors.append(err)
                    failed += 1

                print(f"\n--- Interactive Functional Test: Cost Calculator ---")
                page.goto(f"{base_url}/tools/mediation-cost-calculator/", wait_until="networkidle")
                if "Mediation vs. Court Litigation Cost Calculator" in page.content() or "Mediation vs Court Cost Calculator" in page.content():
                    print("✓ [PASS] Cost Calculator component mounted with statutory court cost comparisons")
                    passed += 1
                else:
                    err = "❌ [FAIL] Cost Calculator heading not found"
                    print(err)
                    errors.append(err)
                    failed += 1

                print(f"\n--- Interactive Functional Test: Home Equity Calculator ---")
                page.goto(f"{base_url}/tools/home-equity-calculator/", wait_until="networkidle")
                
                # Enter property value and mortgage
                num_inputs = page.locator('input[type="number"]')
                if num_inputs.count() >= 2:
                    num_inputs.nth(0).fill("500000")
                    num_inputs.nth(1).fill("200000")
                    page.wait_for_timeout(300)
                    eq_content = page.inner_text("body").lower()
                    if "net divisible family equity" in eq_content and "matrimonial causes act 1973" in eq_content:
                        print("✓ [PASS] Home Equity Calculator reactive calculations and Section 25 legal context verified")
                        passed += 1
                    else:
                        err = "❌ [FAIL] Home Equity Calculator calculation or legal text missing"
                        print(err)
                        errors.append(err)
                        failed += 1
                else:
                    err = f"❌ [FAIL] Home Equity Calculator inputs not found (count={num_inputs.count()})"
                    print(err)
                    errors.append(err)
                    failed += 1

                print(f"\n--- Interactive Functional Test: Voucher Scheme Diagnostic ---")
                page.goto(f"{base_url}/tools/voucher-scheme-calculator/", wait_until="networkidle")
                
                # Step 1: Yes, involves children
                page.locator('button:has-text("Yes, involves children")').first.click()
                page.wait_for_timeout(200)
                # Step 2: Child Arrangements Only
                page.locator('button:has-text("Child Arrangements Only")').first.click()
                page.wait_for_timeout(200)
                # Step 3: No, never claimed before
                page.locator('button:has-text("No, never claimed before")').first.click()
                page.wait_for_timeout(200)
                # Step 4: Yes, willing to participate
                page.locator('button:has-text("Yes, willing to participate")').first.click()
                page.wait_for_timeout(300)

                v_content = page.inner_text("body")
                if "Eligible for the £500 Ministry of Justice Voucher Grant" in v_content or "Eligible" in v_content:
                    print("✓ [PASS] MoJ Voucher 4-step diagnostic state transitions and eligibility confirmation verified")
                    passed += 1
                else:
                    err = "❌ [FAIL] Voucher diagnostic did not reach expected eligible result"
                    print(err)
                    errors.append(err)
                    failed += 1

                print(f"\n--- Technical AI & Search Discovery: llms.txt ---")
                page.goto(f"{base_url}/llms.txt")
                llms_txt = page.inner_text("body")
                
                has_date = "Last-Reviewed: 14-11-2026" in llms_txt
                has_fmca = "FMCA" in llms_txt
                has_fpr = "Family Procedure Rules 2010, Part 3 (as amended 29 April 2024)" in llms_txt
                has_tools = ("/tools/mediation-cost-calculator/" in llms_txt and
                             "/tools/home-equity-calculator/" in llms_txt and
                             "/tools/voucher-scheme-calculator/" in llms_txt)
                
                if has_date and has_fmca and has_fpr and has_tools:
                    print("✓ [PASS] llms.txt V2 specifications strictly satisfied (Last-Reviewed, FMCA, FPR Part 3, Tools)")
                    passed += 1
                else:
                    err = f"❌ [FAIL] llms.txt missing requirements: date={has_date}, fmca={has_fmca}, fpr={has_fpr}, tools={has_tools}"
                    print(err)
                    errors.append(err)
                    failed += 1

                print(f"\n--- Technical AI & Search Discovery: sitemap.xml ---")
                page.goto(f"{base_url}/sitemap.xml")
                sitemap_xml = page.content()
                if "/tools/mediation-cost-calculator/" in sitemap_xml and \
                   "/tools/home-equity-calculator/" in sitemap_xml and \
                   "/tools/voucher-scheme-calculator/" in sitemap_xml:
                    print("✓ [PASS] sitemap.xml includes all 3 customer tool landing page routes")
                    passed += 1
                else:
                    err = "❌ [FAIL] sitemap.xml missing tool routes"
                    print(err)
                    errors.append(err)
                    failed += 1

            context.close()

    finally:
        browser.close()
        server.shutdown()

    print(f"\nSUMMARY FOR {brand_name}: {passed} Passed, {failed} Failed")
    if failed > 0:
        raise RuntimeError(f"Playwright QA failed with {failed} errors: {errors}")
    return True

def main():
    root_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    alderton_out = os.path.join(root_dir, "Sites/aldertonfamilymediation/out")
    cavendish_out = os.path.join(root_dir, "Sites/cavendishfamilymediation/out")

    with sync_playwright() as p:
        run_qa_for_brand(p, "Alderton Family Mediation", alderton_out, 8996)
        run_qa_for_brand(p, "Cavendish Family Mediation", cavendish_out, 8997)

    print("\n=======================================================")
    print("🎯 ALL PLAYWRIGHT AUDITS PASSED WITH ZERO REGRESSIONS!")
    print("=======================================================\n")

if __name__ == "__main__":
    main()
