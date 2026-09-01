export interface SkillCategory {
  title: string;
  subtitle: string;
  description: string;
  items: {
    name: string;
    focus: string;
    description: string;
  }[];
}

export const coreSkillsList: string[] = [
  "Interior Design",
  "Space Planning",
  "Concept Development",
  "Material Selection",
  "Furniture & Spatial Planning",
  "3D Visualization",
  "Presentation & Documentation"
];

export const skillCategories: SkillCategory[] = [
  {
    title: "Spatial & Conceptual Architecture",
    subtitle: "Macro to Micro Layouts",
    description: "Translating programmatic requirements into poetic spatial sequences, optimal circulation paths, and ergonomic balance.",
    items: [
      {
        name: "Space Planning & Zoning",
        focus: "Circulation & Anthropometrics",
        description: "Devising intuitive flow between private and communal zones, optimizing daylight intake, and creating deliberate sightlines."
      },
      {
        name: "Concept & Narrative Development",
        focus: "Atmospheric Identity",
        description: "Formulating moodboards, spatial metaphors, and contextual themes tailored to the client's rituals and lifestyle."
      },
      {
        name: "Furniture & Spatial Choreography",
        focus: "Scale & Proportions",
        description: "Specifying and designing custom furniture layouts that ground living spaces without creating physical or visual clutter."
      }
    ]
  },
  {
    title: "Materiality, Textures & Lighting",
    subtitle: "Tactile Sensations",
    description: "Curating harmonious palettes of honest materials, natural stones, bespoke timbers, and layered lighting schemes.",
    items: [
      {
        name: "Material Selection & Curation",
        focus: "Tactile Authenticity",
        description: "Pairing natural travertine, fluted timber, lime wash, linen, and brushed metals for enduring elegance and warmth."
      },
      {
        name: "Architectural Lighting Design",
        focus: "Mood & Shadow",
        description: "Layering ambient, accent, and task illumination to highlight architectural planes and create warm evening atmospheres."
      },
      {
        name: "Color Psychology & Finishes",
        focus: "Calm Tonal Harmony",
        description: "Utilizing warm mineral palettes, muted earth tones, and low-contrast palettes that evoke tranquility."
      }
    ]
  },
  {
    title: "Technical Drafting & Realization",
    subtitle: "Precision Engineering",
    description: "Bridging the gap between conceptual vision and site execution with exhaustive construction documentation.",
    items: [
      {
        name: "Architectural Working Drawings",
        focus: "AutoCAD Drafting",
        description: "Generating comprehensive dimensioned plans, wall elevations, ceiling layouts, and plumbing/electrical coordination drawings."
      },
      {
        name: "Bespoke Millwork & Joinery Detailing",
        focus: "1:10 & 1:5 Details",
        description: "Crafting technical specifications for concealed handles, recessed baseboards, seamless wardrobe systems, and custom vanities."
      },
      {
        name: "Photorealistic 3D Visualization",
        focus: "Enscape & SketchUp",
        description: "Building accurate spatial models with real-world material properties, natural sun path simulations, and interior rendering."
      },
      {
        name: "Documentation & Specification Schedules",
        focus: "BOQ & Client Packs",
        description: "Compiling material schedules, hardware indices, finish codes, and presentation dossiers for builders and clients."
      }
    ]
  }
];

export const designMethodology = [
  {
    step: "01",
    title: "Dialogue & Discovery",
    description: "Uncovering spatial desires, functional needs, daily rituals, and environmental context before drafting the first line."
  },
  {
    step: "02",
    title: "Spatial Zoning & Concept",
    description: "Establishing massing studies, volumetric circulation, and material palettes through sketches and mood boards."
  },
  {
    step: "03",
    title: "3D Visualization & Iteration",
    description: "Simulating light, textures, and custom joinery in realistic 3D environments to fine-tune scales and finishes."
  },
  {
    step: "04",
    title: "Technical Documentation",
    description: "Formulating complete AutoCAD construction packages, joinery schedules, and electrical diagrams for seamless execution."
  }
];
