/* Idolmaker site data, shared by versions a, b, c and d. price: null shows "Pricing on request"; imageUrl: null shows a name tile. */
window.IDOLMAKER = {
  facts: {
    name: "Idolmaker Athletics",
    lockup: "Idolmaker Physique & Performance",
    shortName: "Idolmaker",
    category: "Strength and performance training for athletes",
    phoneDisplay: "(305) 401-6926",
    phoneHref: "tel:+13054016926",
    street: "12281 SW 130th St",
    city: "Miami",
    region: "FL",
    postal: "33186",
    geo: { lat: 25.647187, lng: -80.392795 },
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Idolmaker+Athletics+12281+SW+130th+St+Miami+FL+33186",
    hours: [
      { day: "Monday", short: "Mon", open: "16:15", close: "20:00" },
      { day: "Tuesday", short: "Tue", open: "16:15", close: "20:00" },
      { day: "Wednesday", short: "Wed", open: null, close: null },
      { day: "Thursday", short: "Thu", open: "16:15", close: "20:00" },
      { day: "Friday", short: "Fri", open: "16:15", close: "20:00" },
      { day: "Saturday", short: "Sat", open: "07:30", close: "12:00" },
      { day: "Sunday", short: "Sun", open: null, close: null }
    ],
    hoursNote: "Holiday hours are posted on Instagram.",
    primary: { label: "Book an Evaluation", href: "tel:+13054016926", aria: "Call (305) 401-6926 to book an evaluation" },
    secondary: { label: "Get Directions", href: "https://www.google.com/maps/search/?api=1&query=Idolmaker+Athletics+12281+SW+130th+St+Miami+FL+33186" },
    call: { label: "Call the Gym", href: "tel:+13054016926" },
    socials: [
      { name: "Instagram", handle: "@idolmakermiami", url: "https://www.instagram.com/idolmakermiami/" },
      { name: "Facebook", handle: "idolmakermiami", url: "https://www.facebook.com/idolmakermiami/" },
      { name: "Yelp", handle: "Idolmaker Physique and Performance", url: "https://www.yelp.com/biz/idolmaker-physique-and-performance-miami" }
    ],
    bio: "Idolmaker is a result driven organization that is committed to serving and delivering on every segment of your physique and performance needs.",
    taglines: {
      motto: "Preparation. Discipline. Execution.",
      outperform: "Idolmaker athletes outperforming the competition.",
      build: "Building Athletes. Developing Potential. Producing Results.",
      purpose: "At Idolmaker, we train with purpose."
    },
    promise: "Stronger, faster, measurably better athletes.",
    coach: {
      name: "Randy Scoates",
      role: "Founder and head coach",
      lines: [
        "Randy Scoates created Idolmaker.",
        "A coach with nearly 40 years of experience.",
        "Facebook lists Idolmaker as a Westside Barbell Certified Gym."
      ]
    },
    rating: { text: "92% recommend", count: 61, source: "Facebook", url: "https://www.facebook.com/idolmakermiami/reviews" },
    googleReviewsUrl: "https://www.google.com/maps/search/?api=1&query=Idolmaker+Athletics+12281+SW+130th+St+Miami+FL+33186",
    credit: { label: "Site by Twin Citys", url: "https://twincitys.net" }
  },

  categories: [
    { id: "athletes", name: "Athlete Performance", line: "Strength, speed and power for the sport each athlete plays.", sortOrder: 1 },
    { id: "testing", name: "Testing & Nutrition", line: "Measured, re-tested and adjusted, so progress is never a guess.", sortOrder: 2 },
    { id: "adults", name: "Physique & Adults", line: "The same coaching for adults, competitors and those who serve.", sortOrder: 3 }
  ],

  programs: [
    { id: "football", category: "athletes", name: "Football Performance", description: "Strength, power and speed work for linemen, linebackers, backs and receivers, from middle school to college.", price: null, imageUrl: "img/rack-plyo", alt: "Athlete in a blue shirt driving a bar upward inside a red squat rack, college banners on the wall", sortOrder: 1, available: true },
    { id: "wrestling", category: "athletes", name: "Wrestling Strength", description: "Strength, body control and weight-class development for high school wrestlers.", price: null, imageUrl: "img/ssb-squat", alt: "Athlete in red shorts squatting with a safety squat bar loaded with heavy plates, seen from behind", sortOrder: 2, available: true },
    { id: "specialists", category: "athletes", name: "Kicker & Specialist Training", description: "Lower-body power and in-season strength for kickers and long snappers, alongside OKC Kicking Camp.", price: null, imageUrl: "img/broad-jump", alt: "Athlete in a University School shirt lined up on a broad jump mat, turf lane behind him", sortOrder: 3, available: true },
    { id: "multisport", category: "athletes", name: "Multi-Sport Development", description: "Baseball, soccer, basketball and lacrosse athletes building strength, explosiveness and body composition.", price: null, imageUrl: "img/plyo-pushup", alt: "Athlete doing a plyometric push-up between two red plyo boxes on the gym floor", sortOrder: 4, available: true },
    { id: "portal", category: "athletes", name: "College & Portal Athletes", description: "College players and transfer-portal athletes training with Idolmaker while they are home.", price: null, imageUrl: "img/rack-lunge", alt: "Lifter doing a barbell split squat inside a squat rack, college banners on the wall", sortOrder: 5, available: true },
    { id: "testing", category: "testing", name: "Performance Testing", description: "Standing broad jump, 40-yard dash, exit velocity and other key performance indicators, measured and re-tested.", price: null, imageUrl: null, alt: "", sortOrder: 6, available: true },
    { id: "bodycomp", category: "testing", name: "Body Composition & Nutrition", description: "Body-fat and lean-body-mass checks, meal planning and accountability for athletes who need close monitoring.", price: null, imageUrl: null, alt: "", sortOrder: 7, available: true },
    { id: "physique", category: "adults", name: "Physique & Contest Prep", description: "Full competition prep, personalized training, nutrition guidance and contest readiness support.", price: null, imageUrl: "img/floor-dumbbells", alt: "Woman setting up a step-down exercise on a red box in a busy weight room with dumbbell racks", sortOrder: 8, available: true },
    { id: "adultstrength", category: "adults", name: "Adult Strength Training", description: "Individualized strength and physique coaching for adults, including clients over 40.", price: null, imageUrl: "img/turf-landmine", alt: "Lifter gripping two landmine bars on the green Idolmaker turf lane", sortOrder: 9, available: true },
    { id: "tactical", category: "adults", name: "Tactical Athletes", description: "Strength, power and explosiveness for people who serve and protect, such as sheriff's deputies.", price: null, imageUrl: null, alt: "", sortOrder: 10, available: true }
  ],

  method: [
    { id: "speed", name: "Bar speed, measured", text: "A meter on the bar tracks how fast each lift moves, so loads are set by speed, not guesswork." },
    { id: "westside", name: "Westside-style programming", text: "Chains, bands and weekly progressive overload, in a gym Facebook lists as Westside Barbell certified." },
    { id: "kpi", name: "Tested, then re-tested", text: "Broad jump, 40-yard dash, exit velocity, body fat and lean body mass are checked to show what is changing." },
    { id: "purpose", name: "Every rep has a reason", text: "Every set, every repetition, and every adjustment has a reason behind it." }
  ],

  results: [
    { id: "r1", athlete: "Zoe Delgado", classOf: 2029, school: "Florida Christian", sport: "Wrestling", headline: "Girls 155 lb. Champion", detail: "Went 4-0, all pins, at the Let Freedom Ring Tournament in Orlando.", image: "img/belt-155", alt: "Wrestler in a Patriot singlet holding a championship belt on a blue mat", minor: true },
    { id: "r2", athlete: "Luke Piedrahita", classOf: 2030, school: "True North Classical Academy", sport: "Wrestling", headline: "5-0 at the Tiger Tussle", detail: "Undefeated at the 2026 Tiger Tussle in Clewiston, Florida.", image: "img/wrestle-tussle", alt: "Referee raising the arm of a wrestler in a purple TN singlet after a match", minor: true },
    { id: "r3", athlete: "Zoe Delgado", classOf: 2029, school: "Florida Christian", sport: "Wrestling", headline: "Seahorse Open Champion", detail: "A perfect 3-0 for the Girls High School 155-lb. title. Ranked #11 nationally in the 145-lb. class by Sports Illustrated.", image: "img/belt-seahorse", alt: "Wrestler seated on the top step of a podium wearing a Seahorse Open championship belt", minor: true },
    { id: "r4", athlete: "Luke Piedrahita", classOf: 2030, school: "True North Classical Academy", sport: "Wrestling", headline: "120 to 150 lbs in 11 months", detail: "Five weight classes up, then 4-1 with 4 pins in his first duals at 150 lbs.", image: "img/wrestle-duals", alt: "Referee raising the arm of a wrestler in a True North singlet at a duals meet", minor: true },
    { id: "r5", athlete: "Aydin Hall", classOf: 2029, school: "Gulliver Prep", sport: "Football", headline: "117 tackles", detail: "An outstanding varsity sophomore season at linebacker, with a Jerry Rising Stars Top 10 week.", image: null, minor: true },
    { id: "r6", athlete: "Sheven Marshall", classOf: 2028, school: "South Dade High School", sport: "Football", headline: "14 sacks, 70 tackles", detail: "A productive junior season at defensive end, plus 7 lbs of lean body mass added.", image: null, minor: true },
    { id: "r7", athlete: "Matteo Miller", classOf: 2028, school: "Columbus High School", sport: "Football", headline: "#1 ranked kicker", detail: "Held the #1 spot in the weekly kicker rankings, with three Idolmaker kickers in the Top 5.", image: null, minor: true },
    { id: "r8", athlete: "Brandon Piedra", classOf: 2028, school: "Miami Southwest High School", sport: "Baseball", headline: "Invited to the Area Code Games", detail: "Hit .315 as a sophomore. An Idolmaker athlete for three years.", image: null, minor: true },
    { id: "r9", athlete: "Stive-Bentley Keumajou-Yondui", classOf: 2026, school: "University of Florida", sport: "Football", headline: "UF true freshman", detail: "Reclassified, graduated a year early and saw playing time at defensive tackle for Florida.", image: null, minor: false },
    { id: "r10", athlete: "Nick Milnthorpe", classOf: 2027, school: "University School", sport: "Football", headline: "8' 6\" standing broad jump", detail: "A kicker building the lower-body power that shows up on Friday nights.", image: null, minor: true },
    { id: "r11", athlete: "Mike", classOf: null, school: "Longtime Idolmaker athlete", sport: "Football", headline: "IFAF World Champion", detail: "Gold medal with his team at the IFAF World Championship in Dusseldorf, Germany.", image: null, minor: false },
    { id: "r12", athlete: "Gregory Talton", classOf: 2031, school: "True North", sport: "Football", headline: "19 yards per carry", detail: "Three touchdowns early in the season after a summer of KPI gains, then an All-Star Game nomination.", image: null, minor: true }
  ],

  gallery: [
    { id: "g1", src: "img/gym-lane", alt: "Long view down the Idolmaker gym: green turf lane, red racks and college banners along the walls", cls: "A" },
    { id: "g2", src: "img/gym-floor", alt: "Idolmaker training floor with a turf sprint lane between rows of red and black strength machines", cls: "B" },
    { id: "g3", src: "img/gym-floor-wide", alt: "Weight room with squat racks and benches while athletes train in the background", cls: "B" },
    { id: "g4", src: "img/turf-lunge", alt: "Lifter in a number 19 shirt doing a barbell lunge down the turf lane", cls: "A" },
    { id: "g5", src: "img/cable-row", alt: "Black and white photo of an athlete working a cable machine", cls: "C" },
    { id: "g6", src: "img/mural-lineman", alt: "Athlete standing on turf in front of the red idolmaker wall mural and a rack of resistance bands", cls: "B" },
    { id: "g7", src: "img/mural-portrait", alt: "Athlete in navy standing on turf in front of the red idolmaker mural", cls: "D" },
    { id: "g8", src: "img/exterior", alt: "White Idolmaker Athletics building with the street number 12281 by the door", cls: "E" }
  ],

  reviews: [
    {
      name: "Jesse R.",
      date: "January 2026",
      source: "Yelp",
      url: "https://www.yelp.com/biz/idolmaker-physique-and-performance-miami",
      quote: "This isn't your fancy commercial gym with AC and pop music playing.. But this warehouse gym frequented by athletes and competitive bodybuilders is where serious people come to train and get results.",
      excerpt: true
    }
  ],

  images: {
    "img/gym-lane": { w: 952, h: 1270, widths: [480, 800, 952] },
    "img/gym-floor": { w: 1179, h: 1008, widths: [480, 800, 1179] },
    "img/gym-floor-wide": { w: 1277, h: 952, widths: [480, 800, 1200, 1277] },
    "img/exterior": { w: 952, h: 1270, widths: [480, 800, 952] },
    "img/turf-landmine": { w: 640, h: 1136, widths: [480, 640] },
    "img/turf-lunge": { w: 640, h: 1136, widths: [480, 640] },
    "img/rack-lunge": { w: 640, h: 1136, widths: [480, 640] },
    "img/ssb-squat": { w: 640, h: 1136, widths: [480, 640] },
    "img/broad-jump": { w: 640, h: 1136, widths: [480, 640] },
    "img/plyo-pushup": { w: 640, h: 500, widths: [480, 640] },
    "img/cable-row": { w: 640, h: 510, widths: [480, 640] },
    "img/rack-plyo": { w: 640, h: 1136, widths: [480, 640] },
    "img/floor-dumbbells": { w: 640, h: 1136, widths: [480, 640] },
    "img/wrestle-tussle": { w: 640, h: 640, widths: [480, 640] },
    "img/wrestle-duals": { w: 640, h: 868, widths: [480, 640] },
    "img/belt-155": { w: 640, h: 966, widths: [480, 640] },
    "img/belt-seahorse": { w: 640, h: 1079, widths: [480, 640] },
    "img/mural-portrait": { w: 640, h: 772, widths: [480, 640] },
    "img/mural-lineman": { w: 640, h: 666, widths: [480, 640] }
  }
};
