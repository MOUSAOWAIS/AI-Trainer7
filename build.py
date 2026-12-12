import re,base64,pathlib
r=pathlib.Path(__file__).parent
h=(r/'index.html').read_text()
h=h.replace('<link rel="stylesheet" href="css/style.css">','<style>\n'+(r/'css/style.css').read_text()+'\n</style>')
h=h.replace('<script src="js/main.js"></script>','<script>\n'+(r/'js/main.js').read_text()+'\n</script>')
h=re.sub(r'assets/([\w-]+\.webp)',lambda m:'data:image/webp;base64,'+base64.b64encode((r/'assets'/m.group(1)).read_bytes()).decode(),h)
out=pathlib.Path('/mnt/user-data/outputs');out.mkdir(exist_ok=True)
(out/'portfolio.html').write_text(h);print(len(h)//1024,'KB')
