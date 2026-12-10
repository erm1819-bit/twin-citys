#!/usr/bin/env python3
"""Builds es/efectos/index.html from effects/index.html. Run from the repo root after the English gallery changes.
The effect pages themselves stay in English; opened with ?lang=es they show Spanish buttons (see effects/fx.js)."""
import re, pathlib

PAIRS = [
    ('<html lang="en">', '<html lang="es">'),
    ('<title>Twin Citys Effects Gallery</title>', '<title>Galería de efectos web · Twin Citys</title>'),
    ('content="Twenty-nine website effects Twin Citys builds for Miami businesses. Watch each one, then tap to try it on your own phone."',
     'content="Veintinueve efectos para páginas web que Twin Citys hace para negocios en Miami. Mira cada uno y tócalo para probarlo en tu teléfono."'),
    ('<link rel="canonical" href="https://twincitys.net/effects/">', '<link rel="canonical" href="https://twincitys.net/es/efectos/">'),
    ('content="Website effects you can try · Twin Citys"', 'content="Efectos web que puedes probar · Twin Citys"'),
    ('content="Scroll, drag, tap and throw. Twenty-nine effects we build for Miami businesses."', 'content="Desliza, arrastra y toca. Veintinueve efectos que hacemos para negocios en Miami."'),
    ('<meta property="og:url" content="https://twincitys.net/effects/">', '<meta property="og:url" content="https://twincitys.net/es/efectos/">'),
    ('<a class="brand" href="https://twincitys.net/">', '<a class="brand" href="/es/">'),
    ('<nav aria-label="Site"><a href="https://twincitys.net/services/websites/">Websites</a><a href="https://twincitys.net/#work">Work</a><a href="/es/efectos/" hreflang="es" lang="es">Español</a><a class="cta" href="/start/">Start a project</a></nav>',
     '<nav aria-label="Sitio"><a href="/es/servicios/paginas-web/">Páginas web</a><a href="/es/#work">Trabajos</a><a href="/effects/" hreflang="en" lang="en">English</a><a class="cta" href="/es/empezar/">Empezar</a></nav>'),
    ('<p class="label">Effects gallery</p><h1>Twenty-nine things your website could do.</h1>', '<p class="label">Galería de efectos</p><h1>Veintinueve cosas que tu página web puede hacer.</h1>'),
    ('Tap any one to try it yourself. Every site we build gets one moment like these. Everything else stays fast and simple, so your phone number and booking button are always one tap away.',
     'Toca cualquiera para probarlo. Cada página que hacemos lleva un momento como estos. Todo lo demás se queda rápido y simple, para que tu teléfono y tu botón de reservar estén siempre a un toque.'),
    ('Which one would you put on your site? Tap one to try it, then hit <b>Want this one?</b>', '¿Cuál pondrías en tu página? Toca uno para probarlo y luego dale a <b>Quiero este</b>.'),
    ('>Want this one?</a>', '>Quiero este</a>'),
    ('<p class="label">Free homepage concept</p>', '<p class="label">Diseño de inicio gratis</p>'),
    ('<h2>Want one of these on your site?</h2>', '<h2>¿Quieres uno de estos en tu página?</h2>'),
    ("Tell us about your business and we'll design a free homepage concept for it, with the effect you picked. If you don't go ahead, you keep it.",
     'Cuéntanos de tu negocio y te diseñamos gratis la página de inicio, con el efecto que escogiste. Si no sigues con nosotros, te la quedas.'),
    ('<a class="btn" href="/start/">Get my free homepage concept <span aria-hidden="true">→</span></a>', '<a class="btn" href="/es/empezar/">Quiero mi diseño gratis <span aria-hidden="true">→</span></a>'),
    ('Every brand and photo on this page is made up for the demo. Yours would use your own.', 'Todas las marcas y fotos de esta página son inventadas para la muestra. La tuya usaría las tuyas.'),
    ('<a href="https://twincitys.net/services/websites/">Web design</a> · <a href="https://twincitys.net/privacy/">Privacy</a>', '<a href="/es/servicios/paginas-web/">Diseño web</a> · <a href="/privacy/">Privacidad</a>'),
    (' · <a href="https://www.designrush.com/agency/digital-marketing" target="_blank" rel="noopener">Check out our listing on DesignRush</a>', ''),  # English pages only
]
HOW = {'Scroll': 'Desliza', 'Rub': 'Frota', 'Tap and throw': 'Toca y lanza', 'Move': 'Mueve', 'Drag': 'Arrastra', 'Scroll fast': 'Desliza rápido', 'Touch': 'Toca', 'Type': 'Escribe', 'Tap': 'Toca', 'Pick': 'Elige'}
TILES = {  # English name -> (Spanish name, Spanish line)
    'Flavor spin': ('Giro de sabores', 'Un solo deslizar gira la lata, cambia la etiqueta y el color de toda la página. Para bebidas, salsas y todo lo que viene en empaque.'),
    'Scroll film': ('Película al deslizar', 'Un video corto que avanza y retrocede cuando deslizas.'),
    'Wipe it clean': ('Límpialo tú', 'Frota la foto de antes y aparece la de después.'),
    'Comes apart': ('Se abre por dentro', 'El producto se abre para mostrar lo que lleva.'),
    'Letter portal': ('Portal de letras', 'Entra por una palabra hasta tu mejor foto.'),
    'Gravity page': ('Página con gravedad', 'Un toque y toda la página se cae.'),
    'Particle scatter': ('Lluvia de puntos', 'Tu logo en 22,000 puntos que puedes soplar.'),
    'Blueprint wipe': ('Del plano a la obra', 'Borra el dibujo para ver el trabajo terminado.'),
    'Spiral gallery': ('Galería en espiral', 'Tus fotos en una cinta que puedes girar.'),
    'Photo tunnel': ('Túnel de fotos', 'Vuela entre tus fotos a toda velocidad.'),
    'Jelly scroll': ('Tarjetas de gelatina', 'Tarjetas de fotos que se doblan al deslizar.'),
    'Product turntable': ('Producto en 360', 'Gira el producto y lee notas en cada lado.'),
    'Flipping menu': ('Menú que pasa páginas', 'Un menú que pasa sus páginas como el de verdad.'),
    'Split story': ('Historia en dos colores', 'El producto cruza una pantalla de dos colores, una palabra grande en cada parada.'),
    'Ingredient bubble': ('Burbuja de ingredientes', 'Tu producto junto a una burbuja de vidrio con lo que lleva dentro.'),
    'Highlight list': ('Lista que se ilumina', 'Cada línea se enciende con su propia foto al deslizar.'),
    'Word wall': ('Muro de palabras', 'Todo lo que ofreces pasa detrás de un buscador; escribe y se ilumina.'),
    'Exploded view': ('Vista por dentro', 'Cada pieza sale flotando con su nombre y luego todo vuelve a su lugar.'),
    'X-ray lens': ('Lente de rayos X', 'Pasa una lente por la pared y mira las tuberías y los cables que hay detrás.'),
    'Before and after': ('Antes y después', 'Arrastra una línea sobre el trabajo: lo viejo de un lado, lo terminado del otro.'),
    'Occasion finder': ('Buscador por ocasión', 'Tres toques eligen el pastel y dejan el pedido escrito como mensaje de texto.'),
    'Seasonal themes': ('Temas de temporada', 'La página se viste sola para cada fiesta según la fecha, incluso las que cambian cada año.'),
    'Build your own': ('Ármalo a tu gusto', 'Apila las bolas, elige lo de arriba y el pedido se escribe solo.'),
    "Today's special": ('Especial del día', 'Un tablero de letras en tu página que cambias escribiendo una sola línea.'),
    'Order ticket form': ('Formulario de comanda', 'Un formulario que imprime cada respuesta en una comanda mientras escribes.'),
    'Text us button': ('Botón de mensaje', 'Un aviso de abierto ahora que lee el reloj, y un botón que te escribe un mensaje.'),
    'Decoding labels': ('Etiquetas que se descifran', 'Un plano en código se vuelve el producto real mientras una línea descifra cada etiqueta.'),
    "Owner's story": ('La historia del dueño', 'Tu historia en tres capítulos, del carrito a la esquina, con botón para saltarla.'),
    'Reviews wall': ('Muro de reseñas', 'Tus reseñas de Google pasan solas; toca una para leerla.'),
}

def build():
    s = pathlib.Path('effects/index.html').read_text()
    for a, b in PAIRS:
        assert a in s, a[:70]
        s = s.replace(a, b)
    def tile(m):
        how, name, line = m.group(1), m.group(2), m.group(3)
        es_name, es_line = TILES[name]
        return '<span class="how">%s</span><span class="cap"><span><b>%s</b><span>%s</span>' % (HOW[how], es_name, es_line)
    s, n = re.subn(r'<span class="how">([^<]*)</span><span class="cap"><span><b>([^<]*)</b><span>([^<]*)</span>', tile, s)
    assert n == len(TILES), n
    s = re.sub(r'aria-label="Want the ([^"]*) effect on your site\?"', lambda m: 'aria-label="Quiero el efecto %s en mi página"' % TILES[m.group(1)][0], s)
    s = re.sub(r'href="([a-z]+)\.html"', r'href="/effects/\1.html?lang=es"', s)          # open the effect with Spanish buttons
    s = s.replace('href="/start/?effect=', 'href="/es/empezar/?effect=')                  # the effect name stays in English so submissions match
    s = s.replace('poster="media/', 'poster="/effects/media/').replace('src="media/', 'src="/effects/media/')
    assert '"/start/' not in s and 'href="spin.html"' not in s
    out = pathlib.Path('es/efectos'); out.mkdir(parents=True, exist_ok=True)
    (out / 'index.html').write_text(s)
    print('wrote es/efectos/index.html')

if __name__ == '__main__':
    build()
