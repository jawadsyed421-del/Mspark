// Product catalogue built from the shared Google Drive product photos.
// Image files live in /products/pNNN.jpg (numbered by photo time, oldest first).
window.CATEGORIES = [
  { slug: "specials", cover: 115,    name: "Mspark Specials",            blurb: "Our best sellers: Jhinga powder and steel chain, at rates no one else can match." },
  { slug: "lighting", cover: 2,     name: "Marine Lighting & Electrical", blurb: "LED floodlights, street lights, tubes and electrical essentials for deck and dock." },
  { slug: "rope", cover: 23,         name: "Ropes, Twine & Lines",        blurb: "HDPE fishing twine, polypropylene and braided rope for every mooring and net job." },
  { slug: "rigging", cover: 27,      name: "Rigging & Deck Hardware",     blurb: "Shackles, swivels, snatch blocks, pad eyes and heavy fixings." },
  { slug: "buoys", cover: 47,        name: "Buoys & Floats",              blurb: "High-visibility mooring floats and marker buoys." },
  { slug: "paints", cover: 64,       name: "Marine Paints & Coatings",    blurb: "Antifouling, primers, enamels, thinners and painting tools." },
  { slug: "lubricants", cover: 75,   name: "Engine Oils & Lubricants",    blurb: "Diesel engine oils, gear oil, coolant, grease and grease guns." },
  { slug: "engine-parts", cover: 91, name: "Engine, Pump & Plumbing",     blurb: "Couplings, U-joints, pumps, valves, hoses, clamps and fittings." },
  { slug: "tools", cover: 94,        name: "Hand Tools",                  blurb: "Hammers, saws, pliers, chisels, screwdrivers and measuring tools." },
  { slug: "safety", cover: 95,       name: "Safety, Deck & Galley",       blurb: "Work gloves, fish baskets, galley ware and cleaning supplies." }
];

window.PRODUCTS = [
  // Mspark specials (our USPs)
  { id: "jhinga-powder",      cat: "specials", name: "Jhinga Powder",                  img: [115], desc: "Mspark Jhinga (prawn) powder, our best seller. Packed in sealed jars and available in bulk for boat owners, fishermen and traders." },
  { id: "steel-chain",        cat: "specials", name: "Galvanised Steel Chain",         img: [116], desc: "Strong galvanised steel link chain for anchoring, mooring and securing gear on deck. Available in a range of link sizes and lengths." },

  // Lighting & electrical
  { id: "led-flood-lamp",     cat: "lighting", name: "Light Ray LED Flood Lamp",        img: [1],  desc: "Compact high-output LED flood lamp for deck, jetty and work-area lighting." },
  { id: "led-street-36w",     cat: "lighting", name: "36W LED Street Light",            img: [2],  desc: "Energy-saving 36 watt LED street light for docks, yards and walkways." },
  { id: "led-street-50w",     cat: "lighting", name: "50W LED Street Light (Lens)",     img: [3],  desc: "50 watt lens-type LED street light with wide, even beam spread." },
  { id: "led-street-24w",     cat: "lighting", name: "24W LED Eco Street Light",        img: [4],  desc: "Eco series 24 watt LED street light for low-power perimeter lighting." },
  { id: "led-tube",           cat: "lighting", name: "Sealed LED Tube Light",           img: [5],  desc: "Sealed LED tube with pre-wired lead, suited to damp and enclosed spaces." },
  { id: "led-batten",         cat: "lighting", name: "LED Batten Fitting",              img: [6, 7], desc: "Slim LED batten fitting for cabins, engine rooms and storage areas." },
  { id: "insulation-tape",    cat: "lighting", name: "Steelgrip PVC Insulation Tape",   img: [51], desc: "General-purpose PVC electrical insulation tape." },
  { id: "battery-terminal",   cat: "lighting", name: "Brass Battery Terminal Clamp",    img: [57], desc: "Heavy-duty brass battery terminal clamp for marine batteries." },

  // Rope & twine
  { id: "twine-blue",         cat: "rope", name: "HDPE Fishing Twine – Blue",           img: [20, 21], desc: "Ocean Twine HDPE fishing twine roll in blue, for netting and lashing." },
  { id: "twine-pink",         cat: "rope", name: "HDPE Fishing Twine – Pink",           img: [22], desc: "Ocean Twine HDPE fishing twine roll in pink." },
  { id: "twine-green",        cat: "rope", name: "Royal Synthetic Twine 6×3 – Green",   img: [23], desc: "Royal synthetic twine, 6×3 construction, green." },
  { id: "twine-yellow",       cat: "rope", name: "Synthetic Twine – Yellow",            img: [24], desc: "Synthetic fishing twine roll in yellow." },
  { id: "rope-bundle",        cat: "rope", name: "White Polyester Rope Bundle",         img: [61], desc: "Bundle of white polyester rope lengths for general marine use." },
  { id: "braided-rope",       cat: "rope", name: "Braided Rope Hank",                   img: [66], desc: "Soft braided white rope hank, easy on hands and fittings." },
  { id: "rope-coil-yellow",   cat: "rope", name: "Ocean Polypropylene Rope – Yellow",   img: [79], desc: "Ocean Rope polypropylene coil in high-visibility yellow." },

  // Rigging & deck hardware
  { id: "swivel-eye",         cat: "rigging", name: "Forged Eye-to-Eye Swivel",         img: [13], desc: "Forged steel eye-and-eye swivel for anchor and mooring lines." },
  { id: "bow-shackles",       cat: "rigging", name: "Galvanised Bow Shackles",          img: [26, 27], desc: "Hot-dip galvanised bow shackles with screw pins, multiple sizes." },
  { id: "snatch-block",       cat: "rigging", name: "Snatch Block Pulley",              img: [34, 36, 31], desc: "Heavy steel snatch block with nylon sheave and eye fitting." },
  { id: "pad-eye",            cat: "rigging", name: "Pad Eye Deck Plate",               img: [41], desc: "Weld-on pad eye plate for deck lifting and tie-down points." },
  { id: "nylon-sheave",       cat: "rigging", name: "Nylon Roller Sheave",              img: [11, 12], desc: "Heavy nylon roller sheave with steel bush." },
  { id: "steel-disc",         cat: "rigging", name: "Steel Pulley Disc",                img: [10], desc: "Machined steel pulley disc with centre boss." },
  { id: "steel-pins",         cat: "rigging", name: "Steel Pins & Hex Bolts",           img: [38], desc: "Hardened steel pins and hex bolts for shackles and fixings." },
  { id: "tie-rods",           cat: "rigging", name: "Long Hex Bolts / Tie Rods",        img: [87], desc: "Long galvanised hex-head bolts for through-hull and frame fixing." },
  { id: "angle-hooks",        cat: "rigging", name: "Steel Angle Hooks (Pack)",         img: [29], desc: "Bundle of L-shaped steel hooks for hanging and securing gear." },
  { id: "ss-fittings-pack",   cat: "rigging", name: "Stainless Steel Fittings Pack",    img: [62], desc: "Assorted small stainless steel fittings." },

  // Buoys & floats
  { id: "float-yellow",       cat: "buoys", name: "Mooring Float Ball – Yellow",        img: [45, 46], desc: "Hard plastic mooring float with twin lifting lugs." },
  { id: "buoy-orange",        cat: "buoys", name: "Marker Buoy – Orange",               img: [47], desc: "High-visibility orange marker buoy with top eye." },

  // Paints & coatings
  { id: "mogambo-antifouling",cat: "paints", name: "Mogambo Diamond Antifouling",       img: [63], desc: "Superior antifouling paint for fibre, steel and wooden boats." },
  { id: "gold-antifouling",   cat: "paints", name: "Gold Antifouling Paint – Pink",     img: [64, 65], desc: "Premium antifouling paint, pink shade, for fibre, wooden and steel hulls." },
  { id: "red-oxide-primer",   cat: "paints", name: "TruCare Red Oxide Metal Primer",    img: [88], desc: "Red oxide primer for strong adhesion and corrosion protection on metal." },
  { id: "apcolite-enamel",    cat: "paints", name: "Apcolite Premium Gloss Enamel",     img: [89], desc: "Premium gloss enamel finish for metal and wood." },
  { id: "thinner",            cat: "paints", name: "Mehta Paint Thinner",               img: [90], desc: "Thinner for enamel and oil-based paints." },
  { id: "roller-refills",     cat: "paints", name: "Paint Roller Refills",              img: [32], desc: "Microfibre paint roller refill sleeves." },
  { id: "roller-frame",       cat: "paints", name: "Mini Paint Roller Frame",           img: [18], desc: "Mini roller frame for detail and hull touch-up work." },
  { id: "wire-brushes",       cat: "paints", name: "Wire Scratch Brushes",              img: [28], desc: "Hand wire brushes for rust and paint removal." },
  { id: "wire-brushes-bulk",  cat: "paints", name: "Steel Wire Brushes (Bulk Pack)",    img: [30], desc: "Bulk pack of steel wire brushes for surface preparation." },
  { id: "paint-scraper",      cat: "paints", name: "Paint Scraper",                     img: [44], desc: "Flat steel scraper for old paint and fouling removal." },

  // Oils & lubricants
  { id: "mak-diamond",        cat: "lubricants", name: "MAK Diamond 15W-40 CF-4",       img: [72], desc: "Heavy-duty diesel engine oil, 15W-40." },
  { id: "servo-fleet",        cat: "lubricants", name: "Servo Fleet CF-4 15W-40",       img: [73], desc: "Fleet-grade diesel engine oil, 15W-40." },
  { id: "htf-coolant",        cat: "lubricants", name: "HTF Engine Coolant",            img: [74], desc: "Ready-to-use engine coolant for heat-exchanger cooled engines." },
  { id: "castrol-rx",         cat: "lubricants", name: "Castrol RX Super 15W-40",       img: [75], desc: "Diesel engine oil, 15W-40." },
  { id: "fizol-gear-oil",     cat: "lubricants", name: "Fizol Gear Oil EP-140",         img: [76], desc: "Extreme-pressure gear oil for gearboxes and drives." },
  { id: "gulf-super-duty",    cat: "lubricants", name: "Gulf Super Duty 15W-40",        img: [77], desc: "Heavy-duty engine oil, 15W-40." },
  { id: "fizol-ap3",          cat: "lubricants", name: "Fizol AP-3 Lithium Grease",     img: [48, 49], desc: "All-purpose lithium grease for bearings, winches and steering gear." },
  { id: "gripp-grease-gun",   cat: "lubricants", name: "Gripp Lever Grease Gun",        img: [92], desc: "Lever-type grease gun for workshop and on-board servicing." },
  { id: "bison-grease-gun",   cat: "lubricants", name: "Bison Grease Gun",              img: [93], desc: "Compact grease gun with flexible delivery." },
  { id: "funnels",            cat: "lubricants", name: "Plastic Funnels (Set)",         img: [98], desc: "Large and small funnels for oil and fuel transfer." },

  // Engine, pump & plumbing
  { id: "jaw-spider",         cat: "engine-parts", name: "Jaw Coupling Spider",          img: [35, 39], desc: "Polyurethane jaw coupling spider insert for pump and motor drives." },
  { id: "spider-190",         cat: "engine-parts", name: "Coupling Spider 190",          img: [37], desc: "Rubber coupling spider, size 190." },
  { id: "ujoint-cross",       cat: "engine-parts", name: "Universal Joint Cross",        img: [53, 55, 54, 56], desc: "Universal joint cross and flange yoke for propeller shafts." },
  { id: "water-pump",         cat: "engine-parts", name: "Cast Iron Water Pump",         img: [91], desc: "Belt-driven cast iron centrifugal water pump." },
  { id: "pump-assembly",      cat: "engine-parts", name: "Pump Housing Assembly",        img: [25], desc: "Pump housing assembly, supplied factory-wrapped." },
  { id: "lion-foot-valve",    cat: "engine-parts", name: "Lion Foot Valve",              img: [80], desc: "Non-return foot valve for pump suction lines." },
  { id: "ball-bearing",       cat: "engine-parts", name: "Sealed Ball Bearing",          img: [84], desc: "Sealed deep-groove ball bearing." },
  { id: "float-valve",        cat: "engine-parts", name: "Float Valve Strainer",         img: [52], desc: "Plastic float valve strainer for tanks and bilge lines." },
  { id: "silicone-hose",      cat: "engine-parts", name: "Silicone Coolant Hose",        img: [96], desc: "Reinforced silicone hose, straight and 90° elbow." },
  { id: "hose-clamps",        cat: "engine-parts", name: "Worm-Drive Hose Clamps",       img: [59], desc: "Assorted worm-drive hose clamps." },
  { id: "hose-nipples",       cat: "engine-parts", name: "Hose Nipple Connectors",       img: [71], desc: "Plastic hose nipple and barb connectors, mixed sizes." },
  { id: "gi-elbow",           cat: "engine-parts", name: "GI Pipe Elbow 90°",            img: [42, 43], desc: "Galvanised iron 90° threaded pipe elbow." },
  { id: "ss-tee",             cat: "engine-parts", name: "Stainless Threaded Tee Nipple",img: [99, 102], desc: "Stainless steel threaded nipple with side branch." },
  { id: "ss-adapter",         cat: "engine-parts", name: "Stainless Threaded Adapter",   img: [100, 101], desc: "Stainless steel threaded reducing adapter." },
  { id: "ptfe-tape",          cat: "engine-parts", name: "PTFE Thread Seal Tape",        img: [58], desc: "PTFE thread seal tape for leak-free threaded joints." },
  { id: "pvc-socket",         cat: "engine-parts", name: "PVC Pipe Socket",              img: [40], desc: "PVC pipe socket coupling." },

  // Hand tools
  { id: "combination-stone",  cat: "tools", name: "Carborundum Combination Stone",       img: [19], desc: "Dual-grit sharpening stone for blades and chisels." },
  { id: "cold-chisels",       cat: "tools", name: "Cold Chisels",                        img: [50], desc: "Hardened steel cold chisels." },
  { id: "screwdriver",        cat: "tools", name: "Long Screwdriver",                    img: [60], desc: "Long-shaft flat screwdriver with insulated handle." },
  { id: "screwdriver-set",    cat: "tools", name: "Screwdriver Set",                     img: [83], desc: "Set of screwdrivers with red grip handles." },
  { id: "ball-pein-hammer",   cat: "tools", name: "Ball Pein Hammer",                    img: [67], desc: "Ball pein hammer with wooden handle." },
  { id: "claw-hammer",        cat: "tools", name: "Steel Shaft Claw Hammer",             img: [70], desc: "Claw hammer with steel shaft and grip." },
  { id: "metro-saw",          cat: "tools", name: "Metro Hand Saw",                      img: [68, 69], desc: "General-purpose hand saw." },
  { id: "hacksaw-blades",     cat: "tools", name: "Hacksaw Blades",                      img: [81], desc: "Assorted hacksaw blades for metal cutting." },
  { id: "t-wrench",           cat: "tools", name: "T-Handle Box Spanner",                img: [82], desc: "T-handle box spanner for deep nuts." },
  { id: "kbs-plier",          cat: "tools", name: "KBS Gold Combination Plier",          img: [94], desc: "Combination plier with insulated grips." },
  { id: "measuring-tape",     cat: "tools", name: "Top-Line 50m Measuring Tape",         img: [33], desc: "50 metre metal-wired measuring tape." },

  // Safety, deck & galley
  { id: "pro-grip-gloves",    cat: "safety", name: "Pro Grip Nitrile Work Gloves",      img: [95], desc: "Nitrile-coated work gloves for grip in wet conditions." },
  { id: "pvc-gloves",         cat: "safety", name: "Starfish PVC Gloves",               img: [97], desc: "Long PVC gloves for fish handling and chemical work." },
  { id: "fish-basket-blue",   cat: "safety", name: "Fish Basket – Blue",                img: [85], desc: "Ventilated plastic fish basket." },
  { id: "fish-basket-green",  cat: "safety", name: "Fish Basket with Rope Handles",     img: [86], desc: "Ventilated plastic basket with rope handles." },
  { id: "steel-scrubbers",    cat: "safety", name: "Steel Scrubbers (Pack)",            img: [17], desc: "Stainless steel scrubbers for galley cleaning." },
  { id: "frying-pan",         cat: "safety", name: "Aluminium Frying Pan",              img: [14, 15], desc: "Long-handle aluminium galley frying pan." },
  { id: "aluminium-plate",    cat: "safety", name: "Aluminium Plate",                   img: [16], desc: "Deep aluminium serving plate." },
  { id: "aluminium-kettle",   cat: "safety", name: "Aluminium Kettle",                  img: [8, 9], desc: "Aluminium galley kettle." },
  { id: "shine7-cleaner",     cat: "safety", name: "Shine7 Cleaner 5L",                 img: [78], desc: "Toilet and surface cleaner for on-board washrooms." },

  // ---- Added from the December 2026 photo batch ----
  { id: "gama-filter",        cat: "engine-parts", name: "GAMA DLX Filter Element",     img: [103, 104], desc: "GAMA DLX replacement filter element for diesel engines, in standard and premium packs." },
  { id: "weichai-oil-filter", cat: "engine-parts", name: "Weichai Oil Filter Element",  img: [107], desc: "Weichai genuine assembly-part oil filter element for Weichai marine diesel engines." },
  { id: "optimax-v-belts",    cat: "engine-parts", name: "Optimax Eco V-Belts (C Section)", img: [108], desc: "Optimax Eco C-section V-belts for engine, pump and winch drives, in a range of lengths." },
  { id: "pvc-braided-hose",   cat: "engine-parts", name: "Braided PVC Hose Pipe",       img: [111], desc: "Clear PVC hose with braided reinforcement, sold by the coil for water, bilge and deck wash lines." },
  { id: "shakti-flashlight",  cat: "lighting",     name: "Shakti 5W Rechargeable Flashlight", img: [106], desc: "Rechargeable 5 watt LED flashlight for night work on deck and in the engine room." },
  { id: "montex-line-tester", cat: "tools",        name: "Montex Line Tester Screwdrivers", img: [105], desc: "Unbreakable mains line tester screwdrivers for quick electrical checks." },
  { id: "rope-green-22mm",    cat: "rope",         name: "Ocean Fishing Rope 22 mm – Green", img: [113], desc: "Ocean Ropes 3-strand fishing rope, 22 mm, green. Supplied in 55 metre coils." },
  { id: "six-in-one-line",    cat: "rope",         name: "Six-in-One Fishing Line – Green", img: [109], desc: "Six-in-One green fishing line roll for nets and hand lines." },
  { id: "steel-net-ring",     cat: "rigging",      name: "Steel Net Ring",              img: [114], desc: "Round steel ring with tang for scoop nets and landing nets." },
  { id: "wire-racks",         cat: "safety",       name: "Coated Wire Racks",           img: [110], desc: "Powder-coated wire racks with round holders, in red and blue." },
  { id: "jerry-can",          cat: "safety",       name: "Plastic Jerry Can",           img: [112], desc: "Heavy plastic jerry can with screw cap for drinking water, fuel or oil on board." }
];

window.productImg = function (n) { return "/products/p" + String(n).padStart(3, "0") + ".jpg"; };
window.catBySlug = function (s) { return window.CATEGORIES.find(function (c) { return c.slug === s; }); };
window.catCover = function (c) { return window.productImg(c.cover); };
window.productsIn = function (s) { return window.PRODUCTS.filter(function (p) { return p.cat === s; }); };
