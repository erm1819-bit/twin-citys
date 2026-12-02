window.DIGNA_CATALOG = {
  categories: [
    { id: "auto", name: "Auto", title: "Auto insurance", line: "Quality coverage at an affordable price.", sortOrder: 1, sourceUrl: "https://dignainsurance.com/auto-insurance/" },
    { id: "home", name: "Home", title: "Home insurance", line: "Protect the house and everything inside it.", sortOrder: 2, sourceUrl: "https://dignainsurance.com/home-insurance/" },
    { id: "commercial", name: "Business", title: "Commercial insurance", line: "Your business is our business.", sortOrder: 3, sourceUrl: "https://dignainsurance.com/commercial-insurance/" },
    { id: "life", name: "Life", title: "Life insurance", line: "Protect the people you love.", sortOrder: 4, sourceUrl: "https://dignainsurance.com/life-insurance/" },
    { id: "health", name: "Health", title: "Health insurance", line: "Stay healthy, stay well.", sortOrder: 5, sourceUrl: "https://dignainsurance.com/health-insurance/" }
  ],
  items: [
    { id: "auto-personal", category: "auto", name: "Personal auto", description: "Pick your coverage, limits and deductible with an agent. Florida requires PIP and Property Damage Liability to register a vehicle.", price: null, priceLabel: "Free quote", imageUrl: null, sortOrder: 1, available: true, featured: true },
    { id: "home-owners", category: "home", name: "Homeowners", description: "Covers the home, attached structures, your belongings and certain renovations. Often required by your mortgage lender.", price: null, priceLabel: "Free quote", imageUrl: null, sortOrder: 1, available: true, featured: true },
    { id: "com-gl", category: "commercial", name: "General liability", description: "Protection when a customer or another business claims injury or damage caused by your work.", price: null, priceLabel: "Free quote", imageUrl: null, sortOrder: 1, available: true, featured: true },
    { id: "com-property", category: "commercial", name: "Commercial property", description: "Covers the building, equipment and inventory your business runs on.", price: null, priceLabel: "Free quote", imageUrl: null, sortOrder: 2, available: true },
    { id: "com-auto", category: "commercial", name: "Commercial auto", description: "Personalized coverage for the vehicles your business uses.", price: null, priceLabel: "Free quote", imageUrl: null, sortOrder: 3, available: true },
    { id: "com-cyber", category: "commercial", name: "Cyber insurance", description: "Coverage for data breaches and online attacks against your business.", price: null, priceLabel: "Free quote", imageUrl: null, sortOrder: 4, available: true },
    { id: "com-professional", category: "commercial", name: "Professional liability", description: "Protection when a client says your advice or service cost them money.", price: null, priceLabel: "Free quote", imageUrl: null, sortOrder: 5, available: true },
    { id: "com-workers", category: "commercial", name: "Workers' compensation", description: "Covers employees hurt on the job. Required by law in Florida.", price: null, priceLabel: "Free quote", imageUrl: null, sortOrder: 6, available: true },
    { id: "life-term", category: "life", name: "Term life", description: "Coverage for a set number of years, usually the lowest cost way to protect a family.", price: null, priceLabel: "Free quote", imageUrl: null, sortOrder: 1, available: true, featured: true },
    { id: "life-whole", category: "life", name: "Whole life", description: "Lifelong coverage that also builds cash value.", price: null, priceLabel: "Free quote", imageUrl: null, sortOrder: 2, available: true },
    { id: "life-universal", category: "life", name: "Universal life", description: "Lifelong coverage with flexible premiums.", price: null, priceLabel: "Free quote", imageUrl: null, sortOrder: 3, available: true },
    { id: "life-funeral", category: "life", name: "Funeral cover", description: "Pays for funeral costs so your family does not have to.", price: null, priceLabel: "Free quote", imageUrl: null, sortOrder: 4, available: true },
    { id: "life-income", category: "life", name: "Death income", description: "Monthly income for your family if you pass away.", price: null, priceLabel: "Free quote", imageUrl: null, sortOrder: 5, available: true },
    { id: "life-critical", category: "life", name: "Critical illness", description: "A payment if you are diagnosed with a covered serious illness.", price: null, priceLabel: "Free quote", imageUrl: null, sortOrder: 6, available: true },
    { id: "life-disability", category: "life", name: "Disability", description: "Replaces part of your income if you cannot work.", price: null, priceLabel: "Free quote", imageUrl: null, sortOrder: 7, available: true },
    { id: "health-plans", category: "health", name: "Health plans", description: "Individual and family health plans for Florida residents.", price: null, priceLabel: "Free quote", imageUrl: null, sortOrder: 1, available: true, featured: true }
  ]
};

window.DIGNA_ITEMS_BY_CATEGORY = function () {
  var c = window.DIGNA_CATALOG;
  return c.categories.slice().sort(function (a, b) { return a.sortOrder - b.sortOrder; }).map(function (cat) {
    return {
      category: cat,
      items: c.items.filter(function (i) { return i.category === cat.id && i.available; }).sort(function (a, b) { return a.sortOrder - b.sortOrder; })
    };
  });
};

window.DIGNA_ESC = function (s) {
  return String(s == null ? "" : s).replace(/[&<>"']/g, function (ch) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
  });
};
