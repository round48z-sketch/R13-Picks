#!/usr/bin/env python3
"""Read-only affiliate source inventory. No network access or execution of material.
Optional private --reference JSON: {"a8_prefixes": [...], "moshimo_a_id": "..."}.
An unlisted prefix is a manual-review item, never a failed conversion claim.
"""
import argparse,json,re
from pathlib import Path
from collections import Counter
def main():
 p=argparse.ArgumentParser();p.add_argument('--root',type=Path,default=Path('.'));p.add_argument('--reference',type=Path);p.add_argument('--output',type=Path,required=True);a=p.parse_args()
 ref=json.loads(a.reference.read_text()) if a.reference else {}
 rows=[]; counts=Counter()
 for f in sorted((a.root/'content').glob('*.ts')):
  for n,line in enumerate(f.read_text().splitlines(),1):
   for m in re.finditer(r'(?:a8mat=|["\\]+mat["\\]+\s*:\s*["\\]+)([A-Za-z0-9]+\+[A-Za-z0-9]+\+[A-Za-z0-9]+\+[A-Za-z0-9]+)',line):
    full=m[1];prefix='+'.join(full.split('+')[:3]);status='group_match' if prefix in ref.get('a8_prefixes',[]) else 'manual_review'
    counts['A8_'+status]+=1;rows.append({'file':str(f.relative_to(a.root)),'line':n,'network':'A8','prefix':prefix,'status':status})
   for m in re.finditer(r'(?:\?|&(?:amp;)?)a_id=(\d+)',line):
    status='medium_id_match' if m[1]==ref.get('moshimo_a_id') else 'manual_review'
    counts['Moshimo_'+status]+=1;rows.append({'file':str(f.relative_to(a.root)),'line':n,'network':'Moshimo','status':status})
 output={'summary':dict(counts),'rows':rows,'warning':'Source occurrences, not published placements, valid ad original, or tracking success. Validate on official ASP UI.'}
 a.output.write_text(json.dumps(output,indent=2,ensure_ascii=False));print(json.dumps(output['summary']))
if __name__=='__main__':main()
