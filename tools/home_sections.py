#!/usr/bin/env python3
"""Writes the Services section and the "Pick your business" How-it-works section into the two homepages.
Run from the repo root:  python3 tools/home_sections.py
Everything it writes sits between <!-- hs:... --> markers, so it is safe to run again after editing the strings below."""
import pathlib, re, json

T = {
 'en': dict(file='index.html', start='/start/', work='#work',
  s_label='Services', s_h='Four ways we bring you customers.', s_see='See how it works',
  svcs=[('Websites', 'A site that looks like your business and gets people to call, book or order.', '/services/websites/'),
        ('Google & SEO', 'Show up when someone nearby searches for what you do, with your hours, photos and reviews right.', '/services/google/'),
        ('Content', 'Photos and short videos of your food, your shop and your work, made for you.', '/services/content/'),
        ('Ads', 'Ads on Facebook, Instagram and Google that bring calls, not just clicks.', '/services/ads/')],
  v_site=('Media Luna', 'Cafecito and pastelitos from 7 AM.', 'Order ahead', 'Call'),
  v_g=('Your business', 'Google reviews', 'Open', 'Closes 9 PM', 'Call', 'Directions', 'Website'),
  v_reel=('Reel', 'Behind the counter, in 18 seconds.'), v_ad=('Sponsored', 'Free estimate this week', 'Call now', 'Calls from this ad'),
  b_label='How it works', b_h='Pick your business. See what we do for it.', b_pick='Pick your business', b_cta='Get a free homepage concept',
  biz=[('restaurant', 'Restaurant', 'Media Luna Café', 'Cafecito from 7 AM.', 'Order ahead', ['Menu', 'Hours', 'Map'], '#c8502a'),
       ('barber', 'Barber & salon', 'Corte Fino', 'Fresh cuts, no wait.', 'Book a chair', ['Cuts', 'Barbers', 'Map'], '#3d6fe0'),
       ('contractor', 'Contractor', 'Bayline Builders', 'Kitchens and baths, done right.', 'Get a free estimate', ['Projects', 'Reviews', 'Call'], '#1f8a4c'),
       ('retail', 'Retail', 'Sol y Mar Shop', 'New arrivals every Friday.', 'Shop now', ['New', 'Gifts', 'Visit'], '#b0305a')],
  steps=['Your website', 'Found on Google', 'Content that brings them in'],
  g_open='Open', g_rev='Google reviews', g_btn=('Call', 'Directions', 'Website'), reel='Reel',
  per=dict(
   restaurant=('Menu, hours and an order button, right up front.', 'When someone nearby searches "café near me", you show up: open, with photos and reviews.', 'Short videos of the food coming out, made and posted for you.', 'Café', 'Fresh out of the oven, every morning.'),
   barber=('Your cuts, your barbers and a button to book a chair.', 'When someone searches "barber near me", you show up with your hours and your best reviews.', 'Before-and-after cuts on video, made and posted for you.', 'Barbershop', 'Fresh fade, start to finish.'),
   contractor=('Your past jobs, your reviews and a free-estimate button.', 'When someone searches "kitchen remodel Miami", your name and your work come up.', 'Before-and-after walk-throughs of real jobs, made for you.', 'Contractor', 'This bathroom, before and after.'),
   retail=('What is new, what is in stock and how to find you.', 'When someone searches "gift shop near me", you show up with photos and directions.', 'New arrivals on video every week, made and posted for you.', 'Shop', 'What came in this Friday.'))),
 'es': dict(file='es/index.html', start='/es/empezar/', work='#work',
  s_label='Servicios', s_h='Cuatro formas de traerte clientes.', s_see='Mira cómo funciona',
  svcs=[('Páginas web', 'Una página que se parece a tu negocio y hace que la gente llame, reserve o pida.', '/es/servicios/paginas-web/'),
        ('Google y SEO', 'Aparece cuando alguien cerca busca lo que haces, con tu horario, fotos y reseñas bien puestos.', '/es/servicios/seo-local/'),
        ('Fotos y video', 'Fotos y videos cortos de tu comida, tu local y tu trabajo, hechos para ti.', '/es/servicios/fotos-y-video/'),
        ('Anuncios', 'Anuncios en Facebook, Instagram y Google que traen llamadas, no solo clics.', '/es/servicios/anuncios/')],
  v_site=('Media Luna', 'Cafecito y pastelitos desde las 7 AM.', 'Pide antes', 'Llamar'),
  v_g=('Tu negocio', 'reseñas en Google', 'Abierto', 'Cierra a las 9 PM', 'Llamar', 'Cómo llegar', 'Página web'),
  v_reel=('Reel', 'Detrás del mostrador, en 18 segundos.'), v_ad=('Publicidad', 'Presupuesto gratis esta semana', 'Llama ahora', 'Llamadas por este anuncio'),
  b_label='Cómo funciona', b_h='Escoge tu negocio. Mira lo que hacemos por él.', b_pick='Escoge tu negocio', b_cta='Pide tu diseño de inicio gratis',
  biz=[('restaurant', 'Restaurante', 'Media Luna Café', 'Cafecito desde las 7 AM.', 'Pide antes', ['Menú', 'Horario', 'Mapa'], '#c8502a'),
       ('barber', 'Barbería y salón', 'Corte Fino', 'Cortes frescos, sin espera.', 'Reserva tu silla', ['Cortes', 'Barberos', 'Mapa'], '#3d6fe0'),
       ('contractor', 'Contratista', 'Bayline Builders', 'Cocinas y baños, bien hechos.', 'Presupuesto gratis', ['Trabajos', 'Reseñas', 'Llamar'], '#1f8a4c'),
       ('retail', 'Tienda', 'Sol y Mar Shop', 'Cosas nuevas cada viernes.', 'Compra ahora', ['Nuevo', 'Regalos', 'Visítanos'], '#b0305a')],
  steps=['Tu página web', 'Te encuentran en Google', 'Contenido que trae clientes'],
  g_open='Abierto', g_rev='reseñas en Google', g_btn=('Llamar', 'Cómo llegar', 'Página web'), reel='Reel',
  per=dict(
   restaurant=('Menú, horario y un botón para pedir, bien a la vista.', 'Cuando alguien cerca busca "café cerca de mí", apareces tú: abierto, con fotos y reseñas.', 'Videos cortos de la comida saliendo, hechos y publicados por nosotros.', 'Café', 'Recién salido del horno, cada mañana.'),
   barber=('Tus cortes, tus barberos y un botón para reservar silla.', 'Cuando alguien busca "barbería cerca de mí", apareces con tu horario y tus mejores reseñas.', 'Cortes de antes y después en video, hechos y publicados por nosotros.', 'Barbería', 'Un fade fresco, de principio a fin.'),
   contractor=('Tus trabajos, tus reseñas y un botón de presupuesto gratis.', 'Cuando alguien busca "remodelar cocina Miami", salen tu nombre y tu trabajo.', 'Recorridos de antes y después de trabajos reales, hechos por nosotros.', 'Contratista', 'Este baño, antes y después.'),
   retail=('Lo nuevo, lo que hay y cómo llegar.', 'Cuando alguien busca "tienda de regalos cerca de mí", apareces con fotos y cómo llegar.', 'Lo que llegó esta semana en video, hecho y publicado por nosotros.', 'Tienda', 'Lo que llegó este viernes.'))),
}

CSS = '''
.hs { background: var(--black); }
.hs__in { max-width: 1200px; margin-inline: auto; display: grid; grid-template-columns: minmax(0, .95fr) minmax(0, 1.05fr); gap: clamp(24px, 5vw, 80px); align-items: start; }
.hs__left { position: sticky; top: max(96px, calc(50vh - 250px)); padding-bottom: 8vh; }
.hs .label, .hb .label { color: var(--stone); }
.hs h2, .hb h2 { margin: 18px 0 0; font: 500 var(--t-xl)/1.02 var(--font-display); letter-spacing: -.035em; color: var(--ivory); max-width: 14ch; }
.hs__list { margin: clamp(24px, 4vw, 44px) 0 0; padding: 0; list-style: none; }
.hs__list a { display: block; padding: 16px 0; border-top: 1px solid rgba(232,227,217,.14); color: var(--stone-dim); transition: color .35s; }
.hs__list a:hover { text-decoration: none; color: var(--stone); }
.hs__list b { display: block; font: 500 clamp(22px, 2.4vw, 32px)/1.1 var(--font-display); letter-spacing: -.02em; }
.hs__list span { display: grid; grid-template-rows: 0fr; font-size: 15px; line-height: 1.45; transition: grid-template-rows .45s var(--ease), margin .45s var(--ease); }
.hs__list span i { overflow: hidden; font-style: normal; }
.hs__list a.on { color: var(--ivory); } .hs__list a.on span { grid-template-rows: 1fr; margin-top: 8px; color: var(--stone); }
.hs__panel { min-height: 82vh; display: grid; place-items: center; }
.hs__cap { display: none; }
.hs__vis { width: min(100%, 380px); display: grid; place-items: center; }
.hs-phone { width: 250px; padding: 10px; border-radius: 38px; background: #1b1b1a; border: 1px solid #3a3835; box-shadow: 0 40px 80px rgba(0,0,0,.5); }
.hs-phone__in { overflow: hidden; border-radius: 29px; background: #fbf3e4; color: #2a1a12; }
.hs-phone__bar { display: flex; align-items: center; justify-content: space-between; padding: 14px 14px 10px; font-size: 12px; font-weight: 700; }
.hs-phone__bar i { width: 18px; height: 2px; background: currentColor; box-shadow: 0 5px 0 currentColor; }
.hs-phone img { display: block; width: 100%; aspect-ratio: 4 / 3; object-fit: cover; }
.hs-phone__copy { padding: 14px 14px 20px; } .hs-phone__copy b { display: block; font-size: 21px; line-height: 1.05; letter-spacing: -.03em; }
.hs-phone__btns { display: flex; gap: 6px; margin-top: 14px; } .hs-phone__btns span { flex: 1; padding: 10px 6px; border-radius: 999px; background: #c8502a; color: #fff; font-size: 12px; font-weight: 600; text-align: center; } .hs-phone__btns span + span { background: none; color: #2a1a12; box-shadow: inset 0 0 0 1.5px #2a1a12; }
.hs-g { width: 100%; overflow: hidden; border-radius: 18px; background: #fff; color: #1f1f1f; box-shadow: 0 40px 80px rgba(0,0,0,.5); }
.hs-g__map { position: relative; height: 150px; background: linear-gradient(115deg, transparent 46%, #fff 46% 50%, transparent 50%), linear-gradient(20deg, transparent 58%, #fff 58% 61%, transparent 61%), linear-gradient(90deg, transparent 22%, #f6d98a 22% 25%, transparent 25%), #dfe8dc; }
.hs-g__map i { position: absolute; left: 52%; top: 38%; width: 26px; height: 26px; border-radius: 50% 50% 50% 0; background: #d93025; rotate: -45deg; box-shadow: 0 6px 10px rgba(0,0,0,.25); } .hs-g__map i::after { content: ""; position: absolute; inset: 8px; border-radius: 50%; background: #fff; }
.hs-g__body { padding: 16px 18px 18px; } .hs-g__body b { font-size: 20px; letter-spacing: -.01em; }
.hs-g__body p { margin: 4px 0 0; font-size: 14px; color: #5f6368; } .hs-g__body p em { font-style: normal; color: #e7a600; letter-spacing: 1px; } .hs-g__body p strong { color: #188038; font-weight: 600; }
.hs-g__btns { display: flex; gap: 8px; margin-top: 14px; } .hs-g__btns span { flex: 1; padding: 9px 4px; border-radius: 999px; border: 1px solid #dadce0; color: #1a73e8; font-size: 12.5px; font-weight: 600; text-align: center; } .hs-g__btns span:first-child { background: #1a73e8; border-color: #1a73e8; color: #fff; }
.hs-reel { position: relative; width: 230px; aspect-ratio: 9 / 16; overflow: hidden; border-radius: 22px; background: #222; box-shadow: 0 40px 80px rgba(0,0,0,.5); color: #fff; }
.hs-reel img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.hs-reel::after { content: ""; position: absolute; inset: 50% 0 0; background: linear-gradient(to top, rgba(0,0,0,.7), transparent); }
.hs-reel__chip { position: absolute; z-index: 1; left: 12px; top: 12px; padding: 5px 10px; border-radius: 999px; background: rgba(0,0,0,.55); font-size: 11px; font-weight: 600; letter-spacing: .1em; text-transform: uppercase; }
.hs-reel__play { position: absolute; z-index: 1; left: 50%; top: 50%; width: 58px; height: 58px; margin: -29px; border-radius: 50%; background: rgba(255,255,255,.9); } .hs-reel__play::after { content: ""; position: absolute; left: 23px; top: 18px; border: 11px solid transparent; border-left: 17px solid #111; border-right: 0; }
.hs-reel p { position: absolute; z-index: 1; left: 14px; right: 14px; bottom: 22px; margin: 0; font-size: 14px; font-weight: 600; line-height: 1.25; }
.hs-reel__bar { position: absolute; z-index: 1; left: 14px; right: 14px; bottom: 10px; height: 3px; border-radius: 3px; background: rgba(255,255,255,.3); } .hs-reel__bar::after { content: ""; position: absolute; inset: 0 55% 0 0; border-radius: 3px; background: #fff; }
.hs-ad { width: 100%; max-width: 340px; overflow: hidden; border-radius: 16px; background: #fff; color: #1c1e21; box-shadow: 0 40px 80px rgba(0,0,0,.5); }
.hs-ad__top { display: flex; align-items: center; gap: 10px; padding: 12px 14px; font-size: 13px; } .hs-ad__top i { width: 34px; height: 34px; border-radius: 50%; background: #1f8a4c; } .hs-ad__top b { display: block; } .hs-ad__top span span { color: #65676b; font-size: 12px; }
.hs-ad img { display: block; width: 100%; aspect-ratio: 16 / 10; object-fit: cover; }
.hs-ad__cta { display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 12px 14px; background: #f0f2f5; font-size: 15px; font-weight: 700; } .hs-ad__cta span { flex: none; padding: 8px 14px; border-radius: 8px; background: #1877f2; color: #fff; font-size: 13px; }
.hs-ad__res { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 12px 14px; font-size: 13px; color: #65676b; } .hs-ad__res svg { width: 110px; height: 34px; }
@media (max-width: 899px) {
  .hs__in { grid-template-columns: minmax(0, 1fr); } .hs__left { position: static; padding-bottom: 0; } .hs__list { display: none; }
  .hs__right { display: grid; gap: 14px; margin-top: 28px; }
  .hs__panel { min-height: 0; display: block; padding: 26px 20px 22px; border: 1px solid rgba(232,227,217,.14); border-radius: 18px; background: #131312; }
  .hs__vis { margin-inline: auto; } .hs-phone { width: 210px; } .hs-reel { width: 190px; }
  .hs__cap { display: block; margin-top: 24px; } .hs__cap h3 { margin: 0; font: 500 26px/1.1 var(--font-display); letter-spacing: -.02em; } .hs__cap p { margin: 8px 0 6px; color: var(--stone); font-size: 15px; }
}
/* how it works: pick your business */
.hb { background: var(--black); }
.hb__in { max-width: 1200px; margin-inline: auto; }
.hb h2 { max-width: 18ch; }
.hb__pick-l { margin: clamp(24px, 4vw, 40px) 0 10px; color: var(--stone); font-size: 14px; }
.hb__pick { display: flex; flex-wrap: wrap; gap: 8px; }
.hb__pick button { min-height: 44px; padding: 0 18px; border: 1px solid rgba(232,227,217,.24); border-radius: 999px; background: none; color: var(--ivory); font: 500 14px var(--font-body); cursor: pointer; transition: background-color .25s, color .25s; }
.hb__pick button[aria-pressed=true] { background: var(--ivory); border-color: var(--ivory); color: var(--ink); }
.hb__steps { --acc: #c8502a; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 14px; margin: clamp(22px, 3vw, 36px) 0 0; padding: 0; list-style: none; }
.hb__steps li { display: flex; flex-direction: column; padding: 22px 22px 26px; border: 1px solid rgba(232,227,217,.14); border-radius: 18px; background: #131312; }
.hb__steps li > i { font: 500 11px var(--font-mono); letter-spacing: .2em; font-style: normal; color: var(--stone); }
.hb__steps h3 { margin: 10px 0 0; font: 500 clamp(22px, 2.2vw, 28px)/1.1 var(--font-display); letter-spacing: -.02em; color: var(--ivory); }
.hb__steps li > p { margin: 8px 0 0; min-height: 4.4em; color: var(--stone); font-size: 15px; line-height: 1.45; }
.hb__vis { flex: 1; display: grid; place-items: center; margin-top: 20px; transition: opacity .25s; }
.hb__steps.swap .hb__vis, .hb__steps.swap li > p { opacity: 0; }
.hb__steps li > p { transition: opacity .25s; }
.hb__vis .hs-phone { width: 210px; } .hb__vis .hs-phone__btns span:first-child { background: var(--acc); } .hb__vis .hs-reel { width: 180px; } .hb__vis .hs-g { max-width: 300px; } .hb__vis .hs-g__map { height: 110px; }
.hb__vis .hs-phone, .hb__vis .hs-g, .hb__vis .hs-reel { box-shadow: 0 24px 50px rgba(0,0,0,.45); }
.hb__end { margin-top: clamp(22px, 3vw, 36px); }
@media (max-width: 899px) { .hb__steps { grid-template-columns: minmax(0, 1fr); } .hb__steps li > p { min-height: 0; } .hb__pick { flex-wrap: nowrap; overflow-x: auto; margin-inline: calc(var(--gutter) * -1); padding-inline: var(--gutter); scrollbar-width: none; } .hb__pick button { flex: none; } }
@media (prefers-reduced-motion: reduce) { .hb__vis, .hb__steps li > p { transition: none; } }
'''

JS = r'''
document.addEventListener('DOMContentLoaded', function () {
  var I = __I18N__;
  // services: the list item for whichever visual is on screen lights up
  var links = [].slice.call(document.querySelectorAll('.hs__list a')), panels = document.querySelectorAll('.hs__panel');
  if ('IntersectionObserver' in window && links.length) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (!e.isIntersecting) return; var i = +e.target.dataset.i; links.forEach(function (a, j) { a.classList.toggle('on', i === j); }); }); }, { rootMargin: '-50% 0px -50% 0px' });
    [].forEach.call(panels, function (p) { io.observe(p); });
  }
  // how it works: the three steps change to match the business picked
  var box = document.getElementById('hb-steps'), picks = [].slice.call(document.querySelectorAll('.hb__pick button'));
  function show(k) { var d = I[k]; if (!d) return;
    box.style.setProperty('--acc', d.acc);
    [].forEach.call(box.querySelectorAll('[data-k]'), function (el) { var v = d[el.dataset.k]; if (el.tagName === 'IMG') el.src = el.dataset.k === 'rimg' ? '/media/hs2-reel-' + k + '.webp' : '/media/hs2-' + k + '.webp'; else el.textContent = v; }); }
  picks.forEach(function (b) { b.addEventListener('click', function () {
    picks.forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
    box.classList.add('swap'); setTimeout(function () { show(b.dataset.b); box.classList.remove('swap'); }, 220);
  }); });
});
'''

HOW = '''    <section class="hb band" id="how" aria-labelledby="hb-h">
      <div class="hb__in">
        <p class="label">%s</p><h2 id="hb-h">%s</h2>
        <p class="hb__pick-l" id="hb-pick-l">%s</p><div class="hb__pick" role="group" aria-labelledby="hb-pick-l">%s</div>
        <ol class="hb__steps" id="hb-steps" style="--acc:%s">%s</ol>
        <div class="hb__end"><a class="start__link" href="%s">%s</a></div>
      </div>
    </section>
'''

def e(t): return t.replace('&', '&amp;')

def block(lang, how=False):
    t = T[lang]
    vis = [
      '<div class="hs-phone"><div class="hs-phone__in"><div class="hs-phone__bar"><span>%s</span><i></i></div><img src="/media/hs-restaurant.webp" alt="" width="520" height="390" loading="lazy"><div class="hs-phone__copy"><b>%s</b><div class="hs-phone__btns"><span>%s</span><span>%s</span></div></div></div></div>' % t['v_site'],
      '<div class="hs-g"><div class="hs-g__map"><i></i></div><div class="hs-g__body"><b>%s</b><p>4.9 <em>★★★★★</em> · %s</p><p><strong>%s</strong> · %s</p><div class="hs-g__btns"><span>%s</span><span>%s</span><span>%s</span></div></div></div>' % t['v_g'],
      '<div class="hs-reel"><img src="/media/hs-reel.webp" alt="" width="460" height="818" loading="lazy"><span class="hs-reel__chip">%s</span><span class="hs-reel__play"></span><p>%s</p><span class="hs-reel__bar"></span></div>' % t['v_reel'],
      '<div class="hs-ad"><div class="hs-ad__top"><i></i><span><b>Bayline Builders</b><span>%s</span></span></div><img src="/media/hs-contractor.webp" alt="" width="520" height="390" loading="lazy"><div class="hs-ad__cta">%s<span>%s</span></div><div class="hs-ad__res">%s<svg viewBox="0 0 110 34" aria-hidden="true"><path d="M2 30 L20 26 L38 27 L56 18 L74 20 L92 9 L108 3" fill="none" stroke="#188038" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></div></div>' % t['v_ad'],
    ]
    lis = ''.join('<li><a href="%s" data-i="%d"%s><b>%s</b><span><i>%s</i></span></a></li>' % (u, i, ' class="on"' if i == 0 else '', e(n), l) for i, (n, l, u) in enumerate(t['svcs']))
    panels = ''.join('<article class="hs__panel" data-i="%d"><div class="hs__vis" aria-hidden="true">%s</div><div class="hs__cap"><h3>%s</h3><p>%s</p><a class="start__link" href="%s">%s</a></div></article>' % (i, vis[i], e(n), l, u, t['s_see']) for i, (n, l, u) in enumerate(t['svcs']))
    b0 = t['biz'][0]; p0 = t['per'][b0[0]]
    picks = ''.join('<button type="button" data-b="%s" aria-pressed="%s">%s</button>' % (b[0], 'true' if i == 0 else 'false', e(b[1])) for i, b in enumerate(t['biz']))
    img = '<img data-k="img" src="/media/hs2-%s.webp" alt="" width="520" height="390" loading="lazy">' % b0[0]
    rimg = '<img data-k="rimg" src="/media/hs2-reel-%s.webp" alt="" width="270" height="480" loading="lazy">' % b0[0]
    hv = [
      '<div class="hs-phone"><div class="hs-phone__in"><div class="hs-phone__bar"><span data-k="name">%s</span><i></i></div>%s<div class="hs-phone__copy"><b data-k="head">%s</b><div class="hs-phone__btns"><span data-k="btn">%s</span></div></div></div></div>' % (b0[2], img, b0[3], b0[4]),
      '<div class="hs-g"><div class="hs-g__map"><i></i></div><div class="hs-g__body"><b data-k="name">%s</b><p>4.9 <em>★★★★★</em> · %s</p><p><span data-k="cat">%s</span> · <strong>%s</strong></p><div class="hs-g__btns"><span>%s</span><span>%s</span><span>%s</span></div></div></div>' % ((b0[2], t['g_rev'], p0[3], t['g_open']) + t['g_btn']),
      '<div class="hs-reel">%s<span class="hs-reel__chip">%s</span><span class="hs-reel__play"></span><p data-k="reel">%s</p><span class="hs-reel__bar"></span></div>' % (rimg, t['reel'], p0[4]),
    ]
    steps = ''.join('<li><i>0%d</i><h3>%s</h3><p data-k="s%d">%s</p><div class="hb__vis" aria-hidden="true">%s</div></li>' % (i + 1, t['steps'][i], i + 1, p0[i], hv[i]) for i in range(3))
    i18n = {b[0]: dict(name=b[2], head=b[3], btn=b[4], acc=b[6], s1=t['per'][b[0]][0], s2=t['per'][b[0]][1], s3=t['per'][b[0]][2], cat=t['per'][b[0]][3], reel=t['per'][b[0]][4]) for b in t['biz']}
    return '''<!-- hs:sections -->
    <style>%s</style>
    <section class="hs band" id="services" aria-labelledby="hs-h">
      <div class="hs__in">
        <div class="hs__left"><p class="label">%s</p><h2 id="hs-h">%s</h2><ol class="hs__list">%s</ol></div>
        <div class="hs__right">%s</div>
      </div>
    </section>
%s    <script>%s</script>
    <!-- /hs:sections -->''' % (CSS, t['s_label'], t['s_h'], lis, panels, (HOW % (t['b_label'], t['b_h'], t['b_pick'], picks, b0[6], steps, t['start'], t['b_cta'])) if how else '',
                                 JS.replace('__I18N__', json.dumps(i18n, ensure_ascii=False)))

def put(s, name, html, anchor, before=False):
    pat = re.compile(r'[ \t]*<!-- hs:%s -->.*?<!-- /hs:%s -->\n?' % (name, name), re.S)
    s = pat.sub('', s)
    assert s.count(anchor) == 1, (name, anchor, s.count(anchor))
    return s.replace(anchor, (html + '\n' + anchor) if before else (anchor + '\n' + html))

# The How-it-works walkthrough is held off the live homepages until it has its own photos (HOW_LIVE = True turns it on).
# Until then it is written only to an unlisted preview copy of each homepage under effects/lab/.
HOW_LIVE = True

def build(lang):
    t = T[lang]; p = pathlib.Path(t['file']); s = p.read_text()
    for old in ('now', 'scrolled'):   # earlier footer extras, taken out
        s = re.sub(r'[ \t]*<!-- hs:%s -->.*?<!-- /hs:%s -->\n?' % (old, old), '', s, flags=re.S)
    s = s.replace('@media (prefers-reduced-motion: no-preference) { @view-transition { navigation: auto; } }\n', '')
    live = put(s, 'sections', '    ' + block(lang, HOW_LIVE), '<span class="spine" aria-hidden="true"></span>')
    p.write_text(live); print('wrote', p)
    if HOW_LIVE: return
    prev = put(s, 'sections', '    ' + block(lang, True), '<span class="spine" aria-hidden="true"></span>')
    prev = re.sub(r'<link rel="canonical"[^>]*>\n?', '', prev).replace('<head>', '<head>\n<base href="/">\n<meta name="robots" content="noindex, nofollow">', 1)
    prev = re.sub(r'<script data-goatcounter[^>]*></script>\n?', '', prev)
    q = pathlib.Path('effects/lab/home-%s.html' % lang); q.parent.mkdir(exist_ok=True); q.write_text(prev); print('wrote', q)

if __name__ == '__main__':
    # Dec 3, 2026: Eric took both sections off the homepage (the case files speak for themselves).
    # This script is kept for reference; running it would put them back.
    raise SystemExit('Both homepage sections are off by request. Edit this guard to bring them back.')
