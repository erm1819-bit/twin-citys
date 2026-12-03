window.JC = {
  facts: {
    name: "JC Meats",
    legalName: "JC Meats LLC",
    tagline: "Quality Cuts · Fresh Black Angus",
    motto: "This is what we do. We do it well.",
    phone: { display: "(786) 290-1986", tel: "+17862901986" },
    phone2: { display: "(786) 342-5098", tel: "+17863425098" },
    orderNote: "Call or text to order.",
    serviceArea: "Delivered anywhere in Miami",
    alsoCarry: ["Beef", "Pork", "Chicken", "Fish"],
    hours: null,
    address: { street: "21150 SW 167th Ave", city: "Miami", region: "FL", zip: "33196", show: false },
    instagram: { handle: "@jcmeats", url: "https://www.instagram.com/jcmeats/" },
    facebook: { url: "https://www.facebook.com/p/Jc-meats-Llc-100086891599331/" },
    points: [
      { k: "USDA Prime & Choice", v: "We name the grade on the cuts we sell." },
      { k: "Black Angus", v: "Black Angus beef is what we're known for." },
      { k: "Vacuum-sealed", v: "Sealed fresh, ready for the grill or the freezer." },
      { k: "Restaurant quality", v: "The cuts restaurants buy from us, open to everyone." }
    ],
    steps: [
      { n: "01", t: "Call or text", d: "Tell us the cuts and how much. Bulk orders welcome." },
      { n: "02", t: "We deliver", d: "Straight to your door, anywhere in Miami." },
      { n: "03", t: "You cook", d: "Grill it, sear it, meal-prep it." }
    ],
    doneness: [
      { name: "Blue Rare", f: 110 },
      { name: "Rare", f: 120 },
      { name: "Medium Rare", f: 130 },
      { name: "Medium", f: 140 },
      { name: "Medium Well", f: 150 }
    ]
  },

  categories: [
    { id: "boxes", name: "Boxes", line: "Bundles built for a cookout or a week of meals." },
    { id: "beef", name: "Beef", line: "USDA Black Angus, cut and sealed." },
    { id: "pork", name: "Pork & Sausage", line: "For the grill, next to the steak." },
    { id: "chicken", name: "Chicken", line: "Everyday protein, bought by the pound." }
  ],

  catalog: [
    { id: "bbq-box", category: "boxes", name: "BBQ in a Box", description: "2 flap steaks, 2 picanha steaks and 1 pack of Colombian chorizo.", price: 99.99, unit: "box", image: "picanha-chorizo", alt: "A vacuum-sealed picanha next to a pack of Colombian chorizo on a marble counter", primal: null, sortOrder: 1, available: true, sourceDate: "2025-07" },
    { id: "protein-box", category: "boxes", name: "Protein Box", description: "2 lb USDA Prime skirt steak, 2 lb USDA Choice NY strip and 5 lb USDA Grade A chicken breast.", price: 79.99, unit: "box", image: "skirt-cut", alt: "Strips of marbled skirt steak being cut on a wooden board", primal: null, sortOrder: 2, available: true, sourceDate: "2024-03" },
    { id: "picanha", category: "beef", name: "Picanha", description: "USDA Prime top sirloin cap with the fat cap left on.", price: 10.99, unit: "lb", image: "picanha-board", alt: "A raw picanha with its white fat cap on an end-grain cutting board", primal: "sirloin", sortOrder: 3, available: true, sourceDate: "2025-10" },
    { id: "flap", category: "beef", name: "Flap Meat", description: "USDA Black Angus. Tacos, stir-fries, the grill.", price: null, unit: "lb", image: "flap-held", alt: "A gloved hand holding up a long piece of raw flap meat", primal: "sirloin", sortOrder: 4, available: true, sourceDate: "2025-10" },
    { id: "ny-strip", category: "beef", name: "New York Strip", description: "USDA. For grilling, searing or meal prep.", price: null, unit: "lb", image: "ny-strip", alt: "Two seasoned raw New York strip steaks on a dark wood board", primal: "shortloin", sortOrder: 5, available: true, sourceDate: "2025-09" },
    { id: "skirt", category: "beef", name: "Skirt Steak", description: "USDA Prime. Comes in the Protein Box; call to ask about it by the pound.", price: null, unit: "lb", image: "skirt-cut", alt: "Marbled skirt steak strips on a cutting board", primal: "plate", sortOrder: 6, available: true, sourceDate: "2024-03" },
    { id: "chorizo", category: "pork", name: "Colombian Chorizo", description: "Pre-cooked, delivered frozen, grill-ready.", price: null, unit: "pack", image: "chorizo-pack", alt: "A vacuum-sealed pack of Colombian chorizo with its label", primal: null, sortOrder: 7, available: true, sourceDate: "2025-09" },
    { id: "chicken-breast", category: "chicken", name: "Chicken Breast", description: "USDA Grade A. Comes in the Protein Box; call for bulk.", price: null, unit: "lb", image: null, alt: "", primal: null, sortOrder: 8, available: true, sourceDate: "2024-03" }
  ],

  primals: [
    { id: "chuck", name: "Chuck" },
    { id: "rib", name: "Rib" },
    { id: "shortloin", name: "Short Loin" },
    { id: "sirloin", name: "Sirloin" },
    { id: "round", name: "Round" },
    { id: "brisket", name: "Brisket" },
    { id: "plate", name: "Short Plate" },
    { id: "flank", name: "Flank" }
  ],

  img: function (key, kind, small) {
    if (!key) return null;
    var base = (window.JC_BASE || "../shared/img/") + key + "-" + kind;
    return small ? base + "-" + small + ".webp" : base + ".webp";
  },
  price: function (item) {
    if (item.price == null) return "Call for price";
    return "$" + item.price.toFixed(2) + (item.unit === "lb" ? " / lb" : "");
  }
};
