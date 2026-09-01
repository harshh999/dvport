export interface ProjectImage {
  id: string;
  url: string;
  alt: string;
  caption: string;
  aspectRatio: "16/9" | "4/5" | "1/1" | "21/9" | "3/2" | "4/3";
  type: "hero" | "spatial-wide" | "detail-material" | "axonometric-plan" | "lighting-study" | "millwork-joinery" | "perspective";
  span?: "col-span-1" | "col-span-2" | "col-span-12" | "col-span-6" | "col-span-8" | "col-span-4";
}

export interface Project {
  id: string;
  slug: string;
  number: string;
  title: string;
  subtitle: string;
  category: "Residential" | "Commercial" | "Hospitality";
  year: string;
  location: string;
  scope: string[];
  area?: string;
  summary: string;
  description: string;
  concept: {
    headline: string;
    narrative: string;
    keyPoints: string[];
  };
  spatialStrategy: string;
  materials: {
    name: string;
    application: string;
  }[];
  palette: {
    name: string;
    hex: string;
    role: string;
  }[];
  softwareUsed: string[];
  coverImage: ProjectImage;
  images: ProjectImage[];
}

export const projectsData: Project[] = [
  {
    id: "proj-01",
    slug: "restructuring-waiting-in-government-opds-through-a-seating-system",
    number: "01",
    title: "Restructuring Waiting in Government OPDs Through a Seating System",
    subtitle: "An empathetic public healthcare seating system and spatial intervention enhancing patient dignity.",
    category: "Commercial",
    year: "2024",
    location: "Vadodara, Gujarat",
    scope: ["Spatial Architecture", "Public Systems", "Ergonomics", "3D Visualization"],
    area: "4,200 sq.ft",
    summary: "A public healthcare interior and modular seating intervention aimed at organizing circulation, improving patient dignity, and reducing waiting anxiety in high-density outpatient departments.",
    description: "Conceived as a human-centric public design intervention, this project restructures the chaotic waiting environments of municipal outpatient departments. By introducing modular, high-durability seating units with integrated queue management and natural ventilation pathways, the space reduces spatial tension while providing clear visual orientation.",
    concept: {
      headline: "Human-Centric Ergonomics & Order",
      narrative: "Transforming high-stress public waiting zones into dignified, intuitive environments through modular furniture geometry and spatial zoning.",
      keyPoints: [
        "Modular tandem seating blocks crafted from hygienic, anti-microbial compact laminate.",
        "Integrated directional signage and color-coded queue zones visible from central access corridors.",
        "Ergonomic lumbar support tailored for extended waiting periods across diverse age demographics."
      ]
    },
    spatialStrategy: "Primary circulation channels are kept wide and unobstructed, with waiting clusters arranged in staggered modular islands around natural light wells.",
    materials: [
      { name: "Anti-Microbial Compact Laminate", application: "Seating surfaces, armrests & integrated tray tables" },
      { name: "Powder-Coated Tubular Steel", application: "Structural base frames & floor anchoring" },
      { name: "Acoustic Recycled Felt Panels", application: "Wall-mounted acoustic baffles & privacy dividers" },
      { name: "Honed Terrazzo Flooring", application: "High-traffic circulation paths & entrance vestibule" }
    ],
    palette: [
      { name: "Sage Green", hex: "#7E8879", role: "Calming Seating Accents" },
      { name: "Warm Slate", hex: "#4A4D4A", role: "Steel Framework" },
      { name: "Sand Terrazzo", hex: "#D6CEBF", role: "Flooring Base" },
      { name: "Soft Alabaster", hex: "#F4F1EA", role: "Perimeter Walls" }
    ],
    softwareUsed: ["AutoCAD", "SketchUp", "Enscape", "Adobe Photoshop"],
    coverImage: {
      id: "img-01-cover",
      url: "/projects/restructuring-waiting-in-government-opds-through-a-seating-system/cover.jpg",
      alt: "Restructuring Waiting in Government OPDs - Modular seating layout and waiting atrium",
      caption: "Main outpatient waiting atrium featuring modular tandem seating islands and intuitive spatial circulation.",
      aspectRatio: "16/9",
      type: "hero"
    },
    images: [
      {
        id: "img-01-01",
        url: "/projects/restructuring-waiting-in-government-opds-through-a-seating-system/01-waiting-hall.jpg",
        alt: "Wide perspective of the OPD waiting hall and seating clusters",
        caption: "Wide view of the main waiting hall demonstrating staggered seating modules and daylight integration.",
        aspectRatio: "16/9",
        type: "spatial-wide",
        span: "col-span-12"
      },
      {
        id: "img-01-02",
        url: "/projects/restructuring-waiting-in-government-opds-through-a-seating-system/02-seating-detail.jpg",
        alt: "Detail of anti-microbial seating module and armrest joint",
        caption: "Ergonomic detail study: modular compact laminate seating with counter-sunk tamper-proof fasteners.",
        aspectRatio: "4/5",
        type: "millwork-joinery",
        span: "col-span-6"
      },
      {
        id: "img-01-03",
        url: "/projects/restructuring-waiting-in-government-opds-through-a-seating-system/03-circulation-plan.jpg",
        alt: "Axonometric zoning diagram showing circulation flow and seating placement",
        caption: "Circulation diagram illustrating separated emergency lanes, consultation access, and waiting pockets.",
        aspectRatio: "4/5",
        type: "axonometric-plan",
        span: "col-span-6"
      },
      {
        id: "img-01-04",
        url: "/projects/restructuring-waiting-in-government-opds-through-a-seating-system/04-queue-signage.jpg",
        alt: "Integrated directional signage and queue management pillar",
        caption: "Wayfinding integration: modular signage pillars seamlessly connected to seating base structures.",
        aspectRatio: "16/9",
        type: "perspective",
        span: "col-span-12"
      },
      {
        id: "img-01-05",
        url: "/projects/restructuring-waiting-in-government-opds-through-a-seating-system/05-daylight-study.jpg",
        alt: "Lighting study showing natural daylight penetration across waiting benches",
        caption: "Daylight simulation: skylight illumination casting soft shadows across the terrazzo floor.",
        aspectRatio: "4/3",
        type: "lighting-study",
        span: "col-span-6"
      },
      {
        id: "img-01-06",
        url: "/projects/restructuring-waiting-in-government-opds-through-a-seating-system/06-material-palette.jpg",
        alt: "Material sample board with laminate, powder-coated steel and terrazzo",
        caption: "Materiality composition: tactile balance of hygienic surfaces, robust steel, and acoustic felt.",
        aspectRatio: "4/3",
        type: "detail-material",
        span: "col-span-6"
      }
    ]
  },
  {
    id: "proj-02",
    slug: "residential-kitchen",
    number: "02",
    title: "Residential Kitchen",
    subtitle: "A minimal, highly functional culinary space designed around ergonomic workflows and warm materiality.",
    category: "Residential",
    year: "2024",
    location: "Ahmedabad, Gujarat",
    scope: ["Interior Architecture", "Bespoke Millwork", "Kitchen Ergonomics", "Materiality"],
    area: "450 sq.ft",
    summary: "A minimal, highly functional culinary space designed around seamless working triangles, concealed storage systems, and warm tactile timber.",
    description: "Designed as the warm heart of a modern home, this residential kitchen combines clean architectural geometry with intuitive culinary workflows. Continuous flush cabinetry hides appliances behind oak panels, while a honed stone island anchors the space for daily family gathering.",
    concept: {
      headline: "Architectural Purity & Culinary Flow",
      narrative: "Streamlining kitchen activities through hidden appliances, pocket door pantries, and a monolithic central island.",
      keyPoints: [
        "Continuous rift-sawn oak tall units concealing double refrigerators and appliance garages.",
        "Monolithic quartz island with cantilevered breakfast bar and flush induction hob.",
        "Recessed linear LED channels providing glare-free 3000K task lighting across prep surfaces."
      ]
    },
    spatialStrategy: "Optimized work triangle connecting prep, cooking, and washing zones, bounded by a full-height pantry wall and garden aperture.",
    materials: [
      { name: "Rift-Sawn European White Oak", application: "Full-height cabinetry, pocket doors & ceiling soffit" },
      { name: "Honed Taj Mahal Quartzite", application: "Waterfall island counter, prep surfaces & splashback" },
      { name: "Anodized Matte Black Aluminum", application: "Concealed finger pull channels & glass cabinet frames" },
      { name: "Micro-Topped Concrete Floor", application: "Continuous seamless floor plane" }
    ],
    palette: [
      { name: "Honey Oak", hex: "#B8A388", role: "Primary Wood Cabinets" },
      { name: "Taj Quartzite", hex: "#E4DED4", role: "Island Stone Counter" },
      { name: "Matte Black", hex: "#1C1C1B", role: "Channel Pulls & Fixtures" },
      { name: "Soft Greige", hex: "#D6CEBF", role: "Micro-Cement Floor" }
    ],
    softwareUsed: ["AutoCAD", "SketchUp", "Enscape", "Adobe Photoshop"],
    coverImage: {
      id: "img-02-cover",
      url: "/projects/residential-kitchen/cover.jpg",
      alt: "Residential Kitchen - Monolithic quartzite island and warm oak cabinetry",
      caption: "Central kitchen island with waterfall quartzite edge and continuous white oak cabinetry.",
      aspectRatio: "16/9",
      type: "hero"
    },
    images: [
      {
        id: "img-02-01",
        url: "/projects/residential-kitchen/01-kitchen-wide.jpg",
        alt: "Overall kitchen perspective highlighting the island and tall unit wall",
        caption: "Main kitchen perspective showing the harmony between natural stone, wood, and linear illumination.",
        aspectRatio: "16/9",
        type: "spatial-wide",
        span: "col-span-12"
      },
      {
        id: "img-02-02",
        url: "/projects/residential-kitchen/02-appliance-garage.jpg",
        alt: "Pocket doors opening to reveal concealed coffee and appliance station",
        caption: "Pantry detail: smooth pocket doors opening to reveal an integrated marble appliance garage.",
        aspectRatio: "4/5",
        type: "millwork-joinery",
        span: "col-span-6"
      },
      {
        id: "img-02-03",
        url: "/projects/residential-kitchen/03-island-stone.jpg",
        alt: "Close-up of quartzite waterfall counter edge and brass faucet",
        caption: "Tactile stone study: micro-beveled quartzite edge meeting brushed black metal hardware.",
        aspectRatio: "4/5",
        type: "detail-material",
        span: "col-span-6"
      },
      {
        id: "img-02-04",
        url: "/projects/residential-kitchen/04-breakfast-bar.jpg",
        alt: "Cantilevered oak breakfast bar with minimalist bar stools",
        caption: "Informal dining corner with cantilevered oak overhang and low-profile leather bar seating.",
        aspectRatio: "1/1",
        type: "perspective",
        span: "col-span-4"
      },
      {
        id: "img-02-05",
        url: "/projects/residential-kitchen/05-lighting-channel.jpg",
        alt: "Detail of under-cabinet recessed linear lighting channel",
        caption: "Lighting detail: warm 3000K recessed LED strip illuminating quartzite backsplash.",
        aspectRatio: "1/1",
        type: "lighting-study",
        span: "col-span-4"
      },
      {
        id: "img-02-06",
        url: "/projects/residential-kitchen/06-drawer-organizer.jpg",
        alt: "Custom walnut drawer dividers for cutlery and spice canisters",
        caption: "Bespoke millwork: solid walnut internal drawer organizers and soft-close mechanisms.",
        aspectRatio: "1/1",
        type: "millwork-joinery",
        span: "col-span-4"
      }
    ]
  },
  {
    id: "proj-03",
    slug: "florelia-the-art-of-sitting-beautifully",
    number: "03",
    title: "Florelia — The Art of Sitting Beautifully",
    subtitle: "A sculptural furniture exploration celebrating organic curves, refined upholstery, and seating elegance.",
    category: "Commercial",
    year: "2023",
    location: "Baroda, Gujarat",
    scope: ["Furniture Design", "Ergonomic Sculpting", "Material Curation", "Prototyping"],
    area: "1,200 sq.ft Gallery",
    summary: "A sculptural seating exploration celebrating botanical organic curves, artisanal upholstery, and ergonomic posture.",
    description: "Florelia is an architectural study in seating elegance, drawing inspiration from natural petal geometries. The collection pairs sculptural bentwood frames with rich bouclé wool upholstery, balancing soft tactile comfort with structural poise.",
    concept: {
      headline: "Botanical Forms & Ergonomic Grace",
      narrative: "Translating organic petal shapes into a refined armchair silhouette that cradles the human posture while acting as a standalone sculpture.",
      keyPoints: [
        "Steam-bent walnut wood frame providing fluid structural contours without visible joints.",
        "Multi-density ergonomic foam core providing gradual lumbar support and enduring comfort.",
        "Tactile cream bouclé textile upholstery hand-stitched over curvilinear curves."
      ]
    },
    spatialStrategy: "Designed to be viewed from 360 degrees in open residential salons, commercial foyers, and boutique gallery spaces.",
    materials: [
      { name: "Steam-Bent American Walnut", application: "Exposed chair frame, legs & armrest sweep" },
      { name: "Textured Cream Wool Bouclé", application: "Curvilinear seat shell & lumbar cushion" },
      { name: "Brushed Brass Foot Caps", application: "Protective leg tip detailing & accent ferrules" }
    ],
    palette: [
      { name: "Cream Bouclé", hex: "#E8E2D5", role: "Upholstery Shell" },
      { name: "Rich Walnut", hex: "#4A3B32", role: "Timber Frame" },
      { name: "Brushed Brass", hex: "#C2A878", role: "Metal Leg Details" },
      { name: "Warm Ivory", hex: "#FBFBFA", role: "Background Canvas" }
    ],
    softwareUsed: ["AutoCAD", "SketchUp", "Enscape", "Adobe Photoshop"],
    coverImage: {
      id: "img-03-cover",
      url: "/projects/florelia-the-art-of-sitting-beautifully/cover.jpg",
      alt: "Florelia Chair - Sculptural armchair in cream bouclé and steam-bent walnut",
      caption: "The Florelia Armchair: organic bentwood contours cradling a plush bouclé seat shell.",
      aspectRatio: "16/9",
      type: "hero"
    },
    images: [
      {
        id: "img-03-01",
        url: "/projects/florelia-the-art-of-sitting-beautifully/01-chair-profile.jpg",
        alt: "Side profile of the Florelia armchair highlighting the sweeping armrest",
        caption: "Side profile study: sweeping walnut wood armrest transitioning into slim tapered legs.",
        aspectRatio: "16/9",
        type: "spatial-wide",
        span: "col-span-12"
      },
      {
        id: "img-03-02",
        url: "/projects/florelia-the-art-of-sitting-beautifully/02-fabric-texture.jpg",
        alt: "Close-up of hand-stitched bouclé wool texture and wood joint",
        caption: "Tactile detail: cream bouclé wool weave meeting precision-mortised walnut joint.",
        aspectRatio: "4/5",
        type: "detail-material",
        span: "col-span-6"
      },
      {
        id: "img-03-03",
        url: "/projects/florelia-the-art-of-sitting-beautifully/03-gallery-setting.jpg",
        alt: "Pair of Florelia chairs in a minimal gallery setting with warm lighting",
        caption: "Gallery arrangement: twin Florelia chairs framed by natural daylight and raw plaster walls.",
        aspectRatio: "4/5",
        type: "perspective",
        span: "col-span-6"
      },
      {
        id: "img-03-04",
        url: "/projects/florelia-the-art-of-sitting-beautifully/04-ergonomic-lines.jpg",
        alt: "Wireframe model of curvature and lumbar support contours",
        caption: "Ergonomic study: computational curvature analysis optimizing seating angle and support.",
        aspectRatio: "16/9",
        type: "axonometric-plan",
        span: "col-span-12"
      },
      {
        id: "img-03-05",
        url: "/projects/florelia-the-art-of-sitting-beautifully/05-brass-cap-detail.jpg",
        alt: "Detail of brushed brass foot cap meeting polished hardwood floor",
        caption: "Hardware detail: custom machined brass leg ferrule with concealed rubber floor glide.",
        aspectRatio: "4/3",
        type: "detail-material",
        span: "col-span-6"
      },
      {
        id: "img-03-06",
        url: "/projects/florelia-the-art-of-sitting-beautifully/06-prototype-workshop.jpg",
        alt: "Artisanal woodworking workshop showing steam bending jig",
        caption: "Prototyping phase: hand-crafting steam-bent timber frames in the local artisan workshop.",
        aspectRatio: "4/3",
        type: "spatial-wide",
        span: "col-span-6"
      }
    ]
  },
  {
    id: "proj-04",
    slug: "pratapnagar-railway-shed",
    number: "04",
    title: "Pratapnagar Railway Shed",
    subtitle: "An adaptive reuse and industrial interior architecture project preserving historic railway heritage.",
    category: "Commercial",
    year: "2023",
    location: "Vadodara, Gujarat",
    scope: ["Adaptive Reuse", "Industrial Interior Architecture", "Spatial Planning", "Lighting"],
    area: "8,500 sq.ft",
    summary: "An adaptive reuse proposal transforming an early 20th-century industrial railway workshop into a vibrant public cultural and design pavilion.",
    description: "This adaptive reuse project honors the historic iron lattice trusses and exposed brickwork of the Pratapnagar Railway Shed. By inserting floating steel mezzanines and timber exhibition pods within the soaring industrial envelope, the space marries historic railway heritage with contemporary public programming.",
    concept: {
      headline: "Industrial Heritage & Modern Adaptability",
      narrative: "Preserving authentic industrial patinas while introducing light-touch structural insertions for exhibitions, coffee culture, and design ateliers.",
      keyPoints: [
        "Restored riveted steel roof trusses and clerestory skylights flooding the hall with daylight.",
        "Floating mezzanine catwalks constructed from lightweight perforated black steel.",
        "Freestanding birch plywood exhibition pods serving as micro-galleries and workshop pods."
      ]
    },
    spatialStrategy: "Central linear avenue following the original train track line, flanked by flexible exhibition bays and suspended mezzanine viewing decks.",
    materials: [
      { name: "Exposed Historic Brickwork", application: "Restored perimeter masonry walls & archways" },
      { name: "Perforated Black Steel", application: "Mezzanine decks, balustrades & industrial stairs" },
      { name: "Birch Plywood", application: "Freestanding pavilion pods & demountable partitions" },
      { name: "Polished Concrete Slab", application: "Continuous ground plane with inlaid metal track lines" }
    ],
    palette: [
      { name: "Terracotta Brick", hex: "#A85842", role: "Historic Masonry" },
      { name: "Industrial Carbon", hex: "#232220", role: "Steel Framework" },
      { name: "Birch Natural", hex: "#D6C7B2", role: "Timber Insertion" },
      { name: "Concrete Gray", hex: "#B8B2A6", role: "Floor Surface" }
    ],
    softwareUsed: ["AutoCAD", "SketchUp", "Enscape", "Adobe Photoshop"],
    coverImage: {
      id: "img-04-cover",
      url: "/projects/pratapnagar-railway-shed/cover.jpg",
      alt: "Pratapnagar Railway Shed - Soaring industrial roof trusses and floating mezzanine",
      caption: "Central hall of the Pratapnagar Railway Shed featuring restored iron trusses and floating steel mezzanines.",
      aspectRatio: "16/9",
      type: "hero"
    },
    images: [
      {
        id: "img-04-01",
        url: "/projects/pratapnagar-railway-shed/01-main-avenue.jpg",
        alt: "Main central avenue following historic railway tracks",
        caption: "Main central avenue framed by brick arches and soaring skylights overhead.",
        aspectRatio: "16/9",
        type: "spatial-wide",
        span: "col-span-12"
      },
      {
        id: "img-04-02",
        url: "/projects/pratapnagar-railway-shed/02-timber-pod.jpg",
        alt: "Freestanding birch plywood exhibition pod inside brick hall",
        caption: "Intervention detail: demountable birch plywood pavilion pod functioning as a design gallery.",
        aspectRatio: "4/5",
        type: "perspective",
        span: "col-span-6"
      },
      {
        id: "img-04-03",
        url: "/projects/pratapnagar-railway-shed/03-truss-detail.jpg",
        alt: "Close-up of restored riveted steel roof truss and skylight glass",
        caption: "Heritage detail: restored 1920s riveted steel truss bathed in diffused clerestory sunlight.",
        aspectRatio: "4/5",
        type: "detail-material",
        span: "col-span-6"
      },
      {
        id: "img-04-04",
        url: "/projects/pratapnagar-railway-shed/04-mezzanine-deck.jpg",
        alt: "Perspective from floating steel mezzanine looking down at exhibition floor",
        caption: "Elevated view from the perforated steel mezzanine overlooking ground floor workshops.",
        aspectRatio: "16/9",
        type: "spatial-wide",
        span: "col-span-12"
      },
      {
        id: "img-04-05",
        url: "/projects/pratapnagar-railway-shed/05-lighting-dusk.jpg",
        alt: "Atmospheric evening illumination showing linear downlights in brick arches",
        caption: "Evening lighting scheme: warm 2700K spotlights highlighting historic masonry textures.",
        aspectRatio: "1/1",
        type: "lighting-study",
        span: "col-span-6"
      },
      {
        id: "img-04-06",
        url: "/projects/pratapnagar-railway-shed/06-master-section.jpg",
        alt: "Architectural section diagram of shed and mezzanine levels",
        caption: "Transverse section diagram showing vertical clearance and mezzanine structural integration.",
        aspectRatio: "1/1",
        type: "axonometric-plan",
        span: "col-span-6"
      }
    ]
  },
  {
    id: "proj-05",
    slug: "copper-bell-art",
    number: "05",
    title: "Copper Bell Art",
    subtitle: "A tactile interior installation and acoustic wall feature honoring traditional metalsmithing craft.",
    category: "Hospitality",
    year: "2024",
    location: "Surat, Gujarat",
    scope: ["Interior Installation", "Acoustic Craft", "Lighting Choreography", "Materiality"],
    area: "1,600 sq.ft",
    summary: "An immersive hospitality installation and acoustic spatial feature incorporating handcrafted copper bells and warm atmospheric lighting.",
    description: "Copper Bell Art celebrates the ancient metalworking traditions of western India through a contemporary interior installation. Suspended within a double-height dining pavilion, hundreds of hand-tuned copper bells create an acoustic and visual canopy that catches warm evening light.",
    concept: {
      headline: "Artisanal Metalwork & Acoustic Presence",
      narrative: "Reinterpreting traditional copper bell craft as a kinetic interior ceiling feature and acoustic dampening screen.",
      keyPoints: [
        "Hand-beaten copper bells sourced from local Kutch artisan metalworkers.",
        "Graduated density suspension array creating a warm wave overhead.",
        "Concealed directional fiber-optic lights illuminating individual bell patinas."
      ]
    },
    spatialStrategy: "Overhead installation floating above the main dining salon, acting as a spatial landmark visible from both entrance foyer and mezzanine dining booths.",
    materials: [
      { name: "Hand-Beaten Copper & Brass Bells", application: "Suspended ceiling array & wall sculpture screen" },
      { name: "Charcoal Lime Plaster", application: "Dark backdrop walls absorbing reflections" },
      { name: "Reclaimed Teak Wood", application: "Dining tables & millwork trim" },
      { name: "Warm Woven Linen Drapery", application: "Perimeter acoustic window curtains" }
    ],
    palette: [
      { name: "Copper Patina", hex: "#B86A4B", role: "Primary Bell Accent" },
      { name: "Dark Charcoal", hex: "#232220", role: "Backdrop Walls" },
      { name: "Warm Teak", hex: "#8A5A36", role: "Dining Tables" },
      { name: "Soft Linen", hex: "#E8E2D5", role: "Window Drapery" }
    ],
    softwareUsed: ["AutoCAD", "SketchUp", "Enscape", "Adobe Photoshop"],
    coverImage: {
      id: "img-05-cover",
      url: "/projects/copper-bell-art/cover.jpg",
      alt: "Copper Bell Art - Suspended copper bell installation above dining salon",
      caption: "Double-height dining pavilion framed by hundreds of hand-beaten copper bells catching warm evening light.",
      aspectRatio: "16/9",
      type: "hero"
    },
    images: [
      {
        id: "img-05-01",
        url: "/projects/copper-bell-art/01-bell-canopy.jpg",
        alt: "Wide shot of copper bell canopy glowing in warm ambient light",
        caption: "Overhead perspective showing the undulating canopy of hand-beaten copper bells.",
        aspectRatio: "16/9",
        type: "spatial-wide",
        span: "col-span-12"
      },
      {
        id: "img-05-02",
        url: "/projects/copper-bell-art/02-bell-macro.jpg",
        alt: "Close-up macro of hand-beaten copper texture and brass clapper",
        caption: "Craft detail: hand-hammered copper surface texture showing subtle metallic patinas.",
        aspectRatio: "4/5",
        type: "detail-material",
        span: "col-span-6"
      },
      {
        id: "img-05-03",
        url: "/projects/copper-bell-art/03-dining-booth.jpg",
        alt: "Intimate dining booth under copper bell installation",
        caption: "Dining booth setting enveloped in soft acoustic quietude and warm directional spotlighting.",
        aspectRatio: "4/5",
        type: "perspective",
        span: "col-span-6"
      },
      {
        id: "img-05-04",
        url: "/projects/copper-bell-art/04-mezzanine-view.jpg",
        alt: "View from mezzanine looking down at glowing copper canopy",
        caption: "Mezzanine vista: looking down through the floating metal canopy onto ground floor tables.",
        aspectRatio: "16/9",
        type: "spatial-wide",
        span: "col-span-12"
      },
      {
        id: "img-05-05",
        url: "/projects/copper-bell-art/05-artisan-craft.jpg",
        alt: "Artisan hammering copper bell in traditional workshop",
        caption: "Heritage connection: working directly with traditional bell-makers in Gujarat.",
        aspectRatio: "1/1",
        type: "detail-material",
        span: "col-span-4"
      },
      {
        id: "img-05-06",
        url: "/projects/copper-bell-art/06-lighting-reflections.jpg",
        alt: "Light reflections bouncing off copper surfaces onto plaster wall",
        caption: "Atmospheric study: warm optical reflections dancing across dark plaster walls.",
        aspectRatio: "1/1",
        type: "lighting-study",
        span: "col-span-4"
      },
      {
        id: "img-05-07",
        url: "/projects/copper-bell-art/07-installation-grid.jpg",
        alt: "Reflected ceiling plan showing suspension points and light fixtures",
        caption: "Reflected ceiling plan detailing structural wire anchors and fiber-optic light points.",
        aspectRatio: "1/1",
        type: "axonometric-plan",
        span: "col-span-4"
      }
    ]
  }
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projectsData.find((p) => p.slug === slug);
}

export function getNextProject(currentSlug: string): Project {
  const currentIndex = projectsData.findIndex((p) => p.slug === currentSlug);
  if (currentIndex === -1 || currentIndex === projectsData.length - 1) {
    return projectsData[0];
  }
  return projectsData[currentIndex + 1];
}

export function getPreviousProject(currentSlug: string): Project {
  const currentIndex = projectsData.findIndex((p) => p.slug === currentSlug);
  if (currentIndex <= 0) {
    return projectsData[projectsData.length - 1];
  }
  return projectsData[currentIndex - 1];
}
