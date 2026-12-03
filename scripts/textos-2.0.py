# Arma release/2.0/textos.html: los textos del kit ya formateados (negrita, títulos, listas) para copiar
# con un botón y pegar en itch.io / Reddit sin asteriscos ni numerales. Uso: python scripts/textos-2.0.py
import html, re
from pathlib import Path
import markdown

R = Path(__file__).resolve().parent.parent / 'release' / '2.0'


def md(texto):
    fotos = []

    def foto(m):
        fotos.append(m.group(1).strip())
        return f'\n\nFOTO{len(fotos) - 1}FOTO\n\n'

    texto = re.sub(r'^\[image: (.+?)\]\s*$', foto, texto, flags=re.M)
    h = markdown.markdown(texto)
    for i, f in enumerate(fotos):
        h = h.replace(f'<p>FOTO{i}FOTO</p>',
                      f'<p class="foto nocopy"><img src="{html.escape(f)}" alt="">Image here: <code>{html.escape(f)}</code></p>')
    return h


def notas(texto):
    m = re.search(r'<!--(.*?)-->', texto, re.S)
    return (m.group(1).strip() if m else ''), re.sub(r'<!--.*?-->\s*', '', texto, flags=re.S)


def caja(titulo, cuerpo, plano=False):
    cont = f'<pre>{html.escape(cuerpo)}</pre>' if plano else cuerpo
    return f'<section><header><h2>{titulo}</h2><button>Copy</button></header><div class="texto">{cont}</div></section>'


bloques = []

nota, dev = notas((R / 'devlog_2.0_en.md').read_text(encoding='utf-8'))
titulo = re.search(r'^Title: (.+)$', nota, re.M).group(1)
dev = re.sub(r'^# .+\n', '', dev, count=1)  # el título va en su propio campo
bloques.append('<h1>itch.io devlog</h1>' + f'<p class="nota">{html.escape(nota)}</p>')
bloques.append(caja('Devlog title', titulo, plano=True))
bloques.append(caja('Devlog text', md(dev)))

nota, desc = notas((R / 'description_en.md').read_text(encoding='utf-8'))
bloques.append('<h1>itch.io game page</h1>' + f'<p class="nota">{html.escape(nota)}</p>')
lema = re.search(r'tagline": (.+)$', nota, re.M).group(1)
bloques.append(caja('Tagline (short description)', lema, plano=True))
bloques.append(caja('Description', md(desc)))
bloques.append(caja('Genre, tags and AI question', (R / 'tags.txt').read_text(encoding='utf-8').strip(), plano=True))

red = (R / 'reddit_post_2.0_en.md').read_text(encoding='utf-8')
cab, resto = red.split('## Title', 1)
tit, cuerpo = resto.split('## Text', 1)
cab = re.sub(r'^# .+\n', '', cab).strip()
bloques.append('<h1>Reddit post</h1>' + f'<p class="nota">{html.escape(cab)}</p>')
bloques.append(caja('Post title', tit.strip(), plano=True))
bloques.append(caja('Post text', md(cuerpo.strip())))

pagina = f'''<!doctype html>
<html lang="en"><head><meta charset="utf-8"><title>Avalancha 2.0: texts to copy</title>
<style>
  body {{ font: 16px/1.55 system-ui, sans-serif; background: #f4f2ee; color: #1d1d1f; max-width: 820px; margin: 0 auto; padding: 24px 16px 80px; }}
  h1 {{ margin: 48px 0 6px; font-size: 26px; }}
  .nota {{ white-space: pre-line; color: #666; font-size: 14px; margin: 0 0 12px; }}
  section {{ background: #fff; border-radius: 12px; box-shadow: 0 1px 4px rgb(0 0 0 / .12); margin: 14px 0; }}
  header {{ display: flex; justify-content: space-between; align-items: center; padding: 10px 16px; border-bottom: 1px solid #eee; position: sticky; top: 0; background: #fff; border-radius: 12px 12px 0 0; }}
  header h2 {{ margin: 0; font-size: 15px; text-transform: uppercase; letter-spacing: .06em; color: #8a5a2b; }}
  button {{ font: inherit; font-weight: 600; padding: 6px 18px; border: 0; border-radius: 8px; background: #e8672a; color: #fff; cursor: pointer; }}
  button.ok {{ background: #2f9e55; }}
  .texto {{ padding: 4px 20px 12px; }}
  pre {{ white-space: pre-wrap; font: inherit; }}
  .foto {{ background: #fff4e6; border: 1px dashed #e8a35a; border-radius: 8px; padding: 8px; font-size: 13px; color: #8a5a2b; }}
  .foto img {{ display: block; max-width: 100%; max-height: 220px; margin-bottom: 6px; border-radius: 4px; }}
</style></head><body>
<p><b>How to use:</b> press <b>Copy</b> and paste straight into itch.io or Reddit. Bold, headings and lists come along; the orange image boxes are left out (they only show where each image goes, so upload that image there).</p>
{"".join(bloques)}
<script>
for (const b of document.querySelectorAll('button')) b.onclick = async () => {{
  const limpio = b.closest('section').querySelector('.texto').cloneNode(true)
  limpio.querySelectorAll('.nocopy').forEach((n) => n.remove())
  const pre = limpio.querySelector('pre'), htmlTxt = pre ? pre.textContent : limpio.innerHTML
  const plano = pre ? pre.textContent : limpio.innerText
  try {{
    await navigator.clipboard.write([new ClipboardItem({{
      'text/html': new Blob([htmlTxt], {{ type: 'text/html' }}), 'text/plain': new Blob([plano], {{ type: 'text/plain' }}) }})])
  }} catch {{
    const tmp = document.body.appendChild(limpio); tmp.style.position = 'fixed'; tmp.style.left = '-9999px'
    const r = document.createRange(); r.selectNodeContents(tmp)
    getSelection().removeAllRanges(); getSelection().addRange(r); document.execCommand('copy'); getSelection().removeAllRanges(); tmp.remove()
  }}
  b.textContent = 'Copied ✓'; b.classList.add('ok')
  setTimeout(() => {{ b.textContent = 'Copy'; b.classList.remove('ok') }}, 1500)
}}
</script></body></html>'''
(R / 'textos.html').write_text(pagina, encoding='utf-8')
print('release/2.0/textos.html')
