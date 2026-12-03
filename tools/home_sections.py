#!/usr/bin/env python3
"""Writes the Services and "The build" sections, the open-now line and the scroll line into the two homepages.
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
  b_label='How it works', b_h='Watch your site get built.', b_pick='Pick your business', b_skip='Skip', b_cta='Get a free homepage concept',
  biz=[('restaurant', 'Restaurant', 'Media Luna Café', 'Cafecito from 7 AM.', 'Order ahead', ['Menu', 'Hours', 'Map'], '#c8502a'),
       ('barber', 'Barber & salon', 'Corte Fino', 'Fresh cuts, no wait.', 'Book a chair', ['Cuts', 'Barbers', 'Map'], '#3d6fe0'),
       ('contractor', 'Contractor', 'Bayline Builders', 'Kitchens and baths, done right.', 'Get a free estimate', ['Projects', 'Reviews', 'Call'], '#1f8a4c'),
       ('retail', 'Retail', 'Sol y Mar Shop', 'New arrivals every Friday.', 'Shop now', ['New', 'Gifts', 'Visit'], '#b0305a')],
  steps=[('Sketch', 'We map your page first: what goes where, and what a customer should do.'),
         ('Design', 'Your colors, your photos, your words. It starts to look like you.'),
         ('Motion', 'One small moment that makes people stop scrolling.'),
         ('Found on Google', 'We set up your Google profile so customers nearby can find you.'),
         ('Results', 'Calls, visits and messages start coming in. We keep it running.')],
  g_open='Open now', g_rev='reviews', r_h='Calls and visits', r_up='going up',
  now_open='Open now · 9 AM–9 PM · Miami', now_closed='Closed, back at 9 AM · Miami',
  scrolled='You scrolled {m} meters, about the length of {x}.',
  things=['a front door', 'a parked car', 'a delivery van', 'a city bus', 'a bowling lane', 'a basketball court', 'half a city block']),
 'es': dict(file='es/index.html', start='/es/empezar/', work='#work',
  s_label='Servicios', s_h='Cuatro formas de traerte clientes.', s_see='Mira cómo funciona',
  svcs=[('Páginas web', 'Una página que se parece a tu negocio y hace que la gente llame, reserve o pida.', '/es/servicios/paginas-web/'),
        ('Google y SEO', 'Aparece cuando alguien cerca busca lo que haces, con tu horario, fotos y reseñas bien puestos.', '/es/servicios/seo-local/'),
        ('Fotos y video', 'Fotos y videos cortos de tu comida, tu local y tu trabajo, hechos para ti.', '/es/servicios/fotos-y-video/'),
        ('Anuncios', 'Anuncios en Facebook, Instagram y Google que traen llamadas, no solo clics.', '/es/servicios/anuncios/')],
  v_site=('Media Luna', 'Cafecito y pastelitos desde las 7 AM.', 'Pide antes', 'Llamar'),
  v_g=('Tu negocio', 'reseñas en Google', 'Abierto', 'Cierra a las 9 PM', 'Llamar', 'Cómo llegar', 'Página web'),
  v_reel=('Reel', 'Detrás del mostrador, en 18 segundos.'), v_ad=('Publicidad', 'Presupuesto gratis esta semana', 'Llama ahora', 'Llamadas por este anuncio'),
  b_label='Cómo funciona', b_h='Mira cómo se hace tu página.', b_pick='Escoge tu negocio', b_skip='Saltar', b_cta='Pide tu diseño de inicio gratis',
  biz=[('restaurant', 'Restaurante', 'Media Luna Café', 'Cafecito desde las 7 AM.', 'Pide antes', ['Menú', 'Horario', 'Mapa'], '#c8502a'),
       ('barber', 'Barbería y salón', 'Corte Fino', 'Cortes frescos, sin espera.', 'Reserva tu silla', ['Cortes', 'Barberos', 'Mapa'], '#3d6fe0'),
       ('contractor', 'Contratista', 'Bayline Builders', 'Cocinas y baños, bien hechos.', 'Presupuesto gratis', ['Trabajos', 'Reseñas', 'Llamar'], '#1f8a4c'),
       ('retail', 'Tienda', 'Sol y Mar Shop', 'Cosas nuevas cada viernes.', 'Compra ahora', ['Nuevo', 'Regalos', 'Visítanos'], '#b0305a')],
  steps=[('Boceto', 'Primero dibujamos tu página: qué va en cada parte y qué debe hacer el cliente.'),
         ('Diseño', 'Tus colores, tus fotos, tus palabras. Ya se parece a ti.'),
         ('Movimiento', 'Un detalle pequeño que hace que la gente deje de pasar de largo.'),
         ('En Google', 'Arreglamos tu perfil de Google para que te encuentren los clientes cercanos.'),
         ('Resultados', 'Empiezan a llegar llamadas, visitas y mensajes. Nosotros la mantenemos.')],
  g_open='Abierto ahora', g_rev='reseñas', r_h='Llamadas y visitas', r_up='subiendo',
  now_open='Abierto ahora · 9 AM–9 PM · Miami', now_closed='Cerrado, volvemos a las 9 AM · Miami',
  scrolled='Bajaste {m} metros, más o menos el largo de {x}.',
  things=['una puerta', 'un carro estacionado', 'una van de reparto', 'un autobús', 'una pista de boliche', 'una cancha de básquet', 'media cuadra']),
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
/* the build */
.hb { background: var(--black); padding-inline: 0; }
.hb__head { max-width: 1200px; margin-inline: auto; padding-inline: var(--gutter); }
.hb__pick-l { margin: 0 0 10px; color: var(--stone); font-size: 14px; }
.hb__pick { display: flex; flex-wrap: wrap; gap: 8px; }
.hb__pick button { min-height: 44px; padding: 0 18px; border: 1px solid rgba(232,227,217,.24); border-radius: 999px; background: none; color: var(--ivory); font: 500 14px var(--font-body); cursor: pointer; transition: background-color .25s, color .25s; }
.hb__pick button[aria-pressed=true] { background: var(--ivory); border-color: var(--ivory); color: var(--ink); }
.hb__track { position: relative; height: 430vh; }
.hb__stage { position: sticky; top: 0; height: 100vh; height: 100svh; max-width: 1200px; margin-inline: auto; padding: 84px var(--gutter) 24px; display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); align-items: center; gap: clamp(20px, 5vw, 80px); }
.hb__steps { margin: clamp(20px, 3vw, 36px) 0 0; padding: 0; list-style: none; }
.hb__steps li { padding: 14px 0; border-top: 1px solid rgba(232,227,217,.14); color: var(--stone-dim); transition: color .35s; }
.hb__steps b { display: flex; align-items: baseline; gap: 14px; font: 500 clamp(20px, 2.3vw, 30px)/1.1 var(--font-display); letter-spacing: -.02em; } .hb__steps b i { font: 500 11px var(--font-mono); letter-spacing: .2em; font-style: normal; }
.hb__steps span { display: grid; grid-template-rows: 0fr; font-size: 15px; line-height: 1.45; transition: grid-template-rows .45s var(--ease), margin .45s var(--ease); } .hb__steps span i { overflow: hidden; font-style: normal; }
.hb__steps li.on { color: var(--ivory); } .hb__steps li.on span { grid-template-rows: 1fr; margin-top: 8px; color: var(--stone); }
.hb__skip { position: absolute; right: var(--gutter); bottom: 22px; display: inline-flex; align-items: center; min-height: 44px; color: var(--stone); font: 500 var(--t-label) var(--font-display); letter-spacing: .3em; text-transform: uppercase; }
.hb__phone { --acc: #c8502a; justify-self: center; height: min(600px, calc(100svh - 150px)); aspect-ratio: 9 / 18.6; padding: 9px; border-radius: 40px; background: #1b1b1a; border: 1px solid #3a3835; box-shadow: 0 40px 90px rgba(0,0,0,.55); container-type: inline-size; }
.hb__screen { position: relative; height: 100%; overflow: hidden; border-radius: 31px; background: #f4f2ee; color: #23201d; font-size: 4.6cqw; }
.hb__w, .hb__d { position: absolute; inset: 0; display: flex; flex-direction: column; transition: opacity .7s; }
.hb__w { padding: 6% 6% 0; gap: 3.2%; color: #9a958b; }
.hb__w i { display: block; border: 1.5px dashed currentColor; border-radius: 8px; }
.hb__w i:nth-child(1) { height: 5%; border-style: solid; border-width: 0 0 1.5px; border-radius: 0; }
.hb__w i:nth-child(2) { height: 34%; background: linear-gradient(to top right, transparent calc(50% - 1px), currentColor 50%, transparent calc(50% + 1px)), linear-gradient(to bottom right, transparent calc(50% - 1px), currentColor 50%, transparent calc(50% + 1px)); }
.hb__w i:nth-child(3) { height: 4.5%; width: 80%; } .hb__w i:nth-child(4) { height: 3%; width: 56%; } .hb__w i:nth-child(5) { height: 8%; width: 60%; border-radius: 999px; } .hb__w i:nth-child(6) { height: 9%; }
.hb__d { opacity: 0; background: #fbf7ef; }
.hb__d-bar { display: flex; align-items: center; justify-content: space-between; height: 9%; padding: 0 6%; font-weight: 700; font-size: 1em; } .hb__d-bar i { width: 1.2em; height: 2px; background: currentColor; box-shadow: 0 5px 0 currentColor; }
.hb__d-img { height: 37%; overflow: hidden; } .hb__d-img img { width: 100%; height: 100%; object-fit: cover; display: block; }
.hb__d-copy { padding: 5% 6% 0; } .hb__d-copy b { display: block; font-size: 1.75em; line-height: 1.02; letter-spacing: -.035em; }
.hb__d-btn { display: inline-block; margin-top: 5%; padding: .75em 1.3em; border-radius: 999px; background: var(--acc); color: #fff; font-weight: 700; font-size: .95em; transition: background-color .4s; }
.hb__d-chips { display: flex; gap: 2.5%; margin-top: 6%; } .hb__d-chips span { flex: 1; padding: .7em 0; border-radius: 10px; background: #efe9dc; font-size: .82em; font-weight: 600; text-align: center; }
.hb__card { position: absolute; left: 4%; right: 4%; padding: 3.6% 4.4%; border-radius: 14px; background: #fff; box-shadow: 0 10px 30px rgba(0,0,0,.22); translate: 0 260%; opacity: 0; transition: translate .7s var(--ease), opacity .5s; font-size: .88em; }
.hb__g { bottom: 3%; display: flex; align-items: center; gap: 4%; } .hb__g > i { flex: none; width: 2.1em; height: 2.1em; border-radius: 50% 50% 50% 0; background: #d93025; rotate: -45deg; } .hb__g b { display: block; } .hb__g em { font-style: normal; color: #e7a600; } .hb__g small { display: block; color: #188038; font-weight: 600; font-size: .9em; }
.hb__r { bottom: 19%; } .hb__r b { display: flex; justify-content: space-between; } .hb__r b span { color: #188038; } .hb__r svg { display: block; width: 100%; height: 3.4em; margin-top: 2%; overflow: visible; }
.hb__r path { fill: none; stroke: var(--acc); stroke-width: 3; stroke-linecap: round; stroke-linejoin: round; stroke-dasharray: 260; stroke-dashoffset: 260; transition: stroke-dashoffset 1.3s ease .3s; }
.hb__stage[data-step="1"] .hb__d, .hb__stage[data-step="2"] .hb__d, .hb__stage[data-step="3"] .hb__d, .hb__stage[data-step="4"] .hb__d { opacity: 1; }
.hb__stage[data-step="2"] .hb__d-img img, .hb__stage[data-step="3"] .hb__d-img img, .hb__stage[data-step="4"] .hb__d-img img { animation: hb-zoom 7s ease-in-out infinite alternate; }
.hb__stage[data-step="2"] .hb__d-btn { animation: hb-pulse 1.6s ease-in-out infinite; }
.hb__stage[data-step="3"] .hb__g, .hb__stage[data-step="4"] .hb__g, .hb__stage[data-step="4"] .hb__r { translate: 0 0; opacity: 1; }
.hb__stage[data-step="4"] .hb__r path { stroke-dashoffset: 0; }
@keyframes hb-zoom { to { scale: 1.16; } } @keyframes hb-pulse { 50% { scale: 1.07; box-shadow: 0 0 0 .5em color-mix(in srgb, var(--acc) 25%, transparent); } }
.hb__end { max-width: 1200px; margin: clamp(8px, 2vw, 24px) auto 0; padding-inline: var(--gutter); }
@media (max-width: 899px) {
  .hb__track { height: 400vh; }
  .hb__stage { grid-template-columns: minmax(0, 1fr); grid-template-rows: auto auto auto; align-content: start; gap: 14px; padding-top: 128px; }
  .hb__phone { grid-row: 2; height: min(50svh, 460px); } .hb__left { display: contents; } .hb__pick-l { display: none; } .hb__pick { grid-row: 1; flex-wrap: nowrap; overflow-x: auto; margin-inline: calc(var(--gutter) * -1); padding-inline: var(--gutter); scrollbar-width: none; } .hb__pick button { flex: none; min-height: 40px; padding: 0 14px; font-size: 13px; } .hb__steps { grid-row: 3; margin-top: 0; }
  .hb__steps li { display: none; border: 0; padding: 0; } .hb__steps li.on { display: block; } .hb__steps { min-height: 7.5em; padding-right: 70px; }
}
@media (prefers-reduced-motion: reduce) {
  .hb__track { height: auto; } .hb__stage { position: static; height: auto; padding-bottom: 40px; } .hb__skip { display: none; }
  .hb__steps li, .hb__steps li.on { display: block; color: var(--ivory); padding: 12px 0; } .hb__steps span { grid-template-rows: 1fr; margin-top: 6px; color: var(--stone); }
  .hb__w, .hb__d, .hb__card, .hb__r path { transition: none; } .hb__d-img img, .hb__d-btn { animation: none !important; }
}
.plate__now { display: inline-flex; align-items: center; gap: 10px; min-height: 44px; margin: 0; color: var(--stone); }
.plate__now::before { content: ""; width: 8px; height: 8px; border-radius: 50%; background: #6b6862; } .plate__now.open::before { background: #4cc46f; box-shadow: 0 0 0 4px rgba(76,196,111,.18); }
.plate__scrolled { position: relative; margin: 0; color: rgba(232,227,217,.62); font-size: 13px; }
'''

JS = r'''
document.addEventListener('DOMContentLoaded', function () {
  var I = __I18N__, reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  // services: the list item for whichever visual is on screen lights up
  var links = [].slice.call(document.querySelectorAll('.hs__list a')), panels = document.querySelectorAll('.hs__panel');
  if ('IntersectionObserver' in window && links.length) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (!e.isIntersecting) return; var i = +e.target.dataset.i; links.forEach(function (a, j) { a.classList.toggle('on', i === j); }); }); }, { rootMargin: '-50% 0px -50% 0px' });
    [].forEach.call(panels, function (p) { io.observe(p); });
  }
  // the build: one phone, five steps
  var track = document.getElementById('hb-track'), stage = document.getElementById('hb-stage'), steps = stage ? stage.querySelectorAll('.hb__steps li') : [], cur = -1;
  function setStep(n) { if (n === cur) return; cur = n; stage.dataset.step = n; [].forEach.call(steps, function (li, i) { li.classList.toggle('on', i === n); }); }
  function onScroll() { var r = track.getBoundingClientRect(), max = r.height - innerHeight; setStep(max <= 0 ? 4 : Math.max(0, Math.min(4, Math.floor(-r.top / max * 5)))); }
  if (stage) {
    if (reduce) setStep(4); else { var tick = false; addEventListener('scroll', function () { if (tick) return; tick = true; requestAnimationFrame(function () { tick = false; onScroll(); }); }, { passive: true }); addEventListener('resize', onScroll); onScroll(); }
    var picks = [].slice.call(document.querySelectorAll('.hb__pick button')), phone = document.getElementById('hb-phone');
    picks.forEach(function (b) { b.addEventListener('click', function () {
      var d = I.biz[b.dataset.b]; picks.forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
      phone.style.setProperty('--acc', d[4]); document.getElementById('hb-img').src = '/media/hs-' + b.dataset.b + '.webp';
      [].forEach.call(phone.querySelectorAll('[data-k=name]'), function (el) { el.textContent = d[0]; });
      document.getElementById('hb-headline').textContent = d[1]; document.getElementById('hb-btn').textContent = d[2];
      [].forEach.call(document.getElementById('hb-chips').children, function (c, i) { c.textContent = d[3][i]; });
    }); });
  }
  // open now: our hours are 9 to 9, Miami time, every day
  var now = document.getElementById('open-now');
  if (now) { var h = 12; try { h = +new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', hour: 'numeric', hour12: false }).format(new Date()) % 24; } catch (e) {}
    var open = h >= 9 && h < 21; now.textContent = open ? I.open : I.closed; now.classList.toggle('open', open); }
  // how far they scrolled, for fun
  var out = document.getElementById('scrolled'), dist = 0, last = scrollY;
  if (out) {
    addEventListener('scroll', function () { dist += Math.abs(scrollY - last); last = scrollY; }, { passive: true });
    var say = function () { var m = dist / 96 * 0.0254; if (m < 1) return; var t = [2, 5, 9, 15, 25, 40], i = 0; while (i < t.length && m > t[i]) i++; out.textContent = I.scrolled.replace('{m}', Math.round(m)).replace('{x}', I.things[i]); out.hidden = false; };
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { if (es[0].isIntersecting) say(); }, { threshold: 0 }).observe(document.getElementById('contact'));
  }
});
'''

def e(t): return t.replace('&', '&amp;')

def block(lang):
    t = T[lang]
    vis = [
      '<div class="hs-phone"><div class="hs-phone__in"><div class="hs-phone__bar"><span>%s</span><i></i></div><img src="/media/hs-restaurant.webp" alt="" width="520" height="390" loading="lazy"><div class="hs-phone__copy"><b>%s</b><div class="hs-phone__btns"><span>%s</span><span>%s</span></div></div></div></div>' % t['v_site'],
      '<div class="hs-g"><div class="hs-g__map"><i></i></div><div class="hs-g__body"><b>%s</b><p>4.9 <em>★★★★★</em> · %s</p><p><strong>%s</strong> · %s</p><div class="hs-g__btns"><span>%s</span><span>%s</span><span>%s</span></div></div></div>' % t['v_g'],
      '<div class="hs-reel"><img src="/media/hs-reel.webp" alt="" width="460" height="818" loading="lazy"><span class="hs-reel__chip">%s</span><span class="hs-reel__play"></span><p>%s</p><span class="hs-reel__bar"></span></div>' % t['v_reel'],
      '<div class="hs-ad"><div class="hs-ad__top"><i></i><span><b>Bayline Builders</b><span>%s</span></span></div><img src="/media/hs-contractor.webp" alt="" width="520" height="390" loading="lazy"><div class="hs-ad__cta">%s<span>%s</span></div><div class="hs-ad__res">%s<svg viewBox="0 0 110 34" aria-hidden="true"><path d="M2 30 L20 26 L38 27 L56 18 L74 20 L92 9 L108 3" fill="none" stroke="#188038" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></div></div>' % t['v_ad'],
    ]
    lis = ''.join('<li><a href="%s" data-i="%d"%s><b>%s</b><span><i>%s</i></span></a></li>' % (u, i, ' class="on"' if i == 0 else '', e(n), l) for i, (n, l, u) in enumerate(t['svcs']))
    panels = ''.join('<article class="hs__panel" data-i="%d"><div class="hs__vis" aria-hidden="true">%s</div><div class="hs__cap"><h3>%s</h3><p>%s</p><a class="start__link" href="%s">%s</a></div></article>' % (i, vis[i], e(n), l, u, t['s_see']) for i, (n, l, u) in enumerate(t['svcs']))
    b0 = t['biz'][0]
    picks = ''.join('<button type="button" data-b="%s" aria-pressed="%s">%s</button>' % (b[0], 'true' if i == 0 else 'false', e(b[1])) for i, b in enumerate(t['biz']))
    steps = ''.join('<li%s><b><i>0%d</i>%s</b><span><i>%s</i></span></li>' % (' class="on"' if i == 0 else '', i + 1, n, l) for i, (n, l) in enumerate(t['steps']))
    i18n = dict(biz={b[0]: [b[2], b[3], b[4], b[5], b[6]] for b in t['biz']}, open=t['now_open'], closed=t['now_closed'], scrolled=t['scrolled'], things=t['things'])
    return '''<!-- hs:sections -->
    <style>%s</style>
    <section class="hs band" id="services" aria-labelledby="hs-h">
      <div class="hs__in">
        <div class="hs__left"><p class="label">%s</p><h2 id="hs-h">%s</h2><ol class="hs__list">%s</ol></div>
        <div class="hs__right">%s</div>
      </div>
    </section>
    <section class="hb band" id="build" aria-labelledby="hb-h">
      <div class="hb__head"><p class="label">%s</p><h2 id="hb-h">%s</h2></div>
      <div class="hb__track" id="hb-track">
        <div class="hb__stage" id="hb-stage" data-step="0">
          <div class="hb__left"><p class="hb__pick-l" id="hb-pick-l">%s</p><div class="hb__pick" role="group" aria-labelledby="hb-pick-l">%s</div><ol class="hb__steps">%s</ol></div>
          <div class="hb__phone" id="hb-phone" aria-hidden="true"><div class="hb__screen">
            <div class="hb__w"><i></i><i></i><i></i><i></i><i></i><i></i></div>
            <div class="hb__d"><div class="hb__d-bar"><span data-k="name">%s</span><i></i></div><div class="hb__d-img"><img id="hb-img" src="/media/hs-restaurant.webp" alt="" width="520" height="390" loading="lazy"></div><div class="hb__d-copy"><b id="hb-headline">%s</b><span class="hb__d-btn" id="hb-btn">%s</span><div class="hb__d-chips" id="hb-chips"><span>%s</span><span>%s</span><span>%s</span></div></div></div>
            <div class="hb__card hb__r"><b>%s <span>↑ %s</span></b><svg viewBox="0 0 200 50" preserveAspectRatio="none"><path d="M2 46 L34 40 L66 42 L98 28 L130 31 L162 14 L198 4"/></svg></div>
            <div class="hb__card hb__g"><i></i><span><b data-k="name">%s</b><em>4.9 ★★★★★</em><small>%s</small></span></div>
          </div></div>
          <a class="hb__skip" href="%s">%s ↓</a>
        </div>
      </div>
      <div class="hb__end"><a class="start__link" href="%s">%s</a></div>
    </section>
    <script>%s</script>
    <!-- /hs:sections -->''' % (CSS, t['s_label'], t['s_h'], lis, panels, t['b_label'], t['b_h'], t['b_pick'], picks, steps,
                                 b0[2], b0[3], b0[4], b0[5][0], b0[5][1], b0[5][2], t['r_h'], t['r_up'], b0[2], t['g_open'], t['work'], t['b_skip'], t['start'], t['b_cta'],
                                 JS.replace('__I18N__', json.dumps(i18n, ensure_ascii=False)))

def put(s, name, html, anchor, before=False):
    pat = re.compile(r'[ \t]*<!-- hs:%s -->.*?<!-- /hs:%s -->\n?' % (name, name), re.S)
    s = pat.sub('', s)
    assert s.count(anchor) == 1, (name, anchor, s.count(anchor))
    return s.replace(anchor, (html + '\n' + anchor) if before else (anchor + '\n' + html))

def build(lang):
    t = T[lang]; p = pathlib.Path(t['file']); s = p.read_text()
    s = put(s, 'sections', '    ' + block(lang), '<span class="spine" aria-hidden="true"></span>')
    s = put(s, 'now', '      <!-- hs:now --><p class="plate__now" id="open-now">%s</p><!-- /hs:now -->' % t['now_open'], '      <a href="#top">', before=True)
    s = put(s, 'scrolled', '    <!-- hs:scrolled --><p class="plate__scrolled" id="scrolled" hidden></p><!-- /hs:scrolled -->', '    <div class="plate__foot">', before=True)
    p.write_text(s); print('wrote', p)

if __name__ == '__main__':
    build('en'); build('es')
