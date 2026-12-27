"""Builds dist/gvn-public-website.html: the whole site in one file, for previews.
Run: python tools/bundle.py  (standard library only)"""
import re,os,json,base64
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','');OUT=R+'dist/gvn-public-website.html';os.makedirs(R+'dist',exist_ok=True);rd=lambda p:open(R+p,encoding='utf8').read()
mime={'svg':'image/svg+xml','png':'image/png','jpg':'image/jpeg','woff2':'font/woff2'}
uri=lambda p:f"data:{mime[p.rsplit('.',1)[1]]};base64,"+base64.b64encode(open(R+p,'rb').read()).decode()
inline=lambda s:re.sub(r'assets/images/[\w/.-]+\.(?:svg|png|jpg)',lambda m:uri(m[0]) if os.path.exists(R+m[0]) else m[0],s)
pages={}
for f in sorted(os.listdir(R)):
    if f.endswith('.html'):
        h=rd(f);b=re.search(r'<body[^>]*>(.*)</body>',h,re.S)[1];b=re.sub(r'<noscript>.*?</noscript>','',b,flags=re.S)
        pages[f[:-5]]={'title':re.search('<title>(.*?)</title>',h)[1],'body':inline(b),'charts':'charts.js' in h}
css=re.sub(r"url\('\.\./(fonts/[^']+)'\)",lambda m:f"url('{uri('assets/'+m[1])}')",rd('assets/css/fonts.css'))+rd('assets/css/style.css')
def loc(s): return s.replace('location.hash','APP.hash')
main=loc(rd('assets/js/main.js'));charts=rd('assets/js/charts.js');a='document.fonts.ready.then(draw);';assert a in charts
charts=charts.replace(a,'const visit = APP.visit; document.fonts.ready.then(() => { if (visit === APP.visit) draw(); });')
forms=loc(rd('assets/js/forms.js')).replace('location.search','APP.search').replace('location.href = `contact.html?${query}#consultation`;','APP.go(`contact.html?${query}#consultation`);')
app='''
/* Single-file version: swaps pages in place instead of loading .html files. */
const APP = { hash: '', search: '', page: '', visit: 0, off: [] };
[document, window].forEach(t => { const add = t.addEventListener.bind(t); t.addKept = add; t.addEventListener = (e, f, o) => { add(e, f, o); APP.off.push(() => t.removeEventListener(e, f, o)); }; });
APP.show = function (href) {
  const [path, hash = ''] = href.split('#'), [file, query = ''] = path.split('?');
  const page = file.replace('.html', '') || APP.page;
  APP.hash = hash ? '#' + hash : '';
  if (page === APP.page && !query && file === '') {
    window.dispatchEvent(new Event('hashchange'));
    document.getElementById(hash)?.scrollIntoView(); return;
  }
  const p = PAGES[page]; if (!p) return;
  APP.off.splice(0).forEach(f => f());
  APP.page = page; APP.search = query ? '?' + query : ''; APP.visit++;
  document.body.className = ''; document.body.innerHTML = p.body; document.body.dataset.page = page; document.title = p.title;
  window.scrollTo({ top: 0, behavior: 'instant' });
  runLayout(); runMain(); runForms(); if (p.charts) runCharts();
};
APP.go = function (href) {
  APP.show(href);
  try { history.pushState({ href: APP.page + '.html' + APP.search + APP.hash }, ''); } catch (e) { /* previews may block history */ }
};
window.addKept('popstate', e => APP.show(e.state?.href || 'index.html'));
document.addKept('click', e => {
  const a = e.target.closest?.('a[href]');
  if (a && !/^(https?|mailto|tel):/.test(a.getAttribute('href'))) { e.preventDefault(); const h = a.getAttribute('href'); setTimeout(() => APP.go(h)); return; }
  /* Submit by event, so forms also work where a preview blocks real submission */
  const b = e.target.closest?.('button[type="submit"]');
  if (b?.form) { e.preventDefault(); b.form.dispatchEvent(new Event('submit', { cancelable: true, bubbles: true })); }
});
APP.show('index.html');
'''
safe=lambda s:s.replace('</script','<\\/script').replace('<!--','<\\!--')
css=re.sub(r"url\('\.\./(images/[^']+)'\)",lambda m:f"url('{uri('assets/'+m[1])}')",css) # cssimg
js='\n'.join([rd('assets/icons/icons.js'),rd('assets/js/config.js'),inline(rd('assets/js/data.js')),'const PAGES = '+json.dumps(pages,ensure_ascii=False).replace('</','<\\/').replace('<!--','<\\u0021--')+';']+[f'function {n}() {{\n{s}\n}}' for n,s in(('runLayout',inline(rd('assets/js/layout.js'))),('runMain',main),('runCharts',charts),('runForms',forms))]+[app])
open(OUT,'w',encoding='utf8').write(f'''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>GVN Consortium</title>
<link rel="icon" href="{uri('assets/images/logo.svg')}">
<style>
{css}
</style>
<script>{rd('assets/js/theme.js')}</script>
</head>
<body>
<script>{safe(rd('assets/vendor/chart.umd.min.js'))}</script>
<script>
{safe(js)}
</script>
</body>
</html>
''')
print(os.path.getsize(OUT)//1024,'KB')
