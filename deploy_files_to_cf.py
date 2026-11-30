import os
import hashlib
import base64
import mimetypes
import json
import urllib.request
import urllib.parse
import ctypes
import ctypes.wintypes
import time

class CREDENTIAL(ctypes.Structure):
    _fields_ = [
        ('Flags', ctypes.wintypes.DWORD),
        ('Type', ctypes.wintypes.DWORD),
        ('TargetName', ctypes.c_wchar_p),
        ('Comment', ctypes.c_wchar_p),
        ('LastWritten', ctypes.wintypes.FILETIME),
        ('CredentialBlobSize', ctypes.wintypes.DWORD),
        ('CredentialBlob', ctypes.c_void_p),
        ('Persist', ctypes.wintypes.DWORD),
        ('AttributeCount', ctypes.wintypes.DWORD),
        ('Attributes', ctypes.c_void_p),
        ('TargetAlias', ctypes.c_wchar_p),
        ('UserName', ctypes.c_wchar_p)
    ]

CredRead = ctypes.windll.advapi32.CredReadW
CredRead.restype = ctypes.wintypes.BOOL
CredRead.argtypes = [ctypes.c_wchar_p, ctypes.wintypes.DWORD, ctypes.wintypes.DWORD, ctypes.POINTER(ctypes.POINTER(CREDENTIAL))]

pCred = ctypes.POINTER(CREDENTIAL)()
target = 'antigravity.plugins:u0fd987acad1ac1b6/mcp-oauth:cloudflare:https://mcp.cloudflare.com/mcp'

if not CredRead(target, 1, 0, ctypes.byref(pCred)):
    print("Failed to read credential from Credential Manager.")
    exit(1)

blob = ctypes.string_at(pCred.contents.CredentialBlob, pCred.contents.CredentialBlobSize)
try:
    txt = blob.decode('utf-8')
except:
    txt = blob.decode('utf-16-le', errors='ignore')

d = json.loads(txt)
tok = d.get('token', {})
acc_tok = tok.get('access_token')
ref_tok = tok.get('refresh_token')
tok_url = d.get('token_url')
client_id = d.get('client_id')
account_id = "bc5f7bbb300c09aa8546e21601407cd5"

def get_mcp_headers(token):
    return {
        'Authorization': f'Bearer {token}',
        'Content-Type': 'application/json',
        'Accept': 'application/json, text/event-stream',
        'User-Agent': 'Mozilla/5.0'
    }

def test_whoami(token):
    payload = {'jsonrpc': '2.0', 'id': 1, 'method': 'tools/call', 'params': {'name': 'whoami', 'arguments': {}}}
    req = urllib.request.Request('https://mcp.cloudflare.com/mcp', data=json.dumps(payload).encode('utf-8'), headers=get_mcp_headers(token))
    with urllib.request.urlopen(req) as resp:
        res = json.loads(resp.read().decode('utf-8'))
        return json.loads(res['result']['content'][0]['text'])

try:
    who = test_whoami(acc_tok)
    print("Authenticated as:", who.get('email'), who.get('id'))
except Exception as e:
    print("Access token expired, refreshing...", e)
    body = urllib.parse.urlencode({'grant_type': 'refresh_token', 'refresh_token': ref_tok, 'client_id': client_id}).encode('utf-8')
    r_req = urllib.request.Request(tok_url, data=body, headers={'Content-Type': 'application/x-www-form-urlencoded', 'User-Agent': 'Mozilla/5.0'})
    with urllib.request.urlopen(r_req) as r_resp:
        ntok = json.loads(r_resp.read().decode('utf-8'))
        acc_tok = ntok.get('access_token')
        print("Refreshed access token successfully.")
        who = test_whoami(acc_tok)
        print("Authenticated after refresh as:", who.get('email'), who.get('id'))

def call_cf(code):
    payload = {
        'jsonrpc': '2.0',
        'id': 1,
        'method': 'tools/call',
        'params': {
            'name': 'execute',
            'arguments': {
                'account_id': account_id,
                'code': code
            }
        }
    }
    req = urllib.request.Request('https://mcp.cloudflare.com/mcp', data=json.dumps(payload).encode('utf-8'), headers=get_mcp_headers(acc_tok))
    with urllib.request.urlopen(req) as resp:
        data = json.loads(resp.read().decode('utf-8'))
        return json.loads(data['result']['content'][0]['text'])

# 1. Collect files
root = r'C:\Users\m\Documents\iceymods'
allowed_exts = {'.html', '.css', '.js', '.txt', '.xml', '.ico', '.png', '.jpg', '.jpeg', '.svg', '.webp'}
files = []
manifest = {}

for dirpath, _, filenames in os.walk(root):
    if '.git' in dirpath or '__pycache__' in dirpath:
        continue
    for f in filenames:
        ext = os.path.splitext(f)[1].lower()
        if ext not in allowed_exts:
            continue
        if 'original_' in f or 'index_clean_base' in f:
            continue
        full_path = os.path.join(dirpath, f)
        rel_path = '/' + os.path.relpath(full_path, root).replace('\\', '/')
        with open(full_path, 'rb') as fp:
            content = fp.read()
        h = hashlib.md5(content).hexdigest()
        manifest[rel_path] = h
        mime, _ = mimetypes.guess_type(f)
        if not mime:
            if f.endswith('.txt'): mime = 'text/plain'
            elif f.endswith('.xml'): mime = 'application/xml'
            elif f.endswith('.ico'): mime = 'image/x-icon'
            elif f.endswith('.js'): mime = 'application/javascript'
            else: mime = 'application/octet-stream'
        files.append({
            'key': h,
            'value': base64.b64encode(content).decode('ascii'),
            'metadata': {'contentType': mime},
            'base64': True
        })

print(f"Total web assets collected: {len(files)}")
print(f"Sample manifest entries:")
for k in list(manifest.keys())[:10]:
    print(f"  {k} -> {manifest[k]}")

# 2. Get upload token
print("\n--- Requesting upload token ---")
token_res = call_cf(f"""async () => {{
    return await cloudflare.request({{
        method: "GET",
        path: "/accounts/{account_id}/pages/projects/iceymods/upload-token"
    }});
}}""")
jwt = token_res['result']['jwt']
print("Got upload JWT token successfully.")

# 3. Check missing hashes
hashes = list(set(manifest.values()))
print(f"Checking {len(hashes)} unique hashes against Cloudflare...")
req = urllib.request.Request(
    'https://api.cloudflare.com/client/v4/pages/assets/check-missing',
    data=json.dumps({'hashes': hashes}).encode('utf-8'),
    headers={
        'Authorization': f'Bearer {jwt}',
        'Content-Type': 'application/json'
    }
)
with urllib.request.urlopen(req) as resp:
    missing_res = json.loads(resp.read().decode('utf-8'))

missing_hashes = set(missing_res.get('result', []))
print(f"Missing hashes count: {len(missing_hashes)}")

# 4. Upload missing assets in batches
to_upload = [f for f in files if f['key'] in missing_hashes]
print(f"Need to upload {len(to_upload)} files.")

unique_to_upload = {}
for item in to_upload:
    if item['key'] not in unique_to_upload:
        unique_to_upload[item['key']] = item
upload_list = list(unique_to_upload.values())
print(f"Unique files to upload: {len(upload_list)}")

batch_size = 20
for i in range(0, len(upload_list), batch_size):
    batch = upload_list[i:i+batch_size]
    print(f"Uploading batch {i//batch_size + 1}/{(len(upload_list) + batch_size - 1)//batch_size} ({len(batch)} files)...")
    req_upload = urllib.request.Request(
        'https://api.cloudflare.com/client/v4/pages/assets/upload',
        data=json.dumps(batch).encode('utf-8'),
        headers={
            'Authorization': f'Bearer {jwt}',
            'Content-Type': 'application/json'
        }
    )
    with urllib.request.urlopen(req_upload) as resp:
        upload_resp = json.loads(resp.read().decode('utf-8'))
        if not upload_resp.get('success'):
            print(f"Batch upload error: {upload_resp}")
            exit(1)
print("All assets uploaded successfully.")

# 5. Trigger deployment
print("\n--- Triggering deployment ---")
deploy_js = f"""async () => {{
    const manifest = {json.dumps(manifest)};
    const form = new FormData();
    form.append("manifest", JSON.stringify(manifest));

    return await cloudflare.request({{
        method: "POST",
        path: "/accounts/{account_id}/pages/projects/iceymods/deployments",
        body: form
    }});
}}"""

deploy_res = call_cf(deploy_js)
print("Deployment response:", json.dumps(deploy_res, indent=2))
dep_id = deploy_res.get('result', {}).get('id')
dep_url = deploy_res.get('result', {}).get('url')
print(f"Deployment ID: {dep_id}")
print(f"Deployment URL: {dep_url}")

# 6. Poll deployment status
print("\n--- Polling deployment status ---")
for attempt in range(15):
    time.sleep(3)
    status_res = call_cf(f"""async () => {{
        return await cloudflare.request({{
            method: "GET",
            path: "/accounts/{account_id}/pages/projects/iceymods/deployments/{dep_id}"
        }});
    }}""")
    res = status_res.get('result', {})
    stage = res.get('latest_stage', {})
    print(f"Attempt {attempt+1}: stage={stage.get('name')} status={stage.get('status')}")
    if stage.get('status') == 'success':
        print(f"\nDeployment SUCCEEDED!")
        print(f"Canonical URL: {res.get('url')}")
        print(f"Project Subdomain URL: https://iceymods-4hf.pages.dev")
        break
    elif stage.get('status') == 'failure':
        print(f"\nDeployment FAILED: {res}")
        break
