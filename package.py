from pathlib import Path
import os
os.chdir(Path(__file__).parent / 'dist')
import base64
html=Path('index.html').read_text()
css=Path('style.css').read_text().replace('url(0.jpg)','var(--img0)').replace('url(4.jpg)','var(--img4)')
css=css.replace('url(cosmos.png)','var(--cosmos)')
css=':root{--cosmos:url(data:image/png;base64,'+base64.b64encode(Path('cosmos.png').read_bytes()).decode()+');'+''.join('--img%d:url(data:image/jpeg;base64,%s);'%(i,base64.b64encode(Path(str(i)+'.jpg').read_bytes()).decode()) for i in (0,2,3,4))+'}'+css
html=html.replace('<link rel="stylesheet" href="style.css">','<style>'+css+'</style>')
for f in ['data.js','profiles.js','catalog.js','app.js','worlds.js','explore.js']:
 js=Path(f).read_text().replace("url('+(index<6?2:3)+'.jpg)","var(--img'+(index<6?2:3)+')")
 html=html.replace('<script src="'+f+'"></script>','<script>'+js+'</script>')
assert 'script src=' not in html and html.count('data:image/jpeg')==4 and '.jpg' not in html
Path('../../Orbit.html').write_text(html)
