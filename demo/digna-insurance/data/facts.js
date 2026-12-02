window.DIGNA_FACTS = {
  name: "Digna Insurance",
  legalName: "Digna, Inc. dba Digna Insurance",
  category: "Insurance agency",
  tagline: "Providers of insurance and peace of mind.",
  promise: "Auto, home, business, life and health coverage for South Florida families, quoted by phone.",
  community: "An agency built to serve Hispanic families in South Florida.",
  carriersClaim: "Florida's top personal and commercial insurance companies, compared for you.",
  quoteSpeed: "Free auto quotes in under ten minutes.",
  motto: "Pa'lante",
  phone: { display: "(888) 973-8220", tel: "+18889738220" },
  phoneLocal: { display: "(305) 607-7103", tel: "+13056077103" },
  email: "info@dignainsurance.com",
  address: {
    street: "12460 SW 127th Ave",
    city: "Miami",
    region: "FL",
    postal: "33186",
    oneLine: "12460 SW 127th Ave, Miami, FL 33186"
  },
  hoursVerified: false,
  hours: [
    { days: "Monday to Thursday", open: "9:00 AM", close: "5:30 PM" },
    { days: "Friday", open: "9:00 AM", close: "5:00 PM" },
    { days: "Saturday and Sunday", closed: true }
  ],
  links: {
    directions: "https://www.google.com/maps/search/?api=1&query=Digna+Insurance+12460+SW+127th+Ave+Miami+FL+33186",
    googleReviews: "https://www.google.com/maps/search/?api=1&query=Digna+Insurance+12460+SW+127th+Ave+Miami+FL+33186",
    quote: "https://dignainsurance.com/get-covered/",
    website: "https://dignainsurance.com/",
    login: "https://dignainsurance.com/login/"
  },
  footerLinks: [
    { label: "About us", href: "https://dignainsurance.com/company/" },
    { label: "Get a quote", href: "https://dignainsurance.com/get-covered/" },
    { label: "Contact", href: "https://dignainsurance.com/contact-us/" },
    { label: "FAQ", href: "https://dignainsurance.com/faq/" },
    { label: "News", href: "https://dignainsurance.com/news/" },
    { label: "Franchising", href: "https://dignainsurance.com/franchising/" },
    { label: "Client login", href: "https://dignainsurance.com/login/" },
    { label: "Privacy policy", href: "https://dignainsurance.com/privacy-policy/" },
    { label: "Terms and conditions", href: "https://dignainsurance.com/terms-and-conditions/" }
  ],
  socials: [],
  rating: null,
  reviews: [],
  story: [
    { title: "Built for our community", text: "Digna was started to serve mid- and low-income Hispanic families in South Florida, and that is still who it works for." },
    { title: "Every top Florida carrier", text: "Instead of one company's price, Digna works with Florida's top personal and commercial insurers and finds the plan that fits." },
    { title: "Pa'lante, together", text: "Their own motto: together we lift our community. The agency is growing, so ask which states come next." }
  ],
  sources: {
    website: "https://dignainsurance.com/",
    directory: "https://www.ramirezinsuranceservice.com/catalog/florida/miami/insurance-agency/digna-insurance",
    google: "https://www.google.com/maps/search/?api=1&query=Digna+Insurance+12460+SW+127th+Ave+Miami+FL+33186"
  }
};

window.DIGNA_HOURS_TEXT = function () {
  var f = window.DIGNA_FACTS;
  return f.hours.map(function (h) {
    return h.days + ": " + (h.closed ? "Closed" : h.open + " to " + h.close);
  });
};

(function () {
  var f = window.DIGNA_FACTS;
  var ld = {
    "@context": "https://schema.org",
    "@type": "InsuranceAgency",
    name: f.name,
    url: f.links.website,
    telephone: f.phone.tel,
    email: f.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: f.address.street,
      addressLocality: f.address.city,
      addressRegion: f.address.region,
      postalCode: f.address.postal,
      addressCountry: "US"
    }
  };
  var s = document.createElement("script");
  s.type = "application/ld+json";
  s.textContent = JSON.stringify(ld);
  document.head.appendChild(s);
})();

window.DIGNA_FILL = function (root) {
  var f = window.DIGNA_FACTS;
  function get(path) {
    return path.split(".").reduce(function (o, k) { return o == null ? o : o[k]; }, f);
  }
  root = root || document;
  root.querySelectorAll("[data-f]").forEach(function (el) {
    var v = get(el.getAttribute("data-f"));
    if (v != null) el.textContent = v;
  });
  root.querySelectorAll("[data-href]").forEach(function (el) {
    var v = get(el.getAttribute("data-href"));
    if (v) el.setAttribute("href", v);
  });
  root.querySelectorAll("[data-tel]").forEach(function (el) {
    el.setAttribute("href", "tel:" + f.phone.tel);
  });
  root.querySelectorAll("[data-tel-local]").forEach(function (el) {
    el.setAttribute("href", "tel:" + f.phoneLocal.tel);
  });
  root.querySelectorAll("[data-mail]").forEach(function (el) {
    el.setAttribute("href", "mailto:" + f.email);
  });
  root.querySelectorAll("[data-hours]").forEach(function (el) {
    el.innerHTML = "";
    window.DIGNA_HOURS_TEXT().forEach(function (line) {
      var li = document.createElement("li");
      li.textContent = line;
      el.appendChild(li);
    });
  });
  root.querySelectorAll("[data-footer-links]").forEach(function (el) {
    el.innerHTML = "";
    f.footerLinks.forEach(function (l) {
      var li = document.createElement("li");
      var a = document.createElement("a");
      a.href = l.href;
      a.textContent = l.label;
      li.appendChild(a);
      el.appendChild(li);
    });
  });
  root.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });
};
