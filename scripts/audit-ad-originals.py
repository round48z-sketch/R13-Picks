#!/usr/bin/env python3
"""Offline advertising ledger for citation/issuance review, not conversion measurement.

Scans TS/TSX source (including comparison components), never fetches URLs.
Reference JSON (private) is optional: {"a8": {"prefix": {"program": "...",
"origins": ["https://merchant/path"]}}, "moshimo": [{"a_id":"...", "p_id":"..."}]}.
Outputs hash of source, destination and checks; unknown provenance remains review.
"""
import argparse, collections, hashlib, html, json, re
from pathlib import Path
from urllib.parse import parse_qs, urlsplit

LINK = re.compile(r'(?:https:)?//(?:px\.a8\.net/svt/ejp|af\.moshimo\.com/af/c/click)\?[^"\s<>`]+')
A8JS = re.compile(r'"mat"\s*:\s*"([A-Z0-9+]+)"[^\n]*?"ejp"\s*:\s*"([^"]+)"[^\n]*?"imu"\s*:\s*"([^"]+)"')
def normalize(line):
    return html.unescape(line.replace('\\"','"').replace('h"+"ttps','https'))
def in_scope(dst, origins):
    d=urlsplit(dst)
    for origin in origins:
        o=urlsplit(origin)
        path=o.path.rstrip('/')
        if d.scheme==o.scheme and d.hostname==o.hostname and (not path or d.path==path or d.path.startswith(path+'/')):
            return True
    return False
def classify(network, code, dst, ref):
    if not dst or urlsplit(dst).scheme not in ('http','https'):
        return 'destination_unknown'
    if network=='A8':
        prefix='+'.join(code.split('+')[:3])
        entry=ref.get('a8',{}).get(prefix)
        if not entry:return 'medium_program_unverified'
        return 'scope_match_not_original' if in_scope(dst,entry.get('origins',[])) else 'scope_mismatch'
    return 'medium_program_match_not_original' if any(all(code.get(k)==v for k,v in r.items()) for r in ref.get('moshimo',[])) else 'medium_program_unverified'
def scan(root,ref):
    rows=[]
    for folder in ('content','components','app','lib'):
        for f in sorted((root/folder).rglob('*')):
            if not f.is_file() or f.suffix not in ('.ts','.tsx'):continue
            for n,line in enumerate(f.read_text().splitlines(),1):
                t=normalize(line)
                for m in LINK.finditer(t):
                    href=m[0]; q=parse_qs(urlsplit(href).query)
                    if 'a8mat' in q:
                        net='A8';code=q['a8mat'][0].replace(' ','+');dst=q.get('a8ejpredirect',[''])[0]
                    else:
                        net='Moshimo';code={k:q.get(k,[''])[0] for k in ('a_id','p_id','pc_id','pl_id')};dst=q.get('url',[''])[0]
                    rows.append(dict(file=str(f.relative_to(root)),line=n,network=net,kind='anchor',destination=dst,hash=hashlib.sha256(href.encode()).hexdigest(),status=classify(net,code,dst,ref)))
                for m in A8JS.finditer(t):
                    code,dst,img=m.groups()
                    rows.append(dict(file=str(f.relative_to(root)),line=n,network='A8',kind='javascript_product_image',destination=dst,image=img,hash=hashlib.sha256(m[0].encode()).hexdigest(),status=classify('A8',code,dst,ref)))
    return rows
if __name__=='__main__':
    p=argparse.ArgumentParser();p.add_argument('--root',type=Path,default=Path('.'));p.add_argument('--reference',type=Path);p.add_argument('--output',type=Path,required=True);a=p.parse_args()
    ref=json.loads(a.reference.read_text()) if a.reference else {}
    rows=scan(a.root,ref)
    out={'source_occurrences':len(rows),'unique_hashes':len(set(x['hash'] for x in rows)), 'status':dict(collections.Counter(x['status'] for x in rows)), 'network':dict(collections.Counter(x['network'] for x in rows)),'rows':rows,'limit':'Source occurrences only. Image names and medium/program matches are not proof of original code, rights, availability or attribution.'}
    a.output.write_text(json.dumps(out,ensure_ascii=False,indent=2));print(json.dumps({k:v for k,v in out.items() if k!='rows'},ensure_ascii=False))
    if not rows:raise SystemExit(1)
