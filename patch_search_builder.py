file_path = r"c:\Users\m\Documents\iceymods\build_seo_site.py"
with open(file_path, "r", encoding="utf-8") as f:
    code = f.read()

# 1. Update index.html script tag in update_homepage
old_hp_marker = '    # Adjust keyword count to exactly 30 occurrences of \'iceymods\''
new_hp_marker = '''    if '<script src="js/search.js"></script>' not in content:
        content = content.replace(
            '<script src="app.js"></script>',
            '<script src="js/search.js"></script>\\n  <script src="app.js"></script>'
        )

    # Adjust keyword count to exactly 30 occurrences of 'iceymods\''''

if '<script src="js/search.js"></script>' not in code:
    code = code.replace(old_hp_marker, new_hp_marker, 1)

# 2. Update keyword page search bar HTML
old_kw_search_html = '''      <!-- Search Input -->
      <div class="relative w-96 hidden md:block">
        <svg class="w-5 h-5 theme-text-secondary absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path stroke-linecap="round" d="M20 20l-3.5-3.5"/></svg>
        <input type="text" id="kwSearchInput" placeholder="Search {html.escape(kw)} catalog..." class="w-full theme-bg-secondary theme-text-primary placeholder:text-[#9ca3af] rounded-xl pl-12 pr-4 py-3 text-sm shadow-sm theme-border border focus:outline-none focus:border-[#14d46b] transition" oninput="filterKwCatalog(this.value)" />
      </div>'''

new_kw_search_html = '''      <!-- Search Input -->
      <div class="relative w-full max-w-md">
        <svg class="w-5 h-5 theme-text-secondary absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path stroke-linecap="round" d="M20 20l-3.5-3.5"/></svg>
        <input type="text" id="kwSearchInput" autocomplete="off" placeholder="Search {html.escape(kw)} catalog..." class="w-full theme-bg-secondary theme-text-primary placeholder:text-[#9ca3af] rounded-xl pl-12 pr-4 py-3 text-sm shadow-sm theme-border border focus:outline-none focus:border-[#14d46b] transition" oninput="filterKwCatalog(this.value)" />
        <div id="kwSearchDropdown" class="hidden absolute left-0 right-0 mt-2 theme-bg-secondary border theme-border rounded-2xl shadow-2xl overflow-hidden z-50">
          <div id="kwSearchResults" class="divide-y theme-divide max-h-96 overflow-y-auto custom-scrollbar"></div>
        </div>
      </div>'''

assert old_kw_search_html in code, "Could not find old_kw_search_html"
code = code.replace(old_kw_search_html, new_kw_search_html, 1)

# 3. Add js/search.js script to keyword pages template
old_kw_script = '''  <script>
    function filterKwCatalog(q) {'''

new_kw_script = '''  <script src="js/search.js"></script>
  <script>
    function filterKwCatalog(q) {'''

assert old_kw_script in code, "Could not find old_kw_script"
code = code.replace(old_kw_script, new_kw_script, 1)

with open(file_path, "w", encoding="utf-8") as f:
    f.write(code)

print("build_seo_site.py updated successfully with search improvements!")
