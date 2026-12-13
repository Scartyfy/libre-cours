# Assemble index.html autonome (polices et aperçu intégrés, tailles des fichiers)
import base64, os
D=os.path.dirname(os.path.abspath(__file__)); F=os.path.join(D,'..','src','renderer','fonts')
b64=lambda p: base64.b64encode(open(p,'rb').read()).decode()
s=open(os.path.join(D,'index.src.html'),encoding='utf8').read()
s=s.replace('%%VT323%%',b64(f'{F}/vt323-latin-400-normal.woff2')).replace('%%MONO400%%',b64(f'{F}/ibm-plex-mono-latin-400-normal.woff2')).replace('%%MONO600%%',b64(f'{F}/ibm-plex-mono-latin-600-normal.woff2'))
s=s.replace('%%APERCU%%',b64(os.path.join(D,'apercu.jpg')))
T=os.path.join(D,'telechargements')
for ph,f in [('WIN','Libre-Cours-Setup.zip'),('MAC','Libre-Cours-Mac.zip'),('LINUX','Libre-Cours.AppImage'),('SOURCES','libre-cours-sources.zip')]:
    o=os.path.getsize(os.path.join(T,f)); mo=o/1e6
    fr=f'{mo:.0f} Mo' if mo>=10 else f'{mo:.1f} Mo'.replace('.',','); en=f'{mo:.0f} MB' if mo>=10 else f'{mo:.1f} MB'
    s=s.replace(f'%%TAILLE_{ph}%%',fr).replace(f'%%EN_{ph}%%',en)
assert '%%' not in s, s[s.index('%%')-50:s.index('%%')+50]
open(os.path.join(D,'index.html'),'w',encoding='utf8').write(s)
print('index.html', len(s)//1024, 'Ko')
