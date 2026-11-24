import os
import re

base = r'c:\Users\m\Documents\iceymods'

slug_map = {
  23: 'pokemon-go-spoofer',
  2: 'summertime-saga',
  10: 'cod-mobile-mod-menu',
  8: 'altstore',
  11: 'dls-26-mod-menu',
  14: 'free-fire-mod',
  3: 'zooba-mod',
  4: 'match-master-mod',
  12: 'truck-simulator-ultimate-mod',
  26: 'grand-theft-auto-vi',
  1: 'bitlife-mod',
  6: 'happymod',
  25: 'delta-executor',
  5: 'baseball-9-mod',
  7: 'subway-surfers-mod',
  18: 'tomodachi-life-living-the-dream',
  16: 'geode',
  13: 'roblox-mod-menu',
  22: 'fnf-mobile-mods',
  20: 'block-blast-mod',
  17: 'subway-surfers-city-mod',
  15: 'nulls-brawl',
  24: 'coin-master-mods',
  19: 'projector-app',
  21: 'stardew-valley-mods'
}

# 1. Update data.js
data_js_path = os.path.join(base, 'data.js')
with open(data_js_path, 'r', encoding='utf-8') as f:
    content = f.read()

for item_id, slug in slug_map.items():
    target = f'id: {item_id},'
    replacement = f'id: {item_id},\n    slug: "{slug}",'
    if f'slug: "{slug}"' not in content:
        content = content.replace(target, replacement, 1)

with open(data_js_path, 'w', encoding='utf-8') as f:
    f.write(content)
print("Updated data.js with slugs.")

# 2. Update app.js so cards have clickable links directly to app/{slug}.html
app_js_path = os.path.join(base, 'app.js')
with open(app_js_path, 'r', encoding='utf-8') as f:
    app_js = f.read()

# Replace game card title
old_game_title = """        <h3 class="text-sm font-semibold theme-text-primary leading-snug line-clamp-2 min-h-[2.5rem] flex items-center justify-center">
          ${game.name}
        </h3>"""

new_game_title = """        <h3 class="text-sm font-semibold theme-text-primary leading-snug line-clamp-2 min-h-[2.5rem] flex items-center justify-center">
          <a href="app/${game.slug}.html" class="hover:theme-accent-text transition" onclick="event.stopPropagation()">${game.name}</a>
        </h3>"""

if old_game_title in app_js:
    app_js = app_js.replace(old_game_title, new_game_title)

# Replace app card title
old_app_title = """          <h3 class="text-sm font-semibold theme-text-primary leading-snug truncate">${app.name}</h3>"""
new_app_title = """          <h3 class="text-sm font-semibold theme-text-primary leading-snug truncate">
            <a href="app/${app.slug}.html" class="hover:theme-accent-text transition" onclick="event.stopPropagation()">${app.name}</a>
          </h3>"""

if old_app_title in app_js:
    app_js = app_js.replace(old_app_title, new_app_title)

# Update modal to set direct page link
if 'modalDirectLink' not in app_js:
    app_js = app_js.replace('category.textContent = item.categoryLabel;', 'category.textContent = item.categoryLabel;\n    var dirLink = document.getElementById("modalDirectLink"); if (dirLink) dirLink.href = "app/" + item.slug + ".html";')

with open(app_js_path, 'w', encoding='utf-8') as f:
    f.write(app_js)
print("Updated app.js with direct links.")
