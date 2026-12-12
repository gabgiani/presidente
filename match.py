"""Generate the compact comparison dataset with Python 3 using IMF DataMapper extracts."""
import json, math, pathlib, sys, urllib.request
CODES = ['GGXCNL_NGDP','GGXWDG_NGDP','PCPIPCH','NGDP_RPCH','LUR']
def load(code):
    if len(sys.argv)>1:
        return json.loads((pathlib.Path(sys.argv[1])/code).read_text())['values'][code]
    with urllib.request.urlopen('https://www.imf.org/external/datamapper/api/v1/'+code) as src:
        return json.load(src)['values'][code]
data=[load(k) for k in CODES]
countries=set(open('economies.txt').read().split())
def row(k,y):
    return [d.get(k,{}).get(str(y)) for d in data]
base=row('ARG',2023)
def period(k,y):return [row(k,y+t) for t in range(3)]
def ranking(n):
    rs=[]
    for k in sorted(countries-{'ARG'}):
        for year in range(1983,2024):
            r=row(k,year)[:n]
            if None in r:continue
            dist=[abs(x-y)/z for x,y,z in zip(base,r,[2,30,50,3,3])]
            rs.append((math.sqrt(sum(a*a for a in dist)),k,year,max(dist)))
    return dict(n=len(rs),countries=len(set(x[1] for x in rs)),inside=sum(x[3]<=1 for x in rs),
                top=[dict(code=k,start=y,distance=round(d,3),rows=period(k,y)) for d,k,y,_ in sorted(rs)[:6]])
out=dict(codes=CODES,calendar={k:period(k,2023) for k in ['ARG','GBR','URY']},
         windows={k:period(k,y) for k,y in [('ARG',2023),('GBR',2009),('URY',2019)]},
         ranks={n:ranking(n) for n in [4,5]})
pathlib.Path('docs/match.json').write_text(json.dumps(out,indent=1)+'\n')
for k,r in out['ranks'].items():print(k,r['countries'],r['n'],r['inside'],[(t['code'],t['start']) for t in r['top']])
