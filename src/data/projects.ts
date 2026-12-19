export interface ProjectImage {
  id: string;
  url: string;
  alt: string;
  caption: string;
  aspectRatio: "16/9" | "4/5" | "1/1" | "21/9" | "3/2" | "4/3";
  type: "hero" | "spatial-wide" | "detail-material" | "axonometric-plan" | "lighting-study" | "millwork-joinery" | "perspective";
  span?: "col-span-1" | "col-span-2" | "col-span-12" | "col-span-6" | "col-span-8" | "col-span-4";
}

export interface ProjectGallerySubsection {
  id: string;
  number: string;
  title: string;
  description?: string;
  images: ProjectImage[];
}

export interface ProjectGallerySection {
  id: string;
  number: string;
  eyebrow: string;
  title: string;
  description: string;
  processStages?: {
    title: string;
    items: string[];
  }[];
  note?: string;
  images: ProjectImage[];
  subsections?: ProjectGallerySubsection[];
}

export interface ProjectCaseStudy {
  overview: {
    heading: string;
    text: string;
  };
  designChallenge: {
    heading: string;
    text: string;
  };
  designApproach: {
    heading: string;
    text: string;
  };
  designSolution: {
    heading: string;
    text: string;
  };
  keyFeatures: string[];
  materials: {
    heading: string;
    text: string;
  };
  designIntent: {
    heading: string;
    text: string;
  };
}

export interface Project {
  id: string;
  slug: string;
  number: string;
  title: string;
  subtitle: string;
  category: "Residential" | "Commercial" | "Hospitality" | "Healthcare Interior Design";
  year: string;
  location: string;
  scope: string[];
  area?: string;
  summary: string;
  description: string;
  caseStudy?: ProjectCaseStudy;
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
  gallerySections?: ProjectGallerySection[];
}

export const projectsData: Project[] = [
  {
    id: "proj-01",
    slug: "restructuring-waiting-in-government-opds-through-a-seating-system",
    number: "01",
    title: "Restructuring Waiting in Government OPDs Through a Seating System",
    subtitle: "A modular seating intervention designed to improve comfort, accessibility, hygiene and spatial organization in government hospital outpatient waiting areas.",
    category: "Healthcare Interior Design",
    year: "2025–2026",
    location: "Vadodara, Gujarat",
    scope: ["Healthcare Interior Design", "Modular Seating System", "Ergonomics", "Spatial Organization"],
    area: "4,200 sq.ft",
    summary: "A modular seating intervention designed to improve comfort, accessibility, hygiene and spatial organization in government hospital outpatient waiting areas.",
    description: "Government hospital OPD waiting areas often accommodate large numbers of patients for extended periods. Existing seating frequently lacks ergonomic support, accessibility and hygienic detailing, while poorly organized seating can obstruct circulation. This project explores how a modular seating system can improve the waiting experience without requiring changes to the existing hospital architecture.",
    caseStudy: {
      overview: {
        heading: "Project Overview",
        text: "Government hospital OPD waiting areas often accommodate large numbers of patients for extended periods. Existing seating frequently lacks ergonomic support, accessibility and hygienic detailing, while poorly organized seating can obstruct circulation. This project explores how a modular seating system can improve the waiting experience without requiring changes to the existing hospital architecture."
      },
      designChallenge: {
        heading: "The Challenge",
        text: "Observations at GMERS Hospital and SSG Hospital in Vadodara highlighted issues such as overcrowded waiting zones, circulation conflicts, inadequate seating support, limited accessibility and maintenance concerns. The design needed to respond to these practical challenges within the constraints of a busy government healthcare environment."
      },
      designApproach: {
        heading: "Design Approach",
        text: "The project translates on-site observations, user behaviour studies, ergonomic considerations and comparative furniture research into a modular seating solution. The approach prioritizes individual seating comfort, organized circulation, easy maintenance and adaptability to different OPD layouts."
      },
      designSolution: {
        heading: "The Design Solution",
        text: "A modular, beam-mounted seating system with individual contoured seats and backrests. Its adaptable arrangement allows multiple seating configurations while maintaining a consistent design language."
      },
      keyFeatures: [
        "Modular 2, 3, 4 and 5-seater configurations",
        "Ergonomically contoured individual seats and backrests",
        "Fold-up intermediate armrests",
        "Integrated hooks for personal belongings",
        "Optional child seating and footrest",
        "Replaceable seating components for easier maintenance"
      ],
      materials: {
        heading: "Material & Construction",
        text: "A powder-coated mild steel structural frame paired with moulded polypropylene seats, backrests and armrests. The combination is intended to provide structural durability, smooth easy-to-clean surfaces and replaceable components."
      },
      designIntent: {
        heading: "Design Intent",
        text: "Supporting care through comfort — transforming a functional hospital waiting area into a more organized, accessible and dignified patient environment through thoughtful furniture design."
      }
    },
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
      url: "/Thesis/cover.png",
      alt: "Restructuring Waiting in Government OPDs Through a Seating System - Cover",
      caption: "Restructuring Waiting in Government OPDs Through a Seating System — modular seating intervention.",
      aspectRatio: "16/9",
      type: "hero"
    },
    images: [
      {
        id: "img-01-01",
        url: "/Thesis/bench1.jpg",
        alt: "Existing OPD Seating - Bench-1, SSG Hospital, (Sir SayajiRao General Hospital) Vadodara.",
        caption: "Existing OPD Seating - Bench-1, SSG Hospital, (Sir SayajiRao General Hospital) Vadodara.",
        aspectRatio: "3/2",
        type: "spatial-wide",
        span: "col-span-4"
      },
      {
        id: "img-01-02",
        url: "/Thesis/bench2.jpg",
        alt: "Existing OPD Seating - Bench-2, SSG Hospital, (Sir SayajiRao General Hospital) Vadodara.",
        caption: "Existing OPD Seating - Bench-2, SSG Hospital, (Sir SayajiRao General Hospital) Vadodara.",
        aspectRatio: "3/2",
        type: "spatial-wide",
        span: "col-span-4"
      },
      {
        id: "img-01-03",
        url: "/Thesis/bench3.jpg",
        alt: "Existing OPD Seating - Bench-3, SSG Hospital, (Sir SayajiRao General Hospital) Vadodara.",
        caption: "Existing OPD Seating - Bench-3, SSG Hospital, (Sir SayajiRao General Hospital) Vadodara.",
        aspectRatio: "3/2",
        type: "spatial-wide",
        span: "col-span-4"
      },
      {
        id: "img-01-04",
        url: "/Thesis/bench4.jpeg",
        alt: "Existing OPD Seating - Bench-1, GMERS Hospital (Gujarat Medical Education and Research Society) Vadodara.",
        caption: "Existing OPD Seating - Bench-1, GMERS Hospital (Gujarat Medical Education and Research Society) Vadodara.",
        aspectRatio: "4/5",
        type: "detail-material",
        span: "col-span-6"
      },
      {
        id: "img-01-05",
        url: "/Thesis/bench5.jpeg",
        alt: "Existing OPD Seating - Bench-2, GMERS Hospital (Gujarat Medical Education and Research Society) Vadodara.",
        caption: "Existing OPD Seating - Bench-2, GMERS Hospital (Gujarat Medical Education and Research Society) Vadodara.",
        aspectRatio: "4/5",
        type: "detail-material",
        span: "col-span-6"
      },
      {
        id: "img-01-06",
        url: "/Thesis/Uncomfortable.jpeg",
        alt: "Patients experiencing discomfort and lack of ergonomic support on existing OPD benches.",
        caption: "Problem Identification — Patients experiencing discomfort and inadequate ergonomic support on existing OPD waiting benches.",
        aspectRatio: "3/2",
        type: "perspective",
        span: "col-span-12"
      },
      {
        id: "img-01-07",
        url: "/Thesis/uc1.jpg",
        alt: "Observed patient posture strain on existing hospital waiting bench 01.",
        caption: "Observed Discomfort 01 — Inadequate back and armrest support during extended OPD waiting.",
        aspectRatio: "4/5",
        type: "perspective",
        span: "col-span-4"
      },
      {
        id: "img-01-08",
        url: "/Thesis/uc2.jpg",
        alt: "Observed patient posture strain on existing hospital waiting bench 02.",
        caption: "Observed Discomfort 02 — Awkward seating posture and lack of personal space definition.",
        aspectRatio: "4/5",
        type: "perspective",
        span: "col-span-4"
      },
      {
        id: "img-01-09",
        url: "/Thesis/uc3.jpg",
        alt: "Observed patient posture strain on existing hospital waiting bench 03.",
        caption: "Observed Discomfort 03 — Insufficient ergonomic support across diverse patient age groups.",
        aspectRatio: "4/5",
        type: "perspective",
        span: "col-span-4"
      }
    ],
    gallerySections: [
      {
        id: "sec-01-cover",
        number: "01",
        eyebrow: "COVER PAGE",
        title: "Modular OPD Seating Intervention",
        description: "Overview visualization of the proposed modular seating system designed for government hospital outpatient waiting areas.",
        images: [
          {
            id: "img-01-cover",
            url: "/Thesis/cover.png",
            alt: "Restructuring Waiting in Government OPDs Through a Seating System - Cover",
            caption: "Restructuring Waiting in Government OPDs Through a Seating System — modular seating intervention.",
            aspectRatio: "16/9",
            type: "hero",
            span: "col-span-12"
          }
        ]
      },
      {
        id: "sec-02-existing-benches",
        number: "02",
        eyebrow: "EXISTING BENCHES",
        title: "Existing OPD Waiting Benches",
        description: "On-site documentation of existing waiting room benches at SSG Hospital and GMERS Hospital in Vadodara, recording current seating geometry, material wear, and spatial arrangement.",
        images: [
          {
            id: "img-01-01",
            url: "/Thesis/bench1.jpg",
            alt: "Existing OPD Seating - Bench-1, SSG Hospital, (Sir SayajiRao General Hospital) Vadodara.",
            caption: "Existing OPD Seating - Bench-1, SSG Hospital, (Sir SayajiRao General Hospital) Vadodara.",
            aspectRatio: "3/2",
            type: "spatial-wide",
            span: "col-span-4"
          },
          {
            id: "img-01-02",
            url: "/Thesis/bench2.jpg",
            alt: "Existing OPD Seating - Bench-2, SSG Hospital, (Sir SayajiRao General Hospital) Vadodara.",
            caption: "Existing OPD Seating - Bench-2, SSG Hospital, (Sir SayajiRao General Hospital) Vadodara.",
            aspectRatio: "3/2",
            type: "spatial-wide",
            span: "col-span-4"
          },
          {
            id: "img-01-03",
            url: "/Thesis/bench3.jpg",
            alt: "Existing OPD Seating - Bench-3, SSG Hospital, (Sir SayajiRao General Hospital) Vadodara.",
            caption: "Existing OPD Seating - Bench-3, SSG Hospital, (Sir SayajiRao General Hospital) Vadodara.",
            aspectRatio: "3/2",
            type: "spatial-wide",
            span: "col-span-4"
          },
          {
            id: "img-01-04",
            url: "/Thesis/bench4.jpeg",
            alt: "Existing OPD Seating - Bench-1, GMERS Hospital (Gujarat Medical Education and Research Society) Vadodara.",
            caption: "Existing OPD Seating - Bench-1, GMERS Hospital (Gujarat Medical Education and Research Society) Vadodara.",
            aspectRatio: "4/5",
            type: "detail-material",
            span: "col-span-4"
          },
          {
            id: "img-01-05",
            url: "/Thesis/bench5.jpeg",
            alt: "Existing OPD Seating - Bench-2, GMERS Hospital (Gujarat Medical Education and Research Society) Vadodara.",
            caption: "Existing OPD Seating - Bench-2, GMERS Hospital (Gujarat Medical Education and Research Society) Vadodara.",
            aspectRatio: "4/5",
            type: "detail-material",
            span: "col-span-4"
          }
        ]
      },
      {
        id: "sec-03-uncomfortable-seating",
        number: "03",
        eyebrow: "OBSERVED DISCOMFORT",
        title: "Users Sitting Uncomfortably on Existing Benches",
        description: "Field observations illustrating posture strain, inadequate lumbar and armrest support, and lack of personal space definition experienced by patients and attendants during long waits.",
        images: [
          {
            id: "img-01-06",
            url: "/Thesis/Uncomfortable.jpeg",
            alt: "Patients experiencing discomfort and lack of ergonomic support on existing OPD benches.",
            caption: "Problem Identification — Patients experiencing discomfort and inadequate ergonomic support on existing OPD waiting benches.",
            aspectRatio: "3/2",
            type: "perspective",
            span: "col-span-12"
          },
          {
            id: "img-01-07",
            url: "/Thesis/uc1.jpg",
            alt: "Observed patient posture strain on existing hospital waiting bench 01.",
            caption: "Observed Discomfort 01 — Inadequate back and armrest support during extended OPD waiting.",
            aspectRatio: "4/5",
            type: "perspective",
            span: "col-span-4"
          },
          {
            id: "img-01-08",
            url: "/Thesis/uc2.jpg",
            alt: "Observed patient posture strain on existing hospital waiting bench 02.",
            caption: "Observed Discomfort 02 — Awkward seating posture and lack of personal space definition.",
            aspectRatio: "4/5",
            type: "perspective",
            span: "col-span-4"
          },
          {
            id: "img-01-09",
            url: "/Thesis/uc3.jpg",
            alt: "Observed patient posture strain on existing hospital waiting bench 03.",
            caption: "Observed Discomfort 03 — Insufficient ergonomic support across diverse patient age groups.",
            aspectRatio: "4/5",
            type: "perspective",
            span: "col-span-4"
          }
        ]
      },
      {
        id: "sec-04-seating-failures",
        number: "04",
        eyebrow: "SEATING FAILURES",
        title: "Standardised Seating Failure and Understanding the Misfit",
        description: "Diagnostic breakdown of ergonomic, structural, hygiene, and circulation failures identified in existing government hospital OPD waiting benches.",
        images: [
          {
            id: "img-01-10",
            url: "/Thesis/seatingfailures.png",
            alt: "Analysis of seating failures in existing government OPD benches 01",
            caption: "Seating Failures Analysis 01 — Ergonomic, structural, and spatial shortcomings of existing OPD benches.",
            aspectRatio: "16/9",
            type: "axonometric-plan",
            span: "col-span-6"
          },
          {
            id: "img-01-11",
            url: "/Thesis/seatingfailuress.png",
            alt: "Analysis of seating failures in existing government OPD benches 02",
            caption: "Seating Failures Analysis 02 — Maintenance, hygiene, and accessibility gaps in existing waiting areas.",
            aspectRatio: "16/9",
            type: "axonometric-plan",
            span: "col-span-6"
          }
        ]
      },
      {
        id: "sec-05-ideal-seating",
        number: "05",
        eyebrow: "IDEAL SEATING • DESIGN SYNTHESIS",
        title: "Ideal Seating (Design Synthesis)",
        description: "Ergonomic and anthropometric benchmarks derived from user behaviour and comparative furniture research—defining seat height, depth, backrest contour, spacing, and accessibility.",
        images: [
          {
            id: "img-01-12",
            url: "/Thesis/Screenshot 2026-12-15 132611.png",
            alt: "Ideal seating design synthesis diagram 01",
            caption: "Design Synthesis 01 — Ergonomic posture and anthropometric seating parameters.",
            aspectRatio: "1/1",
            type: "axonometric-plan",
            span: "col-span-4"
          },
          {
            id: "img-01-13",
            url: "/Thesis/Screenshot 2026-12-15 133613.png",
            alt: "Ideal seating design synthesis diagram 02",
            caption: "Design Synthesis 02 — Ideal seating proportions, spacing, and accessibility criteria.",
            aspectRatio: "16/9",
            type: "axonometric-plan",
            span: "col-span-8"
          }
        ]
      },
      {
        id: "sec-06-technical-drawings",
        number: "06",
        eyebrow: "TECHNICAL DRAWINGS",
        title: "Technical Drawings",
        description: "Dimensioned plans, elevations, sections, and assembly details specifying the powder-coated mild steel beam frame, contoured polypropylene shells, fold-up armrests, and replaceable parts.",
        images: [
          {
            id: "img-01-14",
            url: "/Thesis/19.png",
            alt: "Technical drawing sheet 01 — Modular OPD seating dimensions and orthographic views",
            caption: "Technical Drawing Sheet 01 — Orthographic plans, elevations, and primary dimensions.",
            aspectRatio: "3/2",
            type: "axonometric-plan",
            span: "col-span-12"
          },
          {
            id: "img-01-15",
            url: "/Thesis/20.png",
            alt: "Technical drawing sheet 02 — Modular beam and seating assembly details",
            caption: "Technical Drawing Sheet 02 — Structural beam mounting, frame detailing, and section views.",
            aspectRatio: "3/2",
            type: "axonometric-plan",
            span: "col-span-12"
          },
          {
            id: "img-01-16",
            url: "/Thesis/21.png",
            alt: "Technical drawing sheet 03 — Component specifications and modular configurations",
            caption: "Technical Drawing Sheet 03 — Component joinery, armrest mechanism, and modular layout specifications.",
            aspectRatio: "3/2",
            type: "axonometric-plan",
            span: "col-span-12"
          }
        ]
      },
      {
        id: "sec-07-design-features",
        number: "07",
        eyebrow: "DESIGN FEATURES",
        title: "Key Features of the Proposed Seating System",
        description: "Functional and ergonomic details integrated into the modular seating unit—contoured shells, fold-up intermediate armrests, personal-belonging storage hooks, and an optional elevated child seat with footrest.",
        images: [
          {
            id: "img-01-17",
            url: "/Thesis/image.png",
            alt: "Contoured seat and backrest ergonomic detail",
            caption: "Contoured Seat & Backrest — Ergonomically profiled individual shells supporting healthy posture during extended waits.",
            aspectRatio: "3/2",
            type: "millwork-joinery",
            span: "col-span-8"
          },
          {
            id: "img-01-18",
            url: "/Thesis/foldup.png",
            alt: "Fold-up intermediate armrest detail",
            caption: "Fold-Up Armrest — Pivoting intermediate armrest allowing flexible seating support and easier lateral access.",
            aspectRatio: "1/1",
            type: "millwork-joinery",
            span: "col-span-4"
          },
          {
            id: "img-01-19",
            url: "/Thesis/storage.png",
            alt: "Integrated storage hook detail for personal belongings",
            caption: "Storage Integration — Integrated hooks keeping bags and personal belongings off the hospital floor.",
            aspectRatio: "3/2",
            type: "detail-material",
            span: "col-span-6"
          },
          {
            id: "img-01-20",
            url: "/Thesis/child seat.png",
            alt: "Elevated child seat with attached footrest",
            caption: "Child Seat with Footrest — Optional high-level child seating with an attached footrest for safer, comfortable family waiting.",
            aspectRatio: "3/2",
            type: "detail-material",
            span: "col-span-6"
          }
        ]
      },
      {
        id: "sec-08-manufacturing-process",
        number: "08",
        eyebrow: "MANUFACTURING & MODEL MAKING",
        title: "Manufacturing Process",
        description: "Production workflow spanning steel frame fabrication, polypropylene seat moulding, and modular assembly, alongside physical model making.",
        processStages: [
          {
            title: "Frame Fabrication",
            items: [
              "Mild steel cutting",
              "Welding",
              "Surface finishing",
              "Powder coating"
            ]
          },
          {
            title: "Seat Production",
            items: [
              "Polypropylene injection moulding",
              "Trimming",
              "Quality inspection"
            ]
          },
          {
            title: "Assembly",
            items: [
              "Seat installation",
              "Armrest fixing",
              "Final inspection"
            ]
          }
        ],
        note: "The manufacturing process can be scaled up for mass production and government procurement.",
        images: [
          {
            id: "img-01-21",
            url: "/Thesis/seatproduction.png",
            alt: "Seat production and manufacturing process stages",
            caption: "Manufacturing Process — Frame fabrication, polypropylene injection moulding, and modular assembly.",
            aspectRatio: "21/9",
            type: "detail-material",
            span: "col-span-8"
          },
          {
            id: "img-01-22",
            url: "/Thesis/modelmaking.png",
            alt: "Physical model making process",
            caption: "Model Making Process — Fabricating and assembling the scaled physical study model.",
            aspectRatio: "4/3",
            type: "millwork-joinery",
            span: "col-span-4"
          }
        ]
      },
      {
        id: "sec-09-model-prototype",
        number: "09",
        eyebrow: "PROTOTYPE",
        title: "Model Prototype in 1:5 Scale",
        description: "Physical 1:5 scale prototype demonstrating the beam-mounted modular geometry, contoured seat shells, fold-up armrests, and overall structural proportions.",
        images: [
          {
            id: "img-01-23",
            url: "/Thesis/ModelPrototype.png",
            alt: "Model prototype of the modular OPD seating system in 1:5 scale",
            caption: "Model Prototype in 1:5 Scale — Physical scaled model of the modular OPD seating intervention.",
            aspectRatio: "3/2",
            type: "perspective",
            span: "col-span-12"
          }
        ]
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
      url: "/kitchen/kitchen_cover.png",
      alt: "Residential Kitchen - Cover visualization",
      caption: "Residential Kitchen — Proposed culinary space and millwork visualization.",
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
    ],
    gallerySections: [
      {
        id: "sec-01-existing-kitchen",
        number: "01",
        eyebrow: "EXISTING CONDITION",
        title: "Existing Residential Kitchen",
        description: "On-site photographic documentation of the existing residential kitchen layout, cabinetry, appliance placement, entrance corridor, and adjacent utility area.",
        images: [
          {
            id: "img-02-ex-01",
            url: "/projects/residential-kitchen/existing-01.png",
            alt: "Existing residential kitchen sink counter and L-shaped cabinetry",
            caption: "Existing Kitchen — Sink counter, water purifier wall, and tall storage unit.",
            aspectRatio: "4/5",
            type: "spatial-wide",
            span: "col-span-4"
          },
          {
            id: "img-02-ex-02",
            url: "/projects/residential-kitchen/existing-02.png",
            alt: "Existing residential kitchen cooktop counter and upper cabinets",
            caption: "Existing Kitchen — Cooktop elevation, chimney, and overhead storage.",
            aspectRatio: "4/5",
            type: "spatial-wide",
            span: "col-span-4"
          },
          {
            id: "img-02-ex-04",
            url: "/projects/residential-kitchen/existing-04.png",
            alt: "Existing residential kitchen corridor looking toward dining and living zone",
            caption: "Existing Kitchen — Circulation corridor and entry opening.",
            aspectRatio: "4/5",
            type: "perspective",
            span: "col-span-4"
          },
          {
            id: "img-02-ex-03",
            url: "/projects/residential-kitchen/existing-03.jpg",
            alt: "Existing residential kitchen refrigerator, microwave counter, and utility door",
            caption: "Existing Kitchen — Refrigerator niche, microwave counter, and utility door.",
            aspectRatio: "16/9",
            type: "spatial-wide",
            span: "col-span-8"
          },
          {
            id: "img-02-ex-05",
            url: "/projects/residential-kitchen/existing-05.png",
            alt: "Existing adjacent utility and washing machine area",
            caption: "Existing Utility — Adjacent washing area and window ventilation.",
            aspectRatio: "4/5",
            type: "detail-material",
            span: "col-span-4"
          }
        ]
      },
      {
        id: "sec-02-working-drawings",
        number: "02",
        eyebrow: "WORKING DRAWINGS",
        title: "Working Drawings",
        description: "Dimensioned floor plans and detailed joinery drawings for the residential kitchen layout, cabinetry elevations, and millwork execution.",
        images: [
          {
            id: "img-02-wd-01",
            url: "/kitchen/Drawings/Plan_1.jpg",
            alt: "Residential kitchen working drawing Plan 1",
            caption: "Working Drawing — Plan 01.",
            aspectRatio: "3/2",
            type: "axonometric-plan",
            span: "col-span-4"
          },
          {
            id: "img-02-wd-02",
            url: "/kitchen/Drawings/Plan_2.jpg",
            alt: "Residential kitchen working drawing Plan 2",
            caption: "Working Drawing — Plan 02.",
            aspectRatio: "3/2",
            type: "axonometric-plan",
            span: "col-span-4"
          },
          {
            id: "img-02-wd-03",
            url: "/kitchen/Drawings/Plan_3.jpg",
            alt: "Residential kitchen working drawing Plan 3",
            caption: "Working Drawing — Plan 03.",
            aspectRatio: "3/2",
            type: "axonometric-plan",
            span: "col-span-4"
          },
          {
            id: "img-02-wd-04",
            url: "/kitchen/Drawings/Detail_1.jpg",
            alt: "Residential kitchen working drawing Detail 1",
            caption: "Millwork Detail — Sheet 01.",
            aspectRatio: "3/2",
            type: "millwork-joinery",
            span: "col-span-4"
          },
          {
            id: "img-02-wd-05",
            url: "/kitchen/Drawings/Detail_2.jpg",
            alt: "Residential kitchen working drawing Detail 2",
            caption: "Millwork Detail — Sheet 02.",
            aspectRatio: "3/2",
            type: "millwork-joinery",
            span: "col-span-4"
          },
          {
            id: "img-02-wd-06",
            url: "/kitchen/Drawings/Detail_3.jpg",
            alt: "Residential kitchen working drawing Detail 3",
            caption: "Millwork Detail — Sheet 03.",
            aspectRatio: "3/2",
            type: "millwork-joinery",
            span: "col-span-4"
          },
          {
            id: "img-02-wd-07",
            url: "/kitchen/Drawings/Final_detail.jpg",
            alt: "Residential kitchen working drawing Final Detail",
            caption: "Final Detail Sheet.",
            aspectRatio: "3/2",
            type: "millwork-joinery",
            span: "col-span-4"
          }
        ]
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
      url: "/florelia/florelia_cover.jpg",
      alt: "Florelia — The Art of Sitting Beautifully Cover",
      caption: "Florelia — The Art of Sitting Beautifully.",
      aspectRatio: "4/5",
      type: "hero"
    },
    images: [
      {
        id: "img-03-01",
        url: "/florelia/-1.jpeg",
        alt: "Florelia seating exploration — Plate 01",
        caption: "Florelia — Plate 01.",
        aspectRatio: "4/5",
        type: "perspective",
        span: "col-span-4"
      },
      {
        id: "img-03-02",
        url: "/florelia/0.jpeg",
        alt: "Florelia seating exploration — Plate 02",
        caption: "Florelia — Plate 02.",
        aspectRatio: "4/5",
        type: "perspective",
        span: "col-span-4"
      },
      {
        id: "img-03-03",
        url: "/florelia/1.jpeg",
        alt: "Florelia seating exploration — Plate 03",
        caption: "Florelia — Plate 03.",
        aspectRatio: "4/5",
        type: "perspective",
        span: "col-span-4"
      },
      {
        id: "img-03-04",
        url: "/florelia/2.jpeg",
        alt: "Florelia seating exploration — Plate 04",
        caption: "Florelia — Plate 04.",
        aspectRatio: "4/5",
        type: "perspective",
        span: "col-span-4"
      },
      {
        id: "img-03-05",
        url: "/florelia/3.jpeg",
        alt: "Florelia seating exploration — Plate 05",
        caption: "Florelia — Plate 05.",
        aspectRatio: "4/5",
        type: "perspective",
        span: "col-span-4"
      },
      {
        id: "img-03-06",
        url: "/florelia/4.jpeg",
        alt: "Florelia seating exploration — Plate 06",
        caption: "Florelia — Plate 06.",
        aspectRatio: "4/5",
        type: "perspective",
        span: "col-span-4"
      },
      {
        id: "img-03-07",
        url: "/florelia/5.jpeg",
        alt: "Florelia seating exploration — Plate 07",
        caption: "Florelia — Plate 07.",
        aspectRatio: "4/5",
        type: "perspective",
        span: "col-span-4"
      },
      {
        id: "img-03-08",
        url: "/florelia/6.jpeg",
        alt: "Florelia seating exploration — Plate 08",
        caption: "Florelia — Plate 08.",
        aspectRatio: "4/5",
        type: "perspective",
        span: "col-span-4"
      },
      {
        id: "img-03-09",
        url: "/florelia/7.jpeg",
        alt: "Florelia seating exploration — Plate 09",
        caption: "Florelia — Plate 09.",
        aspectRatio: "4/5",
        type: "perspective",
        span: "col-span-4"
      },
      {
        id: "img-03-10",
        url: "/florelia/8.jpeg",
        alt: "Florelia seating exploration — Plate 10",
        caption: "Florelia — Plate 10.",
        aspectRatio: "16/9",
        type: "spatial-wide",
        span: "col-span-12"
      },
      {
        id: "img-03-11",
        url: "/florelia/9.jpeg",
        alt: "Florelia seating exploration — Plate 11",
        caption: "Florelia — Plate 11.",
        aspectRatio: "4/5",
        type: "perspective",
        span: "col-span-4"
      },
      {
        id: "img-03-12",
        url: "/florelia/10.jpeg",
        alt: "Florelia seating exploration — Plate 12",
        caption: "Florelia — Plate 12.",
        aspectRatio: "4/5",
        type: "perspective",
        span: "col-span-4"
      },
      {
        id: "img-03-13",
        url: "/florelia/11.jpeg",
        alt: "Florelia seating exploration — Plate 13",
        caption: "Florelia — Plate 13.",
        aspectRatio: "4/5",
        type: "perspective",
        span: "col-span-4"
      },
      {
        id: "img-03-14",
        url: "/florelia/12.jpeg",
        alt: "Florelia seating exploration — Plate 14",
        caption: "Florelia — Plate 14.",
        aspectRatio: "4/5",
        type: "perspective",
        span: "col-span-4"
      },
      {
        id: "img-03-15",
        url: "/florelia/13.jpeg",
        alt: "Florelia seating exploration — Plate 15",
        caption: "Florelia — Plate 15.",
        aspectRatio: "4/5",
        type: "perspective",
        span: "col-span-4"
      },
      {
        id: "img-03-16",
        url: "/florelia/14.jpeg",
        alt: "Florelia seating exploration — Plate 16",
        caption: "Florelia — Plate 16.",
        aspectRatio: "4/5",
        type: "perspective",
        span: "col-span-4"
      },
      {
        id: "img-03-17",
        url: "/florelia/15.jpeg",
        alt: "Florelia seating exploration — Plate 17",
        caption: "Florelia — Plate 17.",
        aspectRatio: "4/5",
        type: "perspective",
        span: "col-span-4"
      },
      {
        id: "img-03-18",
        url: "/florelia/16.jpeg",
        alt: "Florelia seating exploration — Plate 18",
        caption: "Florelia — Plate 18.",
        aspectRatio: "4/5",
        type: "perspective",
        span: "col-span-4"
      },
      {
        id: "img-03-19",
        url: "/florelia/17.jpeg",
        alt: "Florelia seating exploration — Plate 19",
        caption: "Florelia — Plate 19.",
        aspectRatio: "4/5",
        type: "perspective",
        span: "col-span-4"
      },
      {
        id: "img-03-20",
        url: "/florelia/18.jpeg",
        alt: "Florelia seating exploration — Plate 20",
        caption: "Florelia — Plate 20.",
        aspectRatio: "4/5",
        type: "perspective",
        span: "col-span-4"
      },
      {
        id: "img-03-21",
        url: "/florelia/19.jpeg",
        alt: "Florelia seating exploration — Plate 21",
        caption: "Florelia — Plate 21.",
        aspectRatio: "4/5",
        type: "perspective",
        span: "col-span-4"
      }
    ],
    gallerySections: [
      {
        id: "sec-03-01-process",
        number: "01",
        eyebrow: "EXPLORATION & PROTOTYPING",
        title: "Design Process & Exploration",
        description: "Sequential visual documentation of form development, ergonomic sculpting, material testing, and workshop prototyping.",
        images: [
          {
            id: "img-03-01",
            url: "/florelia/-1.jpeg",
            alt: "Florelia seating exploration — Plate 01",
            caption: "Florelia — Plate 01.",
            aspectRatio: "4/5",
            type: "perspective",
            span: "col-span-4"
          },
          {
            id: "img-03-02",
            url: "/florelia/0.jpeg",
            alt: "Florelia seating exploration — Plate 02",
            caption: "Florelia — Plate 02.",
            aspectRatio: "4/5",
            type: "perspective",
            span: "col-span-4"
          },
          {
            id: "img-03-03",
            url: "/florelia/1.jpeg",
            alt: "Florelia seating exploration — Plate 03",
            caption: "Florelia — Plate 03.",
            aspectRatio: "4/5",
            type: "perspective",
            span: "col-span-4"
          },
          {
            id: "img-03-04",
            url: "/florelia/2.jpeg",
            alt: "Florelia seating exploration — Plate 04",
            caption: "Florelia — Plate 04.",
            aspectRatio: "4/5",
            type: "perspective",
            span: "col-span-4"
          },
          {
            id: "img-03-05",
            url: "/florelia/3.jpeg",
            alt: "Florelia seating exploration — Plate 05",
            caption: "Florelia — Plate 05.",
            aspectRatio: "4/5",
            type: "perspective",
            span: "col-span-4"
          },
          {
            id: "img-03-06",
            url: "/florelia/4.jpeg",
            alt: "Florelia seating exploration — Plate 06",
            caption: "Florelia — Plate 06.",
            aspectRatio: "4/5",
            type: "perspective",
            span: "col-span-4"
          },
          {
            id: "img-03-07",
            url: "/florelia/5.jpeg",
            alt: "Florelia seating exploration — Plate 07",
            caption: "Florelia — Plate 07.",
            aspectRatio: "4/5",
            type: "perspective",
            span: "col-span-4"
          },
          {
            id: "img-03-08",
            url: "/florelia/6.jpeg",
            alt: "Florelia seating exploration — Plate 08",
            caption: "Florelia — Plate 08.",
            aspectRatio: "4/5",
            type: "perspective",
            span: "col-span-4"
          },
          {
            id: "img-03-09",
            url: "/florelia/7.jpeg",
            alt: "Florelia seating exploration — Plate 09",
            caption: "Florelia — Plate 09.",
            aspectRatio: "4/5",
            type: "perspective",
            span: "col-span-4"
          },
          {
            id: "img-03-10",
            url: "/florelia/8.jpeg",
            alt: "Florelia seating exploration — Plate 10",
            caption: "Florelia — Plate 10.",
            aspectRatio: "16/9",
            type: "spatial-wide",
            span: "col-span-12"
          },
          {
            id: "img-03-11",
            url: "/florelia/9.jpeg",
            alt: "Florelia seating exploration — Plate 11",
            caption: "Florelia — Plate 11.",
            aspectRatio: "4/5",
            type: "perspective",
            span: "col-span-4"
          },
          {
            id: "img-03-12",
            url: "/florelia/10.jpeg",
            alt: "Florelia seating exploration — Plate 12",
            caption: "Florelia — Plate 12.",
            aspectRatio: "4/5",
            type: "perspective",
            span: "col-span-4"
          },
          {
            id: "img-03-13",
            url: "/florelia/11.jpeg",
            alt: "Florelia seating exploration — Plate 13",
            caption: "Florelia — Plate 13.",
            aspectRatio: "4/5",
            type: "perspective",
            span: "col-span-4"
          },
          {
            id: "img-03-14",
            url: "/florelia/12.jpeg",
            alt: "Florelia seating exploration — Plate 14",
            caption: "Florelia — Plate 14.",
            aspectRatio: "4/5",
            type: "perspective",
            span: "col-span-4"
          },
          {
            id: "img-03-15",
            url: "/florelia/13.jpeg",
            alt: "Florelia seating exploration — Plate 15",
            caption: "Florelia — Plate 15.",
            aspectRatio: "4/5",
            type: "perspective",
            span: "col-span-4"
          },
          {
            id: "img-03-16",
            url: "/florelia/14.jpeg",
            alt: "Florelia seating exploration — Plate 16",
            caption: "Florelia — Plate 16.",
            aspectRatio: "4/5",
            type: "perspective",
            span: "col-span-4"
          },
          {
            id: "img-03-17",
            url: "/florelia/15.jpeg",
            alt: "Florelia seating exploration — Plate 17",
            caption: "Florelia — Plate 17.",
            aspectRatio: "4/5",
            type: "perspective",
            span: "col-span-4"
          },
          {
            id: "img-03-18",
            url: "/florelia/16.jpeg",
            alt: "Florelia seating exploration — Plate 18",
            caption: "Florelia — Plate 18.",
            aspectRatio: "4/5",
            type: "perspective",
            span: "col-span-4"
          },
          {
            id: "img-03-19",
            url: "/florelia/17.jpeg",
            alt: "Florelia seating exploration — Plate 19",
            caption: "Florelia — Plate 19.",
            aspectRatio: "4/5",
            type: "perspective",
            span: "col-span-4"
          },
          {
            id: "img-03-20",
            url: "/florelia/18.jpeg",
            alt: "Florelia seating exploration — Plate 20",
            caption: "Florelia — Plate 20.",
            aspectRatio: "4/5",
            type: "perspective",
            span: "col-span-4"
          },
          {
            id: "img-03-21",
            url: "/florelia/19.jpeg",
            alt: "Florelia seating exploration — Plate 21",
            caption: "Florelia — Plate 21.",
            aspectRatio: "4/5",
            type: "perspective",
            span: "col-span-4"
          }
        ]
      },
      {
        id: "sec-03-02-features",
        number: "02",
        eyebrow: "FEATURES",
        title: "Features",
        description: "Key structural, ergonomic, and tactile features defining the Florelia seating collection.",
        images: [
          {
            id: "img-03-feat-01",
            url: "/florelia/features.jpg",
            alt: "Florelia seating features overview",
            caption: "Features — Design highlights and ergonomic detailing.",
            aspectRatio: "3/2",
            type: "detail-material",
            span: "col-span-6"
          },
          {
            id: "img-03-feat-02",
            url: "/florelia/image.png",
            alt: "Florelia seating feature detail",
            caption: "Features — Material and structural integration.",
            aspectRatio: "3/2",
            type: "detail-material",
            span: "col-span-6"
          }
        ]
      },
      {
        id: "sec-03-03-technical-drawings",
        number: "03",
        eyebrow: "TECHNICAL DRAWINGS",
        title: "Technical Drawings",
        description: "Dimensioned orthographic views and construction drawings for the Florelia chair iterations.",
        images: [
          {
            id: "img-03-td-01",
            url: "/florelia/Chair 1_page-0001.jpg",
            alt: "Technical drawing for Florelia Chair 1",
            caption: "Technical Drawing — Chair 01.",
            aspectRatio: "3/2",
            type: "axonometric-plan",
            span: "col-span-6"
          },
          {
            id: "img-03-td-02",
            url: "/florelia/CHAIR2_page-0001.jpg",
            alt: "Technical drawing for Florelia Chair 2",
            caption: "Technical Drawing — Chair 02.",
            aspectRatio: "3/2",
            type: "axonometric-plan",
            span: "col-span-6"
          }
        ]
      },
      {
        id: "sec-03-04-final-products",
        number: "04",
        eyebrow: "FINAL PRODUCTS",
        title: "Final Products",
        description: "Finished physical prototypes of the Florelia seating pieces.",
        images: [
          {
            id: "img-03-fp-01",
            url: "/florelia/WhatsApp Image 2026-12-17 at 15.51.39 (5).jpeg",
            alt: "Florelia final product view 01",
            caption: "Final Product — Chair 01.",
            aspectRatio: "4/5",
            type: "perspective",
            span: "col-span-4"
          },
          {
            id: "img-03-fp-02",
            url: "/florelia/WhatsApp Image 2026-12-17 at 15.51.39 (12).jpeg",
            alt: "Florelia final product view 02",
            caption: "Final Product — Chair 02.",
            aspectRatio: "4/5",
            type: "perspective",
            span: "col-span-4"
          }
        ]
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
      url: "/pratap/0.jpg",
      alt: "Pratapnagar Railway Shed — Cover",
      caption: "Pratapnagar Railway Shed — Adaptive reuse and heritage documentation.",
      aspectRatio: "4/3",
      type: "hero"
    },
    images: [
      {
        id: "img-04-01",
        url: "/pratap/1.jpg",
        alt: "Pratapnagar Railway Shed — Plate 01",
        caption: "Pratapnagar Railway Shed — Plate 01.",
        aspectRatio: "4/3",
        type: "spatial-wide",
        span: "col-span-4"
      },
      {
        id: "img-04-02",
        url: "/pratap/2.jpg",
        alt: "Pratapnagar Railway Shed — Plate 02",
        caption: "Pratapnagar Railway Shed — Plate 02.",
        aspectRatio: "4/3",
        type: "perspective",
        span: "col-span-4"
      },
      {
        id: "img-04-03",
        url: "/pratap/3.jpg",
        alt: "Pratapnagar Railway Shed — Plate 03",
        caption: "Pratapnagar Railway Shed — Plate 03.",
        aspectRatio: "4/3",
        type: "detail-material",
        span: "col-span-4"
      },
      {
        id: "img-04-04",
        url: "/pratap/3.1.jpg",
        alt: "Pratapnagar Railway Shed — Plate 04",
        caption: "Pratapnagar Railway Shed — Plate 04.",
        aspectRatio: "4/5",
        type: "spatial-wide",
        span: "col-span-4"
      },
      {
        id: "img-04-05",
        url: "/pratap/4.jpg",
        alt: "Pratapnagar Railway Shed — Plate 05",
        caption: "Pratapnagar Railway Shed — Plate 05.",
        aspectRatio: "4/5",
        type: "perspective",
        span: "col-span-4"
      },
      {
        id: "img-04-06",
        url: "/pratap/5.jpg",
        alt: "Pratapnagar Railway Shed — Plate 06",
        caption: "Pratapnagar Railway Shed — Plate 06.",
        aspectRatio: "4/5",
        type: "detail-material",
        span: "col-span-4"
      }
    ],
    gallerySections: [
      {
        id: "sec-04-01-case-study",
        number: "01",
        eyebrow: "CASE STUDY",
        title: "Case Study",
        description: "Site documentation, measured drawings, and spatial activity analysis of the Pratapnagar Railway Shed.",
        images: [],
        subsections: [
          {
            id: "sub-04-01-documentation",
            number: "1.1",
            title: "Documentation",
            description: "Existing photographic documentation of the railway shed structure, masonry arches, and interior envelope.",
            images: [
              {
                id: "img-04-doc-01",
                url: "/pratap/1.jpg",
                alt: "Pratapnagar Railway Shed — Documentation 01",
                caption: "Documentation — Plate 01.",
                aspectRatio: "4/3",
                type: "spatial-wide",
                span: "col-span-4"
              },
              {
                id: "img-04-doc-02",
                url: "/pratap/2.jpg",
                alt: "Pratapnagar Railway Shed — Documentation 02",
                caption: "Documentation — Plate 02.",
                aspectRatio: "4/3",
                type: "perspective",
                span: "col-span-4"
              },
              {
                id: "img-04-doc-03",
                url: "/pratap/3.jpg",
                alt: "Pratapnagar Railway Shed — Documentation 03",
                caption: "Documentation — Plate 03.",
                aspectRatio: "4/3",
                type: "detail-material",
                span: "col-span-4"
              },
              {
                id: "img-04-doc-04",
                url: "/pratap/3.1.jpg",
                alt: "Pratapnagar Railway Shed — Documentation 04",
                caption: "Documentation — Plate 04.",
                aspectRatio: "4/5",
                type: "spatial-wide",
                span: "col-span-4"
              },
              {
                id: "img-04-doc-05",
                url: "/pratap/4.jpg",
                alt: "Pratapnagar Railway Shed — Documentation 05",
                caption: "Documentation — Plate 05.",
                aspectRatio: "4/5",
                type: "perspective",
                span: "col-span-4"
              },
              {
                id: "img-04-doc-06",
                url: "/pratap/5.jpg",
                alt: "Pratapnagar Railway Shed — Documentation 06",
                caption: "Documentation — Plate 06.",
                aspectRatio: "4/5",
                type: "detail-material",
                span: "col-span-4"
              }
            ]
          },
          {
            id: "sub-04-02-drawings",
            number: "1.2",
            title: "Drawings",
            description: "Measured architectural drawings and orthographic documentation of the existing shed.",
            images: [
              {
                id: "img-04-drw-01",
                url: "/pratap/drawing.png",
                alt: "Pratapnagar Railway Shed — Case Study Drawing 01",
                caption: "Measured Drawing — Sheet 01.",
                aspectRatio: "4/3",
                type: "axonometric-plan",
                span: "col-span-6"
              },
              {
                id: "img-04-drw-02",
                url: "/pratap/image.png",
                alt: "Pratapnagar Railway Shed — Case Study Drawing 02",
                caption: "Measured Drawing — Sheet 02.",
                aspectRatio: "4/5",
                type: "axonometric-plan",
                span: "col-span-4"
              },
              {
                id: "img-04-drw-03",
                url: "/pratap/drawing_1.png",
                alt: "Pratapnagar Railway Shed — Case Study Drawing 03",
                caption: "Measured Drawing — Sheet 03.",
                aspectRatio: "4/5",
                type: "axonometric-plan",
                span: "col-span-4"
              },
              {
                id: "img-04-drw-04",
                url: "/pratap/image copy.png",
                alt: "Pratapnagar Railway Shed — Case Study Drawing 04",
                caption: "Measured Drawing — Sheet 04.",
                aspectRatio: "4/5",
                type: "axonometric-plan",
                span: "col-span-4"
              }
            ]
          },
          {
            id: "sub-04-03-analysis",
            number: "1.3",
            title: "Analysis",
            description: "Activity mapping and spatial circulation analysis across the shed.",
            images: [
              {
                id: "img-04-ana-01",
                url: "/pratap/ACTIVITY MAPPING1.png",
                alt: "Pratapnagar Railway Shed — Activity Mapping Analysis",
                caption: "Activity Mapping — Spatial usage and circulation study.",
                aspectRatio: "4/5",
                type: "axonometric-plan",
                span: "col-span-12"
              }
            ]
          }
        ]
      },
      {
        id: "sec-04-02-reimagining",
        number: "02",
        eyebrow: "DESIGN INTERVENTION",
        title: "Reimagining Interiors of The Built Spaces",
        description: "Spatial design progression from early concept trials and physical models to technical drawings, abstract studies, and furniture prototyping.",
        images: [],
        subsections: [
          {
            id: "sub-04-04-concept-trials",
            number: "2.1",
            title: "Concept Trials",
            images: [
              {
                id: "img-04-ct-01",
                url: "/pratap/image copy 2.png",
                alt: "Concept Trial 01",
                caption: "Concept Trial — Iteration 01.",
                aspectRatio: "3/2",
                type: "perspective",
                span: "col-span-4"
              },
              {
                id: "img-04-ct-02",
                url: "/pratap/image copy 3.png",
                alt: "Concept Trial 02",
                caption: "Concept Trial — Iteration 02.",
                aspectRatio: "3/2",
                type: "perspective",
                span: "col-span-4"
              },
              {
                id: "img-04-ct-03",
                url: "/pratap/image copy 4.png",
                alt: "Concept Trial 03",
                caption: "Concept Trial — Iteration 03.",
                aspectRatio: "4/5",
                type: "perspective",
                span: "col-span-4"
              }
            ]
          },
          {
            id: "sub-04-05-final-model",
            number: "2.2",
            title: "Final Model",
            images: [
              {
                id: "img-04-fm-01",
                url: "/pratap/d1.png",
                alt: "Final Model — View 01",
                caption: "Final Model — View 01.",
                aspectRatio: "4/5",
                type: "perspective",
                span: "col-span-4"
              },
              {
                id: "img-04-fm-02",
                url: "/pratap/image copy 5.png",
                alt: "Final Model — View 02",
                caption: "Final Model — View 02.",
                aspectRatio: "4/5",
                type: "perspective",
                span: "col-span-4"
              }
            ]
          },
          {
            id: "sub-04-06-drawings",
            number: "2.3",
            title: "Drawings",
            images: [
              {
                id: "img-04-idrw-01",
                url: "/pratap/d2.png",
                alt: "Intervention Drawing 01",
                caption: "Intervention Drawing — Sheet 01.",
                aspectRatio: "3/2",
                type: "axonometric-plan",
                span: "col-span-6"
              },
              {
                id: "img-04-idrw-02",
                url: "/pratap/d3.png",
                alt: "Intervention Drawing 02",
                caption: "Intervention Drawing — Sheet 02.",
                aspectRatio: "3/2",
                type: "axonometric-plan",
                span: "col-span-6"
              }
            ]
          },
          {
            id: "sub-04-07-part-model",
            number: "2.4",
            title: "Part Model",
            images: [
              {
                id: "img-04-pm-01",
                url: "/florelia/11.jpeg",
                alt: "Part Model — View 01",
                caption: "Part Model — Study 01.",
                aspectRatio: "4/5",
                type: "detail-material",
                span: "col-span-4"
              },
              {
                id: "img-04-pm-02",
                url: "/pratap/f2.png",
                alt: "Part Model — View 02",
                caption: "Part Model — Study 02.",
                aspectRatio: "3/2",
                type: "detail-material",
                span: "col-span-4"
              },
              {
                id: "img-04-pm-03",
                url: "/pratap/f3.png",
                alt: "Part Model — View 03",
                caption: "Part Model — Study 03.",
                aspectRatio: "3/2",
                type: "detail-material",
                span: "col-span-4"
              },
              {
                id: "img-04-pm-04",
                url: "/pratap/f4.png",
                alt: "Part Model — View 04",
                caption: "Part Model — Study 04.",
                aspectRatio: "3/2",
                type: "detail-material",
                span: "col-span-6"
              },
              {
                id: "img-04-pm-05",
                url: "/pratap/f5.png",
                alt: "Part Model — View 05",
                caption: "Part Model — Study 05.",
                aspectRatio: "3/2",
                type: "detail-material",
                span: "col-span-6"
              }
            ]
          },
          {
            id: "sub-04-08-abstract",
            number: "2.5",
            title: "Abstract",
            images: [
              {
                id: "img-04-abs-01",
                url: "/pratap/dv.png",
                alt: "Abstract Design Study",
                caption: "Abstract — Spatial and visual composition.",
                aspectRatio: "4/3",
                type: "perspective",
                span: "col-span-12"
              }
            ]
          },
          {
            id: "sub-04-09-furniture-prototype",
            number: "2.6",
            title: "Furniture Prototype",
            images: [
              {
                id: "img-04-fp-01",
                url: "/pratap/L1.png",
                alt: "Furniture Prototype — View 01",
                caption: "Furniture Prototype — Study 01.",
                aspectRatio: "4/3",
                type: "millwork-joinery",
                span: "col-span-6"
              },
              {
                id: "img-04-fp-02",
                url: "/pratap/L2.png",
                alt: "Furniture Prototype — View 02",
                caption: "Furniture Prototype — Study 02.",
                aspectRatio: "4/3",
                type: "millwork-joinery",
                span: "col-span-6"
              }
            ]
          }
        ]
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
      url: "/copper/1.jpg",
      alt: "Copper Bell Art — Cover",
      caption: "Copper Bell Art — Handcrafted copper bell installation.",
      aspectRatio: "4/5",
      type: "hero"
    },
    images: [
      {
        id: "img-05-01",
        url: "/copper/2.jpg",
        alt: "Copper Bell Art — Plate 01",
        caption: "Copper Bell Art — Plate 01.",
        aspectRatio: "4/3",
        type: "spatial-wide",
        span: "col-span-4"
      },
      {
        id: "img-05-02",
        url: "/copper/3.jpg",
        alt: "Copper Bell Art — Plate 02",
        caption: "Copper Bell Art — Plate 02.",
        aspectRatio: "4/5",
        type: "detail-material",
        span: "col-span-4"
      },
      {
        id: "img-05-03",
        url: "/copper/4.jpg",
        alt: "Copper Bell Art — Plate 03",
        caption: "Copper Bell Art — Plate 03.",
        aspectRatio: "4/3",
        type: "perspective",
        span: "col-span-4"
      },
      {
        id: "img-05-04",
        url: "/copper/5.jpg",
        alt: "Copper Bell Art — Plate 04",
        caption: "Copper Bell Art — Plate 04.",
        aspectRatio: "4/5",
        type: "detail-material",
        span: "col-span-4"
      },
      {
        id: "img-05-05",
        url: "/copper/6.jpg",
        alt: "Copper Bell Art — Plate 05",
        caption: "Copper Bell Art — Plate 05.",
        aspectRatio: "4/3",
        type: "spatial-wide",
        span: "col-span-4"
      },
      {
        id: "img-05-06",
        url: "/copper/7.jpg",
        alt: "Copper Bell Art — Plate 06",
        caption: "Copper Bell Art — Plate 06.",
        aspectRatio: "4/5",
        type: "detail-material",
        span: "col-span-4"
      },
      {
        id: "img-05-07",
        url: "/copper/8.jpg",
        alt: "Copper Bell Art — Plate 07",
        caption: "Copper Bell Art — Plate 07.",
        aspectRatio: "4/5",
        type: "perspective",
        span: "col-span-4"
      },
      {
        id: "img-05-08",
        url: "/copper/9.jpg",
        alt: "Copper Bell Art — Plate 08",
        caption: "Copper Bell Art — Plate 08.",
        aspectRatio: "4/3",
        type: "spatial-wide",
        span: "col-span-4"
      },
      {
        id: "img-05-09",
        url: "/copper/10.jpg",
        alt: "Copper Bell Art — Plate 09",
        caption: "Copper Bell Art — Plate 09.",
        aspectRatio: "4/5",
        type: "detail-material",
        span: "col-span-4"
      },
      {
        id: "img-05-10",
        url: "/copper/11.jpg",
        alt: "Copper Bell Art — Plate 10",
        caption: "Copper Bell Art — Plate 10.",
        aspectRatio: "4/3",
        type: "spatial-wide",
        span: "col-span-6"
      },
      {
        id: "img-05-11",
        url: "/copper/IMG-20251111-WA0375.jpg",
        alt: "Copper Bell Art — Plate 11",
        caption: "Copper Bell Art — Plate 11.",
        aspectRatio: "4/3",
        type: "perspective",
        span: "col-span-6"
      }
    ],
    gallerySections: [
      {
        id: "sec-05-01-installation",
        number: "01",
        eyebrow: "INSTALLATION & CRAFT",
        title: "Copper Bell Installation",
        description: "Sequential visual documentation of the handcrafted copper bell installation, workshop craft, and spatial arrangement.",
        images: [
          {
            id: "img-05-01",
            url: "/copper/2.jpg",
            alt: "Copper Bell Art — Plate 01",
            caption: "Copper Bell Art — Plate 01.",
            aspectRatio: "4/3",
            type: "spatial-wide",
            span: "col-span-4"
          },
          {
            id: "img-05-02",
            url: "/copper/3.jpg",
            alt: "Copper Bell Art — Plate 02",
            caption: "Copper Bell Art — Plate 02.",
            aspectRatio: "4/5",
            type: "detail-material",
            span: "col-span-4"
          },
          {
            id: "img-05-03",
            url: "/copper/4.jpg",
            alt: "Copper Bell Art — Plate 03",
            caption: "Copper Bell Art — Plate 03.",
            aspectRatio: "4/3",
            type: "perspective",
            span: "col-span-4"
          },
          {
            id: "img-05-04",
            url: "/copper/5.jpg",
            alt: "Copper Bell Art — Plate 04",
            caption: "Copper Bell Art — Plate 04.",
            aspectRatio: "4/5",
            type: "detail-material",
            span: "col-span-4"
          },
          {
            id: "img-05-05",
            url: "/copper/6.jpg",
            alt: "Copper Bell Art — Plate 05",
            caption: "Copper Bell Art — Plate 05.",
            aspectRatio: "4/3",
            type: "spatial-wide",
            span: "col-span-4"
          },
          {
            id: "img-05-06",
            url: "/copper/7.jpg",
            alt: "Copper Bell Art — Plate 06",
            caption: "Copper Bell Art — Plate 06.",
            aspectRatio: "4/5",
            type: "detail-material",
            span: "col-span-4"
          },
          {
            id: "img-05-07",
            url: "/copper/8.jpg",
            alt: "Copper Bell Art — Plate 07",
            caption: "Copper Bell Art — Plate 07.",
            aspectRatio: "4/5",
            type: "perspective",
            span: "col-span-4"
          },
          {
            id: "img-05-08",
            url: "/copper/9.jpg",
            alt: "Copper Bell Art — Plate 08",
            caption: "Copper Bell Art — Plate 08.",
            aspectRatio: "4/3",
            type: "spatial-wide",
            span: "col-span-4"
          },
          {
            id: "img-05-09",
            url: "/copper/10.jpg",
            alt: "Copper Bell Art — Plate 09",
            caption: "Copper Bell Art — Plate 09.",
            aspectRatio: "4/5",
            type: "detail-material",
            span: "col-span-4"
          },
          {
            id: "img-05-10",
            url: "/copper/11.jpg",
            alt: "Copper Bell Art — Plate 10",
            caption: "Copper Bell Art — Plate 10.",
            aspectRatio: "4/3",
            type: "spatial-wide",
            span: "col-span-6"
          },
          {
            id: "img-05-11",
            url: "/copper/IMG-20251111-WA0375.jpg",
            alt: "Copper Bell Art — Plate 11",
            caption: "Copper Bell Art — Plate 11.",
            aspectRatio: "4/3",
            type: "perspective",
            span: "col-span-6"
          }
        ]
      },
      {
        id: "sec-05-02-miscellaneous",
        number: "02",
        eyebrow: "MISCELLANEOUS",
        title: "Miscellaneous",
        description: "Additional process snapshots, material studies, and site details from the Copper Bell Art exploration.",
        images: [
          {
            id: "img-05-misc-01",
            url: "/copper/WhatsApp Image 2026-12-18 at 16.25.20.jpeg",
            alt: "Copper Bell Art — Miscellaneous 01",
            caption: "Miscellaneous — Study 01.",
            aspectRatio: "4/5",
            type: "detail-material",
            span: "col-span-4"
          },
          {
            id: "img-05-misc-02",
            url: "/copper/WhatsApp Image 2026-12-18 at 16.25.20 (1).jpeg",
            alt: "Copper Bell Art — Miscellaneous 02",
            caption: "Miscellaneous — Study 02.",
            aspectRatio: "4/5",
            type: "detail-material",
            span: "col-span-4"
          },
          {
            id: "img-05-misc-03",
            url: "/copper/WhatsApp Image 2026-12-18 at 16.25.21.jpeg",
            alt: "Copper Bell Art — Miscellaneous 03",
            caption: "Miscellaneous — Study 03.",
            aspectRatio: "4/5",
            type: "detail-material",
            span: "col-span-4"
          },
          {
            id: "img-05-misc-04",
            url: "/copper/WhatsApp Image 2026-12-18 at 16.25.21 (1).jpeg",
            alt: "Copper Bell Art — Miscellaneous 04",
            caption: "Miscellaneous — Study 04.",
            aspectRatio: "4/5",
            type: "detail-material",
            span: "col-span-4"
          },
          {
            id: "img-05-misc-05",
            url: "/copper/WhatsApp Image 2026-12-18 at 16.25.22.jpeg",
            alt: "Copper Bell Art — Miscellaneous 05",
            caption: "Miscellaneous — Study 05.",
            aspectRatio: "4/5",
            type: "detail-material",
            span: "col-span-4"
          },
          {
            id: "img-05-misc-06",
            url: "/copper/WhatsApp Image 2026-12-18 at 16.25.22 (1).jpeg",
            alt: "Copper Bell Art — Miscellaneous 06",
            caption: "Miscellaneous — Study 06.",
            aspectRatio: "4/5",
            type: "detail-material",
            span: "col-span-4"
          }
        ]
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
