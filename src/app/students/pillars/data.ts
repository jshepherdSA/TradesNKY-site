import {
  Factory,
  Hammer,
  Shield,
  Truck,
  Zap,
  type LucideIcon,
} from "lucide-react";

export type CareerCard = {
  title: string;
  /** Mean annual wage — Lightcast Avg. Annual Earnings (TradesNKY
   *  Occupational Data sheet, col F). Wind Turbine / Substation / Relay keep
   *  the earlier KYSTATS figure because Lightcast suppresses those SOCs. */
  wage: string;
  /** Starting (10th percentile, col I) to experienced (90th percentile,
   *  col L) annual earnings, from the same sheet. Omitted where suppressed. */
  wageRange?: { start: string; experienced: string };
  description: string;
};

/** Open-role counts by geography, client-provided (Pillars + Data). */
export type OpenRoles = {
  nky: string;
  ky: string;
};

export type PathData = {
  slug: string;
  name: string;
  blurb: string;
  bgClass: string;
  textClass: string;
  icon: LucideIcon;
  occupations: string[];
  /** Shown after the path name in the hero — cycles in the rotating-word slot. */
  rotatingWords: string[];
  careers: CareerCard[];
  openRoles: OpenRoles;
  /** Named NKY employers in this industry. Client-provided names only; empty
   *  arrays render a "coming soon" placeholder. */
  companies: string[];
};

export const PATHS: Record<string, PathData> = {
  build: {
    slug: "build",
    name: "Build",
    blurb:
      "Build the spaces where we live, work, learn, and play. From homes and schools to hospitals and skyscrapers, BUILD careers shape the communities around us.",
    bgClass: "bg-pillar-build",
    textClass: "text-pillar-build",
    icon: Hammer,
    rotatingWords: [
      "homes",
      "systems",
      "infrastructure",
      "paths",
      "up your community",
    ],
    occupations: [
      "Carpenter",
      "Electrician",
      "Plumber",
      "Ironworker",
      "Welder",
      "HVAC Technician",
      "Concrete Finisher",
      "Mason",
      "Estimator",
      "Project Manager",
      "Site Superintendent",
    ],
    careers: [
      {
        title: "Electrician",
        wage: "$67,644 / yr",
        wageRange: { start: "$38,349", experienced: "$98,513" },
        description:
          "Install and maintain the wiring, lighting, and power systems in homes, plants, and job sites.",
      },
      {
        title: "Carpenter",
        wage: "$64,042 / yr",
        wageRange: { start: "$33,555", experienced: "$88,738" },
        description:
          "Frame, finish, and build structures from blueprints — residential through commercial.",
      },
      {
        title: "Plumber",
        wage: "$76,916 / yr",
        wageRange: { start: "$49,691", experienced: "$111,867" },
        description:
          "Run and repair the water, gas, and drainage systems every building depends on.",
      },
      {
        title: "HVAC Technician",
        wage: "$57,846 / yr",
        wageRange: { start: "$35,158", experienced: "$82,897" },
        description:
          "Install and service the heating, cooling, and ventilation systems that run year-round.",
      },
      {
        title: "Construction Project Manager",
        wage: "$85,766 / yr",
        wageRange: { start: "$24,069", experienced: "$156,444" },
        description:
          "Plan, budget, and run job sites from groundbreaking through final handover.",
      },
      {
        title: "Ironworker",
        wage: "$64,245 / yr",
        wageRange: { start: "$43,659", experienced: "$86,726" },
        description:
          "Assemble the structural steel skeletons behind bridges, plants, and high-rises.",
      },
      {
        title: "Welder",
        wage: "$63,467 / yr",
        wageRange: { start: "$42,944", experienced: "$84,800" },
        description:
          "Join the steel and metal assemblies behind structures, bridges, and building systems.",
      },
    ],
    openRoles: { nky: "7,098", ky: "71,449" },
    companies: [],
  },

  make: {
    slug: "make",
    name: "Make",
    blurb:
      "Design, build, and manufacture the products the world depends on. MAKE careers combine technology, precision, and innovation to transform raw materials into everything from medical devices to aircraft components.",
    bgClass: "bg-pillar-make",
    textClass: "text-pillar-make",
    icon: Factory,
    rotatingWords: ["machines", "robots", "products", "cars", "components"],
    occupations: [
      "CNC Machinist",
      "Welder",
      "Robotics Technician",
      "Tool & Die Maker",
      "Quality Inspector",
      "Fabricator",
      "Industrial Maintenance Tech",
      "Machine Operator",
      "Millwright",
      "Production Supervisor",
    ],
    careers: [
      {
        title: "CNC Machinist",
        wage: "$65,367 / yr",
        wageRange: { start: "$43,650", experienced: "$87,180" },
        description:
          "Program and run the precision machines that cut metal parts to exact spec.",
      },
      {
        title: "Welder",
        wage: "$63,467 / yr",
        wageRange: { start: "$42,944", experienced: "$84,800" },
        description:
          "Join metal for everything from auto components to structural assemblies.",
      },
      {
        title: "Production Supervisor",
        wage: "$86,208 / yr",
        wageRange: { start: "$53,766", experienced: "$120,370" },
        description:
          "Lead the crews and processes that keep a production line running safely and on schedule.",
      },
      {
        title: "Industrial Maintenance Technician",
        wage: "$66,829 / yr",
        wageRange: { start: "$46,885", experienced: "$87,944" },
        description:
          "Keep plant equipment running — mechanical, electrical, and hydraulic systems.",
      },
      {
        title: "Tool & Die Maker",
        wage: "$75,407 / yr",
        wageRange: { start: "$50,593", experienced: "$104,381" },
        description:
          "Build and repair the molds, jigs, and dies that shape manufactured goods.",
      },
      {
        title: "Quality Inspector",
        wage: "$45,982 / yr",
        wageRange: { start: "$32,337", experienced: "$64,380" },
        description:
          "Measure, test, and certify that parts meet tolerance before they ship.",
      },
    ],
    openRoles: { nky: "22,463", ky: "213,525" },
    companies: [],
  },

  move: {
    slug: "move",
    name: "Move",
    blurb:
      "Keep people, products, and businesses moving. MOVE careers power transportation, logistics, aviation, and the supply chains that connect our world.",
    bgClass: "bg-pillar-move",
    textClass: "text-pillar-move",
    icon: Truck,
    rotatingWords: ["people", "products", "food", "packages", "freight"],
    occupations: [
      "CDL Driver",
      "Diesel Mechanic",
      "Logistics Coordinator",
      "Warehouse Supervisor",
      "Dispatcher",
      "Forklift Operator",
      "Supply Chain Analyst",
      "Fleet Manager",
      "Freight Broker",
      "Rail Conductor",
    ],
    careers: [
      {
        title: "CDL Truck Driver",
        wage: "$57,566 / yr",
        wageRange: { start: "$38,106", experienced: "$78,260" },
        description:
          "Haul freight across the region and the country on local and long-haul routes.",
      },
      {
        title: "Diesel Mechanic",
        wage: "$64,506 / yr",
        wageRange: { start: "$44,107", experienced: "$87,330" },
        description:
          "Diagnose and repair the engines and systems that keep fleets on the road.",
      },
      {
        title: "Logistics Coordinator",
        wage: "$78,774 / yr",
        wageRange: { start: "$48,020", experienced: "$114,182" },
        description:
          "Schedule shipments and route freight so it arrives on time and on budget.",
      },
      {
        title: "Warehouse Supervisor",
        wage: "$73,444 / yr",
        wageRange: { start: "$51,434", experienced: "$104,131" },
        description:
          "Lead the teams that receive, store, and ship goods through NKY's distribution centers.",
      },
      {
        title: "Air Traffic Controller",
        wage: "$126,481 / yr",
        wageRange: { start: "$53,237", experienced: "$179,709" },
        description:
          "Direct aircraft safely through the region's airspace and runways.",
      },
      {
        title: "Supply Chain Analyst",
        wage: "$78,774 / yr",
        wageRange: { start: "$48,020", experienced: "$114,182" },
        description:
          "Use data to cut cost and delay out of how goods move from origin to dock.",
      },
    ],
    openRoles: { nky: "57,475", ky: "319,279" },
    companies: ["CVG Airport"],
  },

  power: {
    slug: "power",
    name: "Power",
    blurb:
      "Generate, deliver, and maintain the energy that powers modern life. POWER careers keep our homes, businesses, and industries running safely and efficiently.",
    bgClass: "bg-pillar-power",
    textClass: "text-pillar-power",
    icon: Zap,
    rotatingWords: [
      "your city",
      "your community",
      "sustainably",
      "America",
      "local businesses",
    ],
    occupations: [
      "Lineworker",
      "Power Plant Operator",
      "Wind Turbine Technician",
      "Substation Technician",
      "Gas Utility Technician",
      "Relay Technician",
      "Solar Installer",
      "Meter Technician",
      "Grid Operator",
      "Environmental Systems Tech",
    ],
    careers: [
      {
        title: "Electrical Lineworker",
        wage: "$79,802 / yr",
        wageRange: { start: "$51,687", experienced: "$106,667" },
        description:
          "Build and repair the overhead and underground lines that carry power to the region.",
      },
      {
        title: "Power Plant Operator",
        wage: "$100,440 / yr",
        wageRange: { start: "$69,422", experienced: "$122,660" },
        description:
          "Control and monitor the equipment that generates electricity around the clock.",
      },
      {
        title: "Wind Turbine Technician",
        wage: "$65,280 / yr",
        description:
          "Climb, inspect, and maintain the turbines that add renewable capacity to the grid.",
      },
      {
        title: "Substation Technician",
        wage: "$52,096 / yr",
        description:
          "Test and maintain the switchgear and transformers that route power where it's needed.",
      },
      {
        title: "Gas Utility Technician",
        wage: "$66,102 / yr",
        wageRange: { start: "$45,559", experienced: "$98,132" },
        description:
          "Install, inspect, and service the natural-gas distribution network.",
      },
      {
        title: "Relay Technician",
        wage: "$52,096 / yr",
        description:
          "Calibrate the protective systems that keep the grid safe and stable.",
      },
    ],
    openRoles: { nky: "3,153", ky: "33,571" },
    companies: ["Duke Energy"],
  },

  protect: {
    slug: "protect",
    name: "Protect",
    blurb:
      "Serve and protect the people and communities that depend on you. PROTECT careers focus on public safety, emergency response, security, and keeping workplaces safe.",
    bgClass: "bg-pillar-protect",
    textClass: "text-pillar-protect",
    icon: Shield,
    rotatingWords: [
      "your community",
      "local businesses",
      "public health",
      "the workforce",
      "the environment",
    ],
    occupations: [
      "Facilities Technician",
      "Firefighter / EMT",
      "Cybersecurity Analyst",
      "Building Automation Tech",
      "Water Treatment Operator",
      "Public Safety Dispatcher",
      "Security Specialist",
      "Public Works Technician",
      "Safety Coordinator",
      "Emergency Manager",
    ],
    careers: [
      {
        title: "Facilities Maintenance Technician",
        wage: "$52,100 / yr",
        wageRange: { start: "$32,542", experienced: "$75,273" },
        description:
          "Keep buildings, systems, and grounds safe, clean, and running every day.",
      },
      {
        title: "Firefighter / EMT",
        wage: "$51,558 / yr",
        wageRange: { start: "$33,272", experienced: "$71,516" },
        description:
          "Respond to emergencies and protect Northern Kentucky communities.",
      },
      {
        title: "Cybersecurity Analyst",
        wage: "$117,840 / yr",
        wageRange: { start: "$70,497", experienced: "$170,977" },
        description:
          "Defend the networks and data that regional employers and agencies rely on.",
      },
      {
        title: "Water Treatment Operator",
        wage: "$69,419 / yr",
        wageRange: { start: "$48,514", experienced: "$90,739" },
        description:
          "Run and monitor the plants that keep public drinking water safe.",
      },
      {
        title: "Detectives and Criminal Investigators",
        wage: "$96,420 / yr",
        wageRange: { start: "$59,391", experienced: "$159,558" },
        description:
          "Investigate crimes and gather the evidence that keeps communities safe.",
      },
      {
        title: "Police Patrol Officer",
        wage: "$71,868 / yr",
        wageRange: { start: "$49,267", experienced: "$91,786" },
        description:
          "Protect and serve neighborhoods through everyday public-safety response.",
      },
    ],
    openRoles: { nky: "5,385", ky: "44,412" },
    companies: [],
  },
};

export const PATH_SLUGS = Object.keys(PATHS);

export const ROTATING_WORDS: Record<string, string[]> = {
  construction: ["homes", "systems", "infrastructure", "paths", "up your community"],
  "advanced-manufacturing": ["machines", "robots", "products", "cars", "components"],
  "electrical-energy": ["your city", "your community", "sustainably", "America", "local businesses"],
  "hvac-plumbing": ["your community", "local businesses", "public health", "the workforce", "the environment"],
  "transportation-logistics": ["people", "products", "food", "packages", "freight"],
};
