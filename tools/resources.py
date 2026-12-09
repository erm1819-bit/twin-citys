#!/usr/bin/env python3
"""Builds /resources/ and /es/recursos/ (free resources for Miami small business owners).
Run from the repo root:  python3 tools/resources.py
Header, footer and base styles are lifted from the Google check pages so the two stay in step.
Every entry was checked on the date in CHECKED; re-check the links and update that date before re-running."""
import json, pathlib, html

CHECKED = {'iso': '2026-12-02', 'en': 'December 2026', 'es': 'diciembre de 2026'}

# (name, url, English line, Spanish line, optional tag EN, optional tag ES)
SECTIONS = [
    {
        'id': 'help', 'en': 'Free business help', 'es': 'Ayuda gratis para tu negocio',
        'en_sub': 'People who will sit down with you and help you plan, fix and grow. Most of it costs nothing.',
        'es_sub': 'Gente que se sienta contigo y te ayuda a planear, arreglar y crecer. Casi todo es gratis.',
        'items': [
            ('Florida SBDC at FIU', 'https://business.fiu.edu/centers/sbdc/',
             'Confidential, no-cost one-on-one consulting on money, marketing and operations for businesses in Miami-Dade and Monroe. They do not lend money, but they help you get ready to ask for it.',
             'Asesoría privada y sin costo, uno a uno, sobre dinero, mercadeo y operaciones para negocios en Miami-Dade y Monroe. No prestan dinero, pero te ayudan a prepararte para pedirlo.', '', ''),
            ('SCORE Miami Dade', 'https://www.score.org/miamidade',
             'Free, confidential mentoring from retired and working business owners and executives, plus workshops that are free or low cost. Good for a first business plan or a second opinion.',
             'Mentores gratis y confidenciales: dueños de negocio y ejecutivos con experiencia. También dan talleres gratis o de bajo costo. Sirve para tu primer plan de negocio o para una segunda opinión.', '', ''),
            ('STRIVE305 (Miami-Dade County)', 'https://wwwx.miamidade.gov/global/government/mayor/strive305/home.page',
             "The County's small business hub: a resource guide, an events calendar, classes and bootcamps, mentors, and a Vendor Academy for businesses that want to sell to the County.",
             'El centro del Condado para pequeños negocios: guía de recursos, calendario de eventos, clases, mentores y una Vendor Academy para negocios que quieren venderle al Condado.', '', ''),
            ('Carrie P. Meek Entrepreneurial Education Center (Miami Dade College)', 'https://mdc.edu/meek/',
             "MDC's entrepreneurship campus in Liberty City, with seminars, workshops and a start-up venture program that has scholarships. MDC's free Build Up program for community founders held its first group here in 2026.",
             'El campus de emprendimiento de MDC en Liberty City, con seminarios, talleres y un programa para abrir tu negocio que ofrece becas. El programa gratis Build Up de MDC, para fundadores de la comunidad, tuvo aquí su primer grupo en 2026.', '', ''),
            ('Miami-Dade Public Library business resources', 'https://www.mdpls.org/business-resources',
             'Free with a library card: LinkedIn Learning courses, The Wall Street Journal, and business databases for finding customers and studying your market. The Main Library also helps with patent and trademark searches.',
             'Gratis con tu tarjeta de la biblioteca: cursos de LinkedIn Learning, The Wall Street Journal y bases de datos para buscar clientes y estudiar tu mercado. La Biblioteca Principal también ayuda con búsquedas de patentes y marcas.', '', ''),
            ('Miami-Dade County Small Business Development', 'https://www.miamidade.gov/smallbusiness/enterprise-programs.asp',
             'Certifies local firms as Small Business Enterprises so they can compete for County contracts in goods and services, construction, and architecture and engineering. It also runs free training webinars.',
             'Certifica negocios locales como Small Business Enterprise para competir por contratos del Condado en bienes y servicios, construcción, y arquitectura e ingeniería. También da seminarios web gratis.', '', ''),
            ('Prospera', 'https://prosperausa.org/',
             'A nonprofit that gives bilingual business training and one-on-one consulting to Hispanic entrepreneurs, with an office in Doral that serves all of Miami-Dade.',
             'Organización sin fines de lucro que da capacitación y asesoría uno a uno, en español e inglés, a emprendedores hispanos. Tiene oficina en Doral y atiende todo Miami-Dade.', '', ''),
            ('Axis Helps Miami', 'https://axishelps.org/city-of-miami',
             'A free, independent guide that keeps a running list of grants, loans, free advice and training for Miami businesses, in English, Spanish and Haitian Creole. A good first stop to see what is open right now.',
             'Una guía gratis e independiente con la lista al día de ayudas, préstamos, asesoría y clases para negocios de Miami, en español, inglés y creole haitiano. Buen primer paso para ver qué está abierto hoy.', '', ''),
            ('Miami-Dade Beacon Council', 'https://www.beaconcouncil.com/',
             "The County's economic development organization. Its site points new and existing small businesses to local resources and technical help.",
             'La organización de desarrollo económico del Condado. Su página guía a negocios nuevos y existentes hacia recursos locales y ayuda técnica.', '', ''),
            ('The Launch Pad (University of Miami)', 'https://launchpad.miami.edu/',
             'Mentoring, workshops and consulting for founders. It is only for current University of Miami students, alumni, faculty and staff.',
             'Mentoría, talleres y asesoría para fundadores. Es solo para estudiantes actuales, exalumnos, profesores y empleados de la Universidad de Miami.', 'UM community only', 'Solo comunidad de UM'),
            ('Endeavor Miami', 'https://endeavormiami.org/',
             'Selects and supports founders of companies that are already growing fast. Worth knowing about once you have a team and real revenue; it is not for brand-new businesses.',
             'Escoge y apoya a fundadores de empresas que ya están creciendo rápido. Vale la pena conocerlo cuando ya tienes equipo e ingresos; no es para negocios que apenas empiezan.', 'For fast-growing companies', 'Para empresas en crecimiento'),
            ('Florida Memorial University Center for Entrepreneurship', 'https://www.fmu.edu/fmu-opens-new-center-for-entrepreneurship-at-the-sistrunk-marketplace/',
             'Business forums, coaching and networking events for aspiring entrepreneurs, run from the Sistrunk Marketplace in Fort Lauderdale.',
             'Foros de negocio, coaching y eventos para conocer gente, para quienes quieren emprender. Funciona en el Sistrunk Marketplace en Fort Lauderdale.', 'Broward', 'Broward'),
        ],
    },
    {
        'id': 'money', 'en': 'Grants and loans', 'es': 'Ayudas y préstamos',
        'en_sub': 'Money programs open and close all year. Each one below is real and recurring, but always confirm dates with the program before you plan around it.',
        'es_sub': 'Los programas de dinero abren y cierran todo el año. Los de abajo son reales y se repiten, pero confirma las fechas con cada programa antes de contar con ellos.',
        'items': [
            ('City of Miami: Economic Initiatives + ACCESS Miami', 'https://www.miami.gov/My-Government/Departments/Human-Services/Economic-Initiatives-ACCESS-Miami',
             "The City's list of small business money: a micro-lending partner for owners who can't get a bank loan, micro-enterprise loans of $5,000 to $25,000, and a regional revolving loan fund of $50,000 to $300,000 for businesses that are expanding.",
             'La lista de la Ciudad con dinero para pequeños negocios: un socio de micropréstamos para dueños que no consiguen préstamo de banco, préstamos de $5,000 a $25,000 para microempresas, y un fondo regional de $50,000 a $300,000 para negocios que están creciendo.', '', ''),
            ('Mom and Pop Small Business Grant (Miami-Dade County)', 'https://www.miami.gov/My-Government/Departments/Human-Services/Economic-Initiatives-ACCESS-Miami',
             'A yearly County grant given out by commission district to businesses open at least one year. Applications usually open in January and it was closed when we checked, so mark your calendar.',
             'Una ayuda anual del Condado que se reparte por distrito a negocios con al menos un año abiertos. Las solicitudes casi siempre abren en enero y estaba cerrada cuando revisamos, así que apúntalo en tu calendario.',
             'Usually opens in January', 'Casi siempre abre en enero'),
            ('City of Miami neighborhood grants', 'https://axishelps.org/city-of-miami',
             'Several neighborhood agencies give grants on a rolling basis while funds last, including the Little Haiti Revitalization Trust and the Omni and Southeast Overtown/Park West redevelopment agencies. Axis Helps keeps the current list.',
             'Varias agencias de barrio dan ayudas todo el año mientras haya fondos, como el Little Haiti Revitalization Trust y las agencias de Omni y Southeast Overtown/Park West. Axis Helps mantiene la lista al día.',
             'Rolling, while funds last', 'Todo el año, mientras haya fondos'),
            ('Miami Bayside Foundation', 'https://miamibaysidefoundation.org/',
             'A nonprofit that runs loan programs and business training for minority-owned businesses in the City of Miami.',
             'Organización sin fines de lucro con programas de préstamos y capacitación para negocios de minorías en la Ciudad de Miami.', '', ''),
            ('SBA loans: the basics', 'https://www.sba.gov/funding-programs/loans/7a-loans',
             'The SBA does not lend to you directly. It guarantees loans that banks and other lenders make, which makes a yes more likely. Its main loan, the 7(a), goes up to $5 million and can pay for equipment, working capital or buying a business.',
             'La SBA no te presta directo. Garantiza préstamos que hacen bancos y otros prestamistas, y eso hace más fácil que te digan que sí. Su préstamo principal, el 7(a), llega hasta $5 millones y sirve para equipo, capital de trabajo o comprar un negocio.', '', ''),
            ('SBA Lender Match', 'https://www.sba.gov/funding-programs/loans/lender-match-connects-you-lenders',
             'A free SBA tool that connects you with lenders that make SBA-backed loans, so you do not have to call banks one by one.',
             'Una herramienta gratis de la SBA que te conecta con prestamistas que dan préstamos respaldados por la SBA, para que no tengas que llamar banco por banco.', '', ''),
        ],
    },
    {
        'id': 'online', 'en': 'Get found online for free', 'es': 'Que te encuentren en internet, gratis',
        'en_sub': 'Four free listings that put your name, hours and phone number where customers are already looking.',
        'es_sub': 'Cuatro perfiles gratis que ponen tu nombre, horario y teléfono donde tus clientes ya están buscando.',
        'items': [
            ('Google Business Profile', 'https://www.google.com/business/',
             'Your free listing on Google Search and Google Maps. Add your hours, phone, photos and services, and answer your reviews. For most local businesses this is the most important one.',
             'Tu perfil gratis en Google y Google Maps. Pon tu horario, teléfono, fotos y servicios, y contesta tus reseñas. Para casi todo negocio local, este es el más importante.', '', ''),
            ('Bing Places for Business', 'https://www.bingplaces.com/',
             "Microsoft's free listing for Bing and its maps. It can copy your details over from your Google profile, so it takes a few minutes.",
             'El perfil gratis de Microsoft para Bing y sus mapas. Puede copiar tus datos desde tu perfil de Google, así que toma pocos minutos.', '', ''),
            ('Apple Business Connect', 'https://www.apple.com/business/connect/',
             'Claim your free place card in Apple Maps so iPhone users see the right hours, photos and phone number when they look you up or ask Siri.',
             'Reclama tu ficha gratis en Apple Maps para que quienes usan iPhone vean bien tu horario, fotos y teléfono cuando te buscan o le preguntan a Siri.', '', ''),
            ('Yelp for Business', 'https://business.yelp.com/',
             'Claim your free Yelp page to fix your details, add photos and reply to reviews. You do not have to buy ads to do any of that.',
             'Reclama tu página gratis en Yelp para corregir tus datos, subir fotos y contestar reseñas. No tienes que pagar anuncios para hacer nada de eso.', '', ''),
        ],
    },
    {
        'id': 'tools', 'en': 'Our own free tools', 'es': 'Nuestras herramientas gratis',
        'en_sub': 'Three things we built that you can use right now, no sign-up.',
        'es_sub': 'Tres cosas que hicimos y que puedes usar ahora mismo, sin registrarte.',
        'items': [
            ('Google check', '/check/|/es/chequeo/',
             'Look your business up the way a customer does and check seven things on Google in about two minutes.',
             'Busca tu negocio como lo haría un cliente y revisa siete cosas en Google en unos dos minutos.', '', ''),
            ('Ad break-even calculator', '/break-even/|/es/calculadora/',
             'Works out the most you can pay for a lead before your ads start losing money.',
             'Calcula lo máximo que puedes pagar por un cliente antes de que tus anuncios pierdan dinero.', '', ''),
            ('Website effects gallery', '/effects/|/es/efectos/',
             'Twenty-four things a website can do, like a menu that turns its pages. Tap any one to try it on your phone.',
             'Veinticuatro cosas que una página web puede hacer, como un menú que pasa sus páginas. Toca cualquiera para probarla en tu teléfono.', '', ''),
        ],
    },
]
ES_NAMES = {'Google check': 'Chequeo de Google', 'Ad break-even calculator': 'Calculadora de anuncios', 'Website effects gallery': 'Galería de efectos web',
            'SBA loans: the basics': 'Préstamos de la SBA: lo básico', 'City of Miami neighborhood grants': 'Ayudas de barrio de la Ciudad de Miami',
            'Mom and Pop Small Business Grant (Miami-Dade County)': 'Mom and Pop Small Business Grant (Condado de Miami-Dade)',
            'Miami-Dade Public Library business resources': 'Recursos de negocio de la Biblioteca Pública de Miami-Dade'}

T = {
    'en': dict(path='/resources/', other='/es/recursos/', title='Free resources for Miami small business owners · Twin Citys',
               desc='Free small business help in Miami, checked %s: free mentors and consulting, grants and loans, and free listings that get you found on Google and Maps.',
               og='Free help for Miami small business owners, in one place.', label='Free resources', h1='Free resources for Miami small business owners',
               lede="Running a business in Miami is a lot. Here's free help that's actually out there, checked %s.", checked='Last checked: %s',
               jump='Jump to', visit='Visit', ours='Open', tip_h='How to ask customers for Google reviews',
               tip=['Ask every customer, right after the job or the meal, while it is fresh. A printed card or a text with your review link makes it one tap.',
                    "Ask all of them, not only the happy ones. Asking just your happy customers, or steering unhappy ones away, is called review gating and it breaks Google's rules. So does offering a discount or a freebie for a review.",
                    'Reply to every review, good or bad, in a sentence or two. People read the replies.'],
               tip_link="Read Google's review rules", note='We are not paid by anyone on this list and it is not legal or financial advice. Programs change, so confirm the details with each one. See something out of date?',
               note_link='Tell us', end_h='Want help with your website or Google profile?', end_p="We'll make a free homepage concept for your business.", end_btn='Get my free homepage concept',
               start='/start/', home='/', crumb='Free resources', schema_name='Free resources for Miami small business owners', locale='en-US'),
    'es': dict(path='/es/recursos/', other='/resources/', title='Recursos gratis para dueños de pequeños negocios en Miami · Twin Citys',
               desc='Ayuda gratis para pequeños negocios en Miami, revisada en %s: mentores y asesoría gratis, ayudas y préstamos, y perfiles gratis para que te encuentren en Google y Maps.',
               og='Ayuda gratis para dueños de pequeños negocios en Miami, en un solo lugar.', label='Recursos gratis', h1='Recursos gratis para dueños de pequeños negocios en Miami',
               lede='Llevar un negocio en Miami es mucho trabajo. Aquí tienes ayuda gratis que de verdad existe, revisada en %s.', checked='Última revisión: %s',
               jump='Ir a', visit='Visitar', ours='Abrir', tip_h='Cómo pedirle reseñas de Google a tus clientes',
               tip=['Pídesela a cada cliente, justo después del trabajo o de la comida, cuando lo tiene fresco. Una tarjeta impresa o un mensaje con tu enlace de reseñas lo deja a un toque.',
                    'Pídesela a todos, no solo a los contentos. Pedirla solo a los clientes contentos, o desviar a los que no lo están, va contra las reglas de Google. También ofrecer un descuento o un regalo a cambio de una reseña.',
                    'Contesta cada reseña, buena o mala, en una o dos frases. La gente lee las respuestas.'],
               tip_link='Lee las reglas de reseñas de Google', note='Nadie en esta lista nos paga, y esto no es consejo legal ni financiero. Los programas cambian, así que confirma los detalles con cada uno. Muchas de estas páginas están en inglés. ¿Ves algo viejo?',
               note_link='Avísanos', end_h='¿Quieres ayuda con tu página web o tu perfil de Google?', end_p='Te hacemos gratis el diseño de la página de inicio de tu negocio.', end_btn='Quiero mi diseño gratis',
               start='/es/empezar/', home='/es/', crumb='Recursos gratis', schema_name='Recursos gratis para dueños de pequeños negocios en Miami', locale='es-US'),
}

CSS = '''
/* resources page */
.hero h1 { max-width: 16ch; }
.checked { margin: 22px 0 0; color: var(--stone); font-size: 13px; letter-spacing: .04em; }
.jump { display: flex; flex-wrap: wrap; gap: 8px; margin: 26px 0 0; padding: 0; list-style: none; }
.jump a { display: inline-flex; align-items: center; min-height: 40px; padding: 0 16px; border: 1px solid var(--line); border-radius: 999px; color: var(--ivory); font-size: 13px; text-decoration: none; }
.jump a:hover, .jump a:focus-visible { border-color: var(--ivory); outline: none; }
.res { padding: clamp(44px, 7vw, 84px) 0 0; }
.res h2 { margin: 12px 0 0; font-size: clamp(26px, 3.6vw, 44px); font-weight: 500; letter-spacing: -.03em; line-height: 1.05; }
.res > p.sub { margin: 12px 0 0; max-width: 60ch; color: var(--stone); }
.cards { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; margin: 26px 0 0; padding: 0; list-style: none; }
.card { display: flex; flex-direction: column; gap: 10px; min-width: 0; padding: 22px; border: 1px solid var(--line); border-radius: 14px; background: rgba(232,227,217,.03); }
.card h3 { margin: 0; font-size: 18px; font-weight: 600; letter-spacing: -.01em; line-height: 1.25; }
.card p { margin: 0; color: var(--stone); font-size: 15px; line-height: 1.5; }
.card .tag { align-self: flex-start; padding: 4px 10px; border-radius: 999px; background: rgba(232,227,217,.1); color: var(--ivory); font-size: 11px; font-weight: 500; letter-spacing: .08em; text-transform: uppercase; }
.card a { margin-top: auto; align-self: flex-start; padding-top: 4px; color: var(--ivory); font-size: 14px; font-weight: 500; text-underline-offset: 4px; overflow-wrap: anywhere; }
.tip { margin: 12px 0 0; padding: 24px; border: 1px solid var(--line); border-radius: 14px; }
.tip h3 { margin: 0 0 12px; font-size: 18px; font-weight: 600; }
.tip ol { margin: 0; padding-left: 20px; color: var(--stone); font-size: 15px; } .tip li + li { margin-top: 8px; }
.tip a { display: inline-block; margin-top: 14px; color: var(--ivory); font-size: 14px; text-underline-offset: 4px; }
.fine { margin: clamp(40px, 6vw, 64px) 0 0; max-width: 70ch; color: var(--stone-dim, #8a857c); font-size: 13px; } .fine a { color: var(--stone); }
.endcta { margin: clamp(40px, 6vw, 72px) 0 clamp(48px, 8vw, 96px); padding: clamp(28px, 5vw, 48px); border: 1px solid var(--line); border-radius: 18px; text-align: center; }
.endcta h2 { margin: 0 auto; max-width: 20ch; font-size: clamp(24px, 3.4vw, 40px); font-weight: 500; letter-spacing: -.03em; line-height: 1.08; }
.endcta p { margin: 12px auto 22px; color: var(--stone); }
@media (max-width: 720px) { .cards { grid-template-columns: 1fr; } .card { padding: 18px; } }
'''

def esc(t): return html.escape(t, quote=True)

def build(lang):
    t = T[lang]
    src = pathlib.Path('check/index.html' if lang == 'en' else 'es/chequeo/index.html').read_text()
    style = src[src.index('<style>') + 7:src.index('</style>')]
    pixel = src[src.index('<!-- Meta Pixel Code -->'):src.index('<!-- End Meta Pixel Code -->') + len('<!-- End Meta Pixel Code -->')]
    header = src[src.index('<header class="top">'):src.index('</header>') + 9]
    header = header.replace('href="/es/chequeo/"', 'href="/es/recursos/"').replace('href="/check/"', 'href="/resources/"')
    foot = src[src.index('<svg class="city"'):src.index('</footer>') + 9]
    lang_js = src[src.index("document.querySelectorAll('.lang')"):]
    lang_js = '<script>\n' + lang_js[:lang_js.index('</script>')] + '</script>'
    remember = src[src.index("<script>try{var p=localStorage.getItem('tc-lang')"):]
    remember = remember[:remember.index('</script>') + 9]
    url = 'https://twincitys.net' + t['path']
    when = CHECKED[lang]

    items_ld, pos, body = [], 0, []
    for sec in SECTIONS:
        cards = []
        for name, link, en, es, tag_en, tag_es in sec['items']:
            ours = '|' in link
            href = (link.split('|')[0 if lang == 'en' else 1]) if ours else link
            shown = ES_NAMES.get(name, name) if lang == 'es' else name
            line = en if lang == 'en' else es
            tag = tag_en if lang == 'en' else tag_es
            pos += 1
            items_ld.append({'@type': 'ListItem', 'position': pos, 'name': shown, 'url': ('https://twincitys.net' + href) if ours else href, 'description': line})
            a = ('<a href="%s">%s →</a>' % (href, t['ours'])) if ours else ('<a href="%s" target="_blank" rel="noopener">%s %s →</a>' % (esc(href), t['visit'], esc(href.split('/')[2].replace('www.', '').replace('wwwx.', ''))))
            cards.append('        <li class="card">%s<h3>%s</h3><p>%s</p>%s</li>' % (('<span class="tag">%s</span>' % esc(tag)) if tag else '', esc(shown), esc(line), a))
        extra = ''
        if sec['id'] == 'online':
            extra = '\n      <div class="tip"><h3>%s</h3><ol>%s</ol><a href="https://support.google.com/contributionpolicy/answer/7400114" target="_blank" rel="noopener">%s →</a></div>' % (
                esc(t['tip_h']), ''.join('<li>%s</li>' % esc(x) for x in t['tip']), esc(t['tip_link']))
        body.append('''    <section class="res" id="%s" aria-labelledby="h-%s">
      <p class="label node">%02d</p>
      <h2 id="h-%s">%s</h2>
      <p class="sub">%s</p>
      <ul class="cards">
%s
      </ul>%s
    </section>''' % (sec['id'], sec['id'], SECTIONS.index(sec) + 1, sec['id'], esc(sec[lang]), esc(sec[lang + '_sub']), '\n'.join(cards), extra))

    graph = {'@context': 'https://schema.org', '@graph': [
        {'@type': 'WebPage', '@id': url, 'url': url, 'name': t['schema_name'], 'description': t['desc'] % when,
         'isPartOf': {'@type': 'WebSite', 'url': 'https://twincitys.net/', 'name': 'Twin Citys'},
         'publisher': {'@id': 'https://twincitys.net/#studio'}, 'dateModified': CHECKED['iso'], 'inLanguage': t['locale'],
         'about': {'@type': 'Thing', 'name': 'Small business resources in Miami-Dade County'}, 'mainEntity': {'@id': url + '#list'}},
        {'@type': 'BreadcrumbList', 'itemListElement': [
            {'@type': 'ListItem', 'position': 1, 'name': 'Home' if lang == 'en' else 'Inicio', 'item': 'https://twincitys.net' + t['home']},
            {'@type': 'ListItem', 'position': 2, 'name': t['crumb'], 'item': url}]},
        {'@type': 'ItemList', '@id': url + '#list', 'name': t['schema_name'], 'numberOfItems': pos, 'itemListElement': items_ld},
    ]}
    jump = ''.join('<li><a href="#%s">%s</a></li>' % (s['id'], esc(s[lang])) for s in SECTIONS)
    page = '''<!doctype html>
<html lang="%(lang)s">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>%(title)s</title>
<meta name="description" content="%(desc)s">
<link rel="canonical" href="%(url)s">
<link rel="alternate" hreflang="en" href="https://twincitys.net/resources/">
<link rel="alternate" hreflang="es" href="https://twincitys.net/es/recursos/">
<link rel="alternate" hreflang="x-default" href="https://twincitys.net/resources/">
%(remember)s
<meta property="og:type" content="website">
<meta property="og:title" content="%(h1)s">
<meta property="og:description" content="%(og)s">
%(oglocale)s<meta property="og:url" content="%(url)s">
<meta property="og:image" content="https://twincitys.net/og.jpg">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#0b0b0b">
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" href="/favicon-96.png" type="image/png" sizes="96x96">
<link rel="icon" href="/favicon-192.png" type="image/png" sizes="192x192">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<script type="application/ld+json">
%(ld)s
</script>
<script data-goatcounter="https://twincitys.goatcounter.com/count" async src="//gc.zgo.at/count.js"></script>
<style>%(style)s%(css)s</style>
%(pixel)s
</head>
<body>
<div class="page">
  <div class="inner">
    %(header)s

    <section class="hero">
      <svg class="mark" viewBox="-10 -10 912 776" aria-hidden="true"><polygon points="0,0 70,96 280,97 280,632 407,742 407,1"/><polygon points="892,0 463,1 463,756 802,581 582,580 582,97 813,96"/></svg>
      <p class="label node">%(label)s</p>
      <h1>%(h1)s</h1>
      <p class="lede">%(lede)s</p>
      <p class="checked"><time datetime="%(iso)s">%(checked)s</time></p>
      <ul class="jump" aria-label="%(jump)s">%(jumplinks)s</ul>
    </section>

%(body)s

    <p class="fine">%(note)s <a href="mailto:eric@twincitys.net">%(note_link)s</a>.</p>

    <section class="endcta">
      <h2>%(end_h)s</h2>
      <p>%(end_p)s</p>
      <a class="btn" href="%(start)s">%(end_btn)s <span aria-hidden="true">→</span></a>
    </section>
  </div>

  %(foot)s
</div>
%(lang_js)s
</body>
</html>
''' % dict(lang=lang, title=esc(t['title']), desc=esc(t['desc'] % when), url=url, remember=remember, h1=esc(t['h1']), og=esc(t['og']),
           oglocale='<meta property="og:locale" content="es_US">\n' if lang == 'es' else '', ld=json.dumps(graph, ensure_ascii=False, indent=2), style=style, css=CSS,
           pixel=pixel, header=header, label=esc(t['label']), lede=esc(t['lede'] % when), iso=CHECKED['iso'], checked=esc(t['checked'] % when), jump=esc(t['jump']),
           jumplinks=jump, body='\n\n'.join(body), note=esc(t['note']), note_link=esc(t['note_link']), end_h=esc(t['end_h']), end_p=esc(t['end_p']),
           start=t['start'], end_btn=esc(t['end_btn']), foot=foot, lang_js=lang_js)
    out = pathlib.Path(t['path'].strip('/')); out.mkdir(parents=True, exist_ok=True)
    (out / 'index.html').write_text(page)
    print('wrote', out / 'index.html', pos, 'entries')

if __name__ == '__main__':
    build('en'); build('es')
