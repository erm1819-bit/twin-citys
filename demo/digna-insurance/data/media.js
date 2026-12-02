window.DIGNA_MEDIA = {
  note: "Stock photos (Unsplash License) used until the owner supplies real photos.",
  images: {
    palmsHouse: { id: "photo-1740479948571-3216df03c364", alt: "A house with a wooden fence and palm trees", by: "Zoshua Colah", page: "https://unsplash.com/photos/lLf1xveIsMY", w: 1600, h: 1067, cls: "A" },
    street: { id: "photo-1759352642358-d4b1d10ed3dc", alt: "A tropical street lined with palm trees and low buildings", by: "Luise and Nic", page: "https://unsplash.com/photos/4wNO0xVb6BA", w: 1600, h: 1067, cls: "B" },
    park: { id: "photo-1707589337817-b684fb82648a", alt: "A park with a fountain and palm trees", by: "Sebastian Enrique", page: "https://unsplash.com/photos/J6FFZjkfhto", w: 1600, h: 1067, cls: "B" },
    pinkBuilding: { id: "photo-1574167630074-8221b69f8b98", alt: "A pink concrete building against the sky", by: "Kian Lem", page: "https://unsplash.com/photos/fNNlAxGMVMw", w: 1600, h: 1067, cls: "C" },
    familyField: { id: "photo-1611024847487-e26177381a3f", alt: "Two parents holding four children in an open field", by: "Josue Michel", page: "https://unsplash.com/photos/OMl0o6TSQXU", w: 1600, h: 1067, cls: "B" },
    keys: { id: "photo-1761014586544-53fe5e1f1e25", alt: "One hand passing a car key to another", by: "yahdi yasya", page: "https://unsplash.com/photos/iDSsOlqFa8w", w: 1600, h: 1067, cls: "B", category: "auto" },
    waterHouse: { id: "photo-1578439297699-eb414262c2de", alt: "A brown and white house beside the water", by: "Claudia Altamimi", page: "https://unsplash.com/photos/dTV3FTL7x58", w: 1600, h: 1067, cls: "B", category: "home" },
    shopCounter: { id: "photo-1556742049-0cfed4f6a45d", alt: "A shop owner smiling at a customer across the counter", by: "Clay Banks", page: "https://unsplash.com/photos/Ox6SW103KtM", w: 1600, h: 1067, cls: "B", category: "commercial" },
    shoulders: { id: "photo-1605812830455-2fadc55bc4ba", alt: "A parent carrying a baby on his shoulders in front of a blue door", by: "Kelly Sikkema", page: "https://unsplash.com/photos/hS_eGxLjozs", w: 1600, h: 1067, cls: "B", category: "life" },
    hug: { id: "photo-1534818113099-dbe2b2e800ae", alt: "A woman and a child smiling in a close hug", by: "Jhon David", page: "https://unsplash.com/photos/3WgkTDw7XyE", w: 1600, h: 1067, cls: "B", category: "health" }
  },
  gallery: ["street", "familyField", "park", "pinkBuilding"]
};

window.DIGNA_IMG_URL = function (key, w, ratio) {
  var m = window.DIGNA_MEDIA.images[key];
  if (!m) return "";
  var u = "https://images.unsplash.com/" + m.id + "?auto=format&fit=crop&q=70&w=" + w;
  if (ratio) u += "&h=" + Math.round(w / ratio);
  return u;
};

window.DIGNA_CAT_IMAGE = function (catId) {
  var imgs = window.DIGNA_MEDIA.images;
  for (var k in imgs) if (imgs[k].category === catId) return k;
  return null;
};

window.DIGNA_IMG = function (key, opt) {
  opt = opt || {};
  var m = window.DIGNA_MEDIA.images[key];
  if (!m) return "";
  var ratio = opt.ratio || m.w / m.h;
  var widths = opt.widths || [480, 800, 1200, 1600];
  var srcset = widths.map(function (w) { return window.DIGNA_IMG_URL(key, w, ratio) + " " + w + "w"; }).join(", ");
  var base = widths[Math.min(2, widths.length - 1)];
  var h = Math.round(base / ratio);
  return '<img src="' + window.DIGNA_IMG_URL(key, base, ratio) + '" srcset="' + srcset + '" sizes="' + (opt.sizes || "100vw") +
    '" width="' + base + '" height="' + h + '" alt="' + window.DIGNA_ESC(opt.decorative ? "" : m.alt) + '"' +
    (opt.eager ? ' fetchpriority="high"' : ' loading="lazy" decoding="async"') +
    (opt.cls ? ' class="' + opt.cls + '"' : "") +
    ' onerror="this.classList.add(\'img-off\')">';
};

window.DIGNA_CREDITS = function () {
  var imgs = window.DIGNA_MEDIA.images, seen = {}, out = [];
  for (var k in imgs) if (!seen[imgs[k].by]) { seen[imgs[k].by] = 1; out.push(imgs[k].by); }
  return "Stock photos from Unsplash by " + out.join(", ") + ".";
};
