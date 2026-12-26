#!/usr/bin/env python3
"""Offline audit of saved HTML. No network requests, no ad or analytics execution.
Usage: python scripts/audit-commercial-html.py <directory> --output <report.json>
Only actual DOM tags are inspected; serialized React payload strings are not live tags.
"""
import argparse, json, re
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit, unquote
from collections import Counter

COMMERCIAL = re.compile(
    r'(^|\.)(a8\.net|moshimo\.com|afl\.rakuten\.co\.jp|googlesyndication\.com|google-analytics\.com|analytics\.google\.com|googletagmanager\.com|doubleclick\.net)$',re.I)
class Audit(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.commercial=[]; self.links=[]; self.canonical=[]; self.h1=0; self.locales=[]; self.robots=[]; self.statuses=[]
    def handle_starttag(self,tag,attrs):
        a=dict(attrs)
        if tag=='h1': self.h1+=1
        if 'data-purchase-status' in a:self.statuses.append(a['data-purchase-status'])
        if tag=='link':
            if a.get('rel')=='canonical':self.canonical.append(a.get('href'))
            if a.get('rel')=='alternate' and a.get('hreflang'):self.locales.append(a.get('hreflang'))
        if tag=='meta' and a.get('name')=='robots':self.robots.append(a.get('content'))
        for k in ('href','src','srcset','attributionsrc','action','ping'):
            v=a.get(k) or ''
            if not v:continue
            # parse URLs in attributes, including a remote URL embedded in a same-origin image optimizer
            for candidate in re.findall(r'(?:https?:)?//[^\s,\"]+',unquote(v)):
                host=urlsplit('https:'+candidate if candidate.startswith('//') else candidate).hostname or ''
                if COMMERCIAL.search(host):
                    self.commercial.append({'tag':tag,'attribute':k,'host':host})
        if tag=='a':self.links.append(a.get('href'))
    def handle_startendtag(self,tag,attrs): self.handle_starttag(tag,attrs)

def main():
    p=argparse.ArgumentParser();p.add_argument('directory',type=Path);p.add_argument('--output',type=Path,required=True);p.add_argument('--expect-inert',action='store_true');a=p.parse_args()
    rows=[]
    for f in sorted(a.directory.rglob('*.html')):
        if f.name.startswith('_') or f.name in ('404.html','500.html'):continue
        parser=Audit();parser.feed(f.read_text(errors='replace'))
        rows.append({'file':str(f.relative_to(a.directory)),'commercialElements':parser.commercial,'h1':parser.h1,'canonical':parser.canonical,'languages':parser.locales,'robots':parser.robots,'pausedPurchaseNotices':parser.statuses})
    summary={'pages':len(rows),'pagesWithCommercialElements':sum(bool(r['commercialElements']) for r in rows),'commercialElements':sum(len(r['commercialElements']) for r in rows),'pausedNotices':dict(Counter(x for r in rows for x in r['pausedPurchaseNotices']))}
    a.output.write_text(json.dumps({'summary':summary,'pages':rows},indent=2,ensure_ascii=False))
    print(json.dumps(summary,ensure_ascii=False))
    if not rows or (a.expect_inert and summary['commercialElements']):raise SystemExit(1)
if __name__=='__main__':main()
