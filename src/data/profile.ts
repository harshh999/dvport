export interface EducationItem {
  level: string;
  degree?: string;
  institution: string;
  period?: string;
  details?: string;
}

export interface SoftwareSkill {
  name: string;
  level: "Primary" | "Working knowledge";
  category: string;
  proficiency: number; // 0 to 100
  description?: string;
}

export interface DesignerProfile {
  name: string;
  title: string;
  profession: string;
  birthYear: number;
  age: number;
  location: string;
  tagline: string;
  secondaryText: string;
  bio: {
    lead: string;
    paragraphs: string[];
    philosophy: string[];
  };
  education: EducationItem[];
  software: SoftwareSkill[];
  contact: {
    email: string;
    phone: string;
    formattedPhone: string;
    location: string;
    availability: string;
  };
  metrics: {
    label: string;
    value: string;
  }[];
}

export const profileData: DesignerProfile = {
  name: "Devashree Vaid",
  title: "Interior Designer & Spatial Strategist",
  profession: "Interior Designer",
  birthYear: 2003,
  age: 22,
  location: "Gujarat, India",
  tagline: "Creating thoughtful interiors through material, proportion, light and spatial experience.",
  secondaryText: "Bachelor of Design in Interior Design — Navrachna University",
  bio: {
    lead: "Devashree Vaid is an interior designer focused on crafting quiet, tactile, and spatially balanced environments that harmoniously balance human proportion and material authenticity.",
    paragraphs: [
      "With a formal foundation from Navrachna University's Bachelor of Design program, Devashree approaches interior architecture through the lenses of light, volumetric balance, and raw materiality.",
      "Her practice explores how spaces shape emotion and daily ritual—from minimal residential retreats to nuanced commercial and hospitality interiors. She believes that true luxury in design is found not in decorative excess, but in the restraint of forms, deliberate transitions, and honest textures.",
      "Devashree combines technical rigor in architectural drafting and documentation with experiential 3D visualization, translating conceptual narratives into functional, constructed realities."
    ],
    philosophy: [
      "Material Authenticity — Honoring the natural grain of timber, stone texture, and unadorned surfaces.",
      "Spatial Rhythm & Light — Choreographing natural daylight and artificial warmth to define architectural depth.",
      "Proportion & Restraint — Emphasizing negative space as an active design element rather than an empty void.",
      "Functional Poetics — Designing tailored millwork and spatial zoning that seamlessly adapt to human routines."
    ]
  },
  education: [
    {
      level: "Bachelor's Degree",
      degree: "Bachelor of Design in Interior Design (B.Des)",
      institution: "Navrachna University",
      period: "2021 — 2025",
      details: "Comprehensive training in interior architecture, spatial planning, anthropometrics, building services, furniture design, and computational visualization."
    },
    {
      level: "Higher Secondary Certificate (HSC)",
      institution: "M.V. Dhulesia",
      period: "Completed",
      details: "Foundational education in sciences and analytical reasoning prior to pursuing professional design studies."
    }
  ],
  software: [
    {
      name: "AutoCAD",
      level: "Primary",
      category: "2D Drafting & Documentation",
      proficiency: 95,
      description: "2D drafting, spatial layouts, detailed architectural joinery, electrical & plumbing schematics, and construction documentation."
    },
    {
      name: "SketchUp",
      level: "Primary",
      category: "3D Modelling",
      proficiency: 92,
      description: "Precision 3D spatial massing, custom millwork modeling, architectural detailing, and client presentations."
    },
    {
      name: "Enscape",
      level: "Primary",
      category: "Real-time Visualization",
      proficiency: 90,
      description: "Real-time photorealistic visualization, daylighting simulation, materiality testing, and immersive walkthroughs."
    },
    {
      name: "Adobe Photoshop",
      level: "Working knowledge",
      category: "Presentation & Post-production",
      proficiency: 80,
      description: "Post-rendering mood creation, conceptual moodboarding, texture mapping, and presentation boards."
    }
  ],
  contact: {
    email: "devashreevaid29@gmail.com",
    phone: "7984740157",
    formattedPhone: "+91 79847 40157",
    location: "Vadodara / Ahmedabad, Gujarat",
    availability: "Open for select residential, commercial & architectural collaborations"
  },
  metrics: [
    { label: "Design Typologies", value: "03" },
    { label: "Core Software Mastery", value: "05" },
    { label: "Curated Projects", value: "05" },
    { label: "Design Focus", value: "Minimal & Tactile" }
  ]
};
