import sys
from playwright.sync_api import sync_playwright

def run_tests():
    print("Launching Edge...")
    with sync_playwright() as p:
        browser = p.chromium.launch(
            channel="msedge",
            headless=True,
            args=["--no-sandbox", "--disable-gpu", "--proxy-server=direct://", "--proxy-bypass-list=*"]
        )
        page = browser.new_page(viewport={"width": 1280, "height": 800})

        # 1. Test Homepage Desktop Search
        print("\n--- Testing Homepage Desktop Search (http://127.0.0.1:8092/index.html) ---")
        page.goto("http://127.0.0.1:8092/index.html", wait_until="domcontentloaded", timeout=15000)
        page.wait_for_selector("#desktopSearchInput", timeout=10000)

        # Test single letter "p"
        page.fill("#desktopSearchInput", "p")
        page.wait_for_selector("#desktopSearchResults button", timeout=5000)
        items = page.locator("#desktopSearchResults button").all_text_contents()
        print(f"Query 'p': found {len(items)} items. Top: {items[0].strip()[:60]}")
        assert any("Pokemon" in it for it in items), "Pokemon not found for query 'p'"
        assert any("Projector" in it for it in items), "Projector not found for query 'p'"

        # Test typo "pokmon"
        page.fill("#desktopSearchInput", "pokmon")
        page.wait_for_timeout(300)
        items = page.locator("#desktopSearchResults button").all_text_contents()
        print(f"Query 'pokmon' (typo): found {len(items)} items. Top: {items[0].strip()[:60]}")
        assert any("Pokemon" in it for it in items), "Pokemon not found for typo 'pokmon'"

        # Test international accent "pokémon"
        page.fill("#desktopSearchInput", "pokémon")
        page.wait_for_timeout(300)
        items = page.locator("#desktopSearchResults button").all_text_contents()
        print(f"Query 'pokémon' (accent): found {len(items)} items. Top: {items[0].strip()[:60]}")
        assert any("Pokemon" in it for it in items), "Pokemon not found for accented 'pokémon'"

        # Test acronym "cod"
        page.fill("#desktopSearchInput", "cod")
        page.wait_for_timeout(300)
        items = page.locator("#desktopSearchResults button").all_text_contents()
        print(f"Query 'cod' (acronym): found {len(items)} items. Top: {items[0].strip()[:60]}")
        assert any("Cod Mobile" in it for it in items), "Cod Mobile not found for acronym 'cod'"

        # Test acronym "gta"
        page.fill("#desktopSearchInput", "gta")
        page.wait_for_timeout(300)
        items = page.locator("#desktopSearchResults button").all_text_contents()
        print(f"Query 'gta' (acronym): found {len(items)} items. Top: {items[0].strip()[:60]}")
        assert any("Grand Theft Auto" in it for it in items), "GTA not found for acronym 'gta'"

        # Test typo "subwy"
        page.fill("#desktopSearchInput", "subwy")
        page.wait_for_timeout(300)
        items = page.locator("#desktopSearchResults button").all_text_contents()
        print(f"Query 'subwy' (typo): found {len(items)} items. Top: {items[0].strip()[:60]}")
        assert any("Subway Surfers" in it for it in items), "Subway Surfers not found for typo 'subwy'"

        # Test alias "fifa"
        page.fill("#desktopSearchInput", "fifa")
        page.wait_for_timeout(300)
        items = page.locator("#desktopSearchResults button").all_text_contents()
        print(f"Query 'fifa' (alias): found {len(items)} items. Top: {items[0].strip()[:60]}")
        assert any("DLS" in it for it in items), "DLS not found for alias 'fifa'"

        # Test Enter key to open modal
        page.fill("#desktopSearchInput", "pokemon")
        page.wait_for_timeout(200)
        page.press("#desktopSearchInput", "Enter")
        page.wait_for_selector("#appModal:not(.hidden)", timeout=3000)
        modal_title = page.locator("#modalTitle").text_content()
        print(f"Enter key opened modal with title: '{modal_title}'")
        assert "Pokemon" in modal_title, "Modal title does not contain Pokemon"

        # Close modal
        page.click("#modalBackBtn")
        page.wait_for_selector("#appModal", state="hidden", timeout=3000)

        # 2. Test Mobile Search on Homepage
        print("\n--- Testing Mobile Search (http://127.0.0.1:8092/index.html) ---")
        # Switch to mobile viewport
        page.set_viewport_size({"width": 390, "height": 844})
        page.click("#mobileSearchTrigger")
        page.wait_for_selector("#mobileSearchOverlay", state="visible", timeout=3000)
        page.fill("#mobileSearchInput", "roblx")
        page.wait_for_selector("#mobileSearchResults button", timeout=3000)
        m_items = page.locator("#mobileSearchResults button").all_text_contents()
        print(f"Mobile query 'roblx' (typo): found {len(m_items)} items. Top: {m_items[0].strip()[:60]}")
        assert any("Roblox" in it for it in m_items), "Roblox not found in mobile search for 'roblx'"

        page.click("#closeMobileSearch")
        page.wait_for_selector("#mobileSearchOverlay", state="hidden", timeout=3000)

        # 3. Test Keyword Landing Page Search (e.g. https-iceymods-org.html)
        print("\n--- Testing Keyword Page Search (http://127.0.0.1:8092/https-iceymods-org.html) ---")
        page.set_viewport_size({"width": 1280, "height": 800})
        page.goto("http://127.0.0.1:8092/https-iceymods-org.html", wait_until="domcontentloaded", timeout=15000)
        page.wait_for_selector("#kwSearchInput", timeout=10000)

        # Test single letter "p" on keyword page
        page.fill("#kwSearchInput", "p")
        page.wait_for_timeout(300)
        kw_items = page.locator("#kwSearchResults .search-result-entry").all_text_contents()
        print(f"Keyword page query 'p': dropdown found {len(kw_items)} items. Top: {kw_items[0].strip()[:60]}")
        assert any("Pokemon" in it for it in kw_items), "Pokemon not found in keyword page dropdown for 'p'"

        # Test grid filtering on keyword page with typo "pokmon"
        page.fill("#kwSearchInput", "pokmon")
        page.wait_for_timeout(300)
        visible_cards = page.locator("#kwGamesContainer > div:visible, #kwAppsContainer > div:visible").all_text_contents()
        print(f"Keyword page grid filtering for 'pokmon': {len(visible_cards)} cards visible. Content: {visible_cards[0].strip()[:60]}")
        assert any("Pokemon" in it for it in visible_cards), "Pokemon card not visible for typo 'pokmon'"

        # Test acronym "dls" on keyword page
        page.fill("#kwSearchInput", "dls")
        page.wait_for_timeout(300)
        visible_cards = page.locator("#kwGamesContainer > div:visible, #kwAppsContainer > div:visible").all_text_contents()
        print(f"Keyword page grid filtering for 'dls': {len(visible_cards)} cards visible. Content: {visible_cards[0].strip()[:60]}")
        assert any("DLS" in it for it in visible_cards), "DLS card not visible for acronym 'dls'"

        # Test clearing input restores full catalog
        page.fill("#kwSearchInput", "")
        page.wait_for_timeout(300)
        all_visible = page.locator("#kwGamesContainer > div:visible, #kwAppsContainer > div:visible").count()
        print(f"Cleared search: all {all_visible} cards visible again.")
        assert all_visible == 25, f"Expected 25 cards visible, got {all_visible}"

        # 4. Test all other keyword landing pages
        other_kw_pages = [
            "https-iceymods-org-portal.html",
            "iceymods-org.html",
            "https-iceymods-com.html",
            "iceymods-com.html",
            "iceymod.html"
        ]
        for kw_file in other_kw_pages:
            url = f"http://127.0.0.1:8092/{kw_file}"
            print(f"\n--- Testing Keyword Page: {kw_file} ---")
            page.goto(url, wait_until="domcontentloaded", timeout=15000)
            page.wait_for_selector("#kwSearchInput", timeout=10000)
            # Test typo query "subwy"
            page.fill("#kwSearchInput", "subwy")
            page.wait_for_timeout(300)
            cards = page.locator("#kwGamesContainer > div:visible, #kwAppsContainer > div:visible").all_text_contents()
            print(f"[{kw_file}] query 'subwy': found {len(cards)} visible cards. Top: {cards[0].strip()[:50]}")
            assert any("Subway" in c for c in cards), f"Subway not found on {kw_file}"

        # 5. Test Non-matching query fallback on index.html
        print("\n--- Testing Non-matching Query Fallback ---")
        page.goto("http://127.0.0.1:8092/index.html", wait_until="domcontentloaded", timeout=15000)
        page.fill("#desktopSearchInput", "xyznotfound999")
        page.wait_for_timeout(300)
        no_res = page.locator("#desktopSearchResults").text_content()
        print(f"Fallback text: '{no_res.strip()[:60]}...'")
        assert "No matching games or apps" in no_res, "Fallback message not displayed"

        browser.close()
        print("\n=== ALL BROWSER PLAYWRIGHT TESTS ON ALL PAGES PASSED 100% SUCCESSFULLY ===")

if __name__ == "__main__":
    run_tests()
