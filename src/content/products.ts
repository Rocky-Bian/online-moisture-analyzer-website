import { productImages } from "@/lib/images";

export interface Product {
  model?: string;
  metricLabel?: string;
  slug: string;
  category: "online" | "laboratory";
  name: string;
  tagline: string;
  description: string;
  accuracy: string;
  method: string;
  applications: string[];
  features: string[];
  specifications: Record<string, string>;
  bestFor?: string[];
  benefits?: string[];
  integration?: string[];
  referenceIndustries?: string[];
  installationOverview?: string;
  limitations?: string[];
  selectionInputs?: string[];
  referenceGuidance?: string[];
  maintenance?: string[];
  applicationImage?: string;
  heroImage: string;
  image: string;
}

export const products: Product[] = [
  {
    slug: "online-nir-moisture-analyzer",
    category: "online",
    name: "Online NIR Moisture Analyzer",
    tagline: "Non-contact inline moisture control for dryers, conveyors, and powder process lines",
    description:
      "This online NIR moisture analyzer uses spectral absorption to convert moisture-related optical changes into stable electrical signals for continuous process control. It supports non-contact measurement through a sight glass, delivers up to 60 checks per second, and helps manufacturers replace manual sampling with faster, more consistent moisture management.",
    accuracy: "±0.1% moisture",
    method: "Near-Infrared (NIR) Spectroscopy",
    applications: [
      "Corn starch and modified starch drying",
      "Grain deep processing and noodle drying rooms",
      "Soda ash, baking soda, and calcium carbonate lines",
      "Ceramic powder spray drying",
      "PVC additives, rubber additives, and pigment intermediates",
      "Washed sand, sinter mix, wood fiber, and viscose staple fiber",
    ],
    features: [
      "Non-contact, non-destructive measurement through a viewing window",
      "Up to 60 measurements per second for real-time process feedback",
      "Repeatability up to ±0.02% depending on material model",
      "Automatic recognition of material and background changes",
      "Configurable response time from 1 to 80 seconds",
      "Configurable sample time from 1 to 99 seconds",
      "7-inch color touchscreen for local operation",
      "Designed for networking and remote data transmission",
      "Aluminum alloy housing for industrial installation",
    ],
    specifications: {
      "Measurement Range": "0% – 60% moisture without free water",
      "Measurement Accuracy": "±0.1% depending on material",
      "Repeatability": "±0.02% depending on material",
      "Working Distance": "250 mm ± 50 mm",
      "Response Time": "1 – 80 seconds, user configurable",
      "Sampling Time": "1 – 99 seconds, user configurable",
      "Built-In Temperature Accuracy": "±0.1°C",
      "Built-In Temperature Range": "-10°C to 70°C",
      "Ambient Operating Temperature": "-20°C to 50°C",
      "Display": "7-inch color LCD",
      "Outputs": "RS232 standard, 4-20mA optional, Ethernet optional, Wi-Fi custom",
      "Power Supply": "100-240VAC, 50/60Hz, 60W",
      "Housing Material": "Aluminum alloy",
    },
    bestFor: [
      "Drying sections where manual grab sampling is too slow",
      "Powder and granule lines that need continuous moisture trends",
      "Processes where over-drying increases energy cost or quality risk",
      "Plants that want to network moisture data back to PLC or MES systems",
    ],
    benefits: [
      "Replace manual sampling and subjective hand-feel checks with continuous online values",
      "Stabilize final product moisture and improve qualified product rate",
      "Reduce over-drying, energy consumption, and operator workload",
      "Support tighter process control in harsh, dusty, or high-throughput environments",
    ],
    integration: [
      "RS232 for basic digital communication",
      "4-20mA output for retrofit control loops",
      "Ethernet option for plant networking and data sharing",
      "Custom Wi-Fi output for wireless projects",
    ],
    referenceIndustries: [
      "Corn starch and dextrin",
      "Baking soda and soda ash",
      "Nano calcium carbonate",
      "Ceramic raw materials",
      "PVC additives and rubber additives",
      "Washed sand and sinter mix",
    ],
    limitations: [
      "NIR measures the presented surface, so representative and consistent material presentation is essential.",
      "Free water, a dirty sight glass, large height changes, and changing particle or color conditions can require installation changes or separate calibration models.",
      "Quoted accuracy and repeatability depend on the material model, reference method, sampling practice, and commissioning data.",
    ],
    selectionInputs: [
      "Material name, composition, color, and particle-size range",
      "Expected and target moisture range, including whether free water is present",
      "Measuring-point photos or video, material distance, layer thickness, and line speed",
      "Process temperature, dust, steam, sunlight, enclosure, and cleaning conditions",
      "Required PLC/SCADA output and the decision the moisture signal will control",
    ],
    referenceGuidance: [
      "Build the calibration with representative samples collected at the measuring point.",
      "Use one defined laboratory method consistently and align online readings with sample timing and process delay.",
      "Recheck the model after meaningful changes in raw material, formulation, particle size, presentation, or reference method.",
    ],
    heroImage: "nir-analyzer",
    image: productImages["online-nir-moisture-analyzer"],
  },
  {
    slug: "online-particle-size-analyzer",
    category: "online",
    name: "Online Particle Size Analyzer",
    tagline: "Track particle size distribution, D50 and D90 on conveyors, in chutes and in pumped streams",
    description: "As particles strike a probe or pipe wall, they generate vibrations. The analyzer uses these acoustic signatures to track changes in particle size distribution while material flows. Operators can spot a shift in the coarse fraction and check mill or classifier settings before the next laboratory result.",
    method: "Acoustic Particle Sizing",
    accuracy: "10 µm – 50 mm",
    applications: [
      "Quartz sand grading and sand washing",
      "Grinding and classification of minerals and building materials",
      "Crystallization of soda ash and sodium bicarbonate",
      "Powder monitoring after drying",
    ],
    features: [
      "Continuous monitoring without diverting a sample stream",
      "D50 tracks the median size while D90 helps flag changes in the coarse fraction",
      "Passive sensing uses vibrations generated by the moving material",
    ],
    specifications: {
      "Particle size range": "10 µm to 50 mm across applications. Confirm the working span for your material.",
      "Reported values": "Particle size distribution, D50, D90 and specific surface area, depending on calibration",
      "Mounting": "In-stream probe or external wall mounting, subject to site assessment",
      "Data outputs": "Analog or digital signals with IoT, web service and cloud integration options",
    },
    installationOverview: "Choose a point with steady particle impacts, such as the lower section of an inclined chute. For pumped material or crystallizers, assess whether an external sensor can pick up a consistent signal through the wall. Check air curtain protection in hot or dusty locations.",
    selectionInputs: ["Material and typical size distribution, including target D50 or D90", "A recent sieve or laboratory report and the required measurement tolerance", "A video of the proposed location, flow rate and mounting dimensions"],
    referenceGuidance: ["Compare the signal with time-matched laboratory results across the normal operating range."],
    limitations: ["Intermittent flow and machine vibration can affect the signal. Verify performance at the proposed mounting point."],
    applicationImage: "/images/site-real/particle-installation.jpg",
    heroImage: "particle-sizing",
    image: productImages["online-particle-size-analyzer"],
  },
  {
    slug: "gmlil-l3000-ultrasonic-interface-detector",
    model: "GMLIL-L3000",
    category: "online",
    name: "GMLIL-L3000 Ultrasonic Liquid Interface Detector",
    tagline: "Identify light, intermediate and heavy phases during reactor discharge",
    description: "The ALZRO GMLIL-L3000 monitors liquid as it drains through the reactor outlet. Changes in ultrasonic signal strength and echo timing indicate when one phase gives way to another. Operators can use the local trend or send the signal to a plant control system to guide valve switching.",
    metricLabel: "Fastest response",
    accuracy: "≤ 200 ms",
    method: "Ultrasonic Phase Detection",
    applications: [
      "Detect the end of a heavy-phase drain after settling",
      "Route the intermediate fraction to a separate collection vessel",
      "Monitor the transition to the light phase during batch discharge",
    ],
    features: [
      "Distinguish up to three phases using reference signals from the actual liquids",
      "Follow signal strength and trends on a 2.4-inch color LCD",
      "Connect to a DCS using a passive 4–20 mA output",
      "Choose a flanged spool or wafer connection to suit the outlet piping",
      "Select stainless steel or fluoropolymer lining based on chemical compatibility",
      "Add switching outputs or RS485 with Modbus RTU when required",
    ],
    specifications: {
      "Model": "GMLIL-L3000",
      "Service": "Neutral, acidic or alkaline liquids with low adhesion",
      "Process temperature": "−20 to 100 °C standard · −20 to 150 °C high-temperature version",
      "Ambient temperature": "−20 to 50 °C",
      "Process pressure": "Up to 1.0 MPa",
      "Materials": "304 or 316L stainless steel, fluoropolymer-lined option",
      "Fastest response": "≤ 200 ms",
      "Signal resolution": "0.1% of full scale",
      "Repeatability": "±0.2% of full scale",
      "Standard output": "Passive 4–20 mA",
      "Optional outputs": "Switching output, RS485 (Modbus RTU)",
      "Power supply": "24 V DC",
      "Enclosure / cable entry": "IP66 / M20 × 1.5",
    },
    installationOverview: "Install the measuring section in the discharge line below the reactor. Confirm flange dimensions, flow direction and space for the display. Account for the liquid travel time between the detector and the switching valve when setting up the control sequence.",
    selectionInputs: ["Liquid phases and expected intermediate layer", "Pipe size, flange standard, pressure and temperature", "Outlet layout, valve position and required DCS signals"],
    referenceGuidance: ["Record each known phase during commissioning.", "Check the thresholds against observed transitions over several discharge cycles."],
    limitations: ["The detector identifies the phase at the outlet. It does not measure interface height inside the vessel.", "Confirm chemical compatibility and any hazardous-area documentation for the ordered configuration."],
    image: "/images/site-real/gmlil-l3000.png",
    applicationImage: "/images/site-real/gmlil-l3000-installation.jpg",
    heroImage: "gmlil-l3000",
  },
  {
    slug: "halogen-moisture-analyzer-al-1201",
    category: "laboratory",
    name: "AL-1201 Halogen Moisture Analyzer",
    tagline:
      "Fast laboratory reference testing for quality control and inline sensor calibration",
    description:
      "The AL-1201 combines a 1 mg weighing system with a 450 W ring halogen heater to measure moisture by loss on drying. It gives production and laboratory teams a faster reference result for incoming inspection, process checks, method development, and verification of online NIR moisture measurements.",
    accuracy: "0.01% moisture readability",
    method: "Laboratory Halogen Loss-on-Drying",
    applications: [
      "Reference testing for online moisture analyzer calibration",
      "Incoming-material and finished-product quality control",
      "Plastics, resin pellets, powders, and chemical raw materials",
      "Grain, flour, feed, food, tea, and agricultural products",
      "Paper, tobacco, textiles, and pharmaceutical materials",
      "Rapid comparison with an established oven-drying method",
    ],
    features: [
      "120 g maximum sample capacity with 0.001 g mass readability",
      "0.01% moisture-content readability",
      "40°C to 230°C programmable temperature range",
      "450 W high-efficiency ring halogen heating system",
      "Gentle, standard, and fast heating programs",
      "Automatic, manual, and timed end-point modes",
      "5-inch HD touchscreen with drying curve and live test data",
      "Displays moisture, solids, dry weight, weight loss, time, and temperature",
      "Standard RS-232 interface for printer or PC connection",
    ],
    specifications: {
      Model: "AL-1201",
      "Measurement Principle": "Halogen loss on drying / thermogravimetric method",
      "Maximum Capacity": "120 g",
      "Mass Readability": "0.001 g (1 mg)",
      "Moisture Readability": "0.01%",
      "Moisture Display Range": "0.01% to 100%",
      "Weighing Sensor": "Germany HBM",
      "Temperature Range": "40°C to 230°C",
      "Heating Source": "450 W high-efficiency ring halogen lamp",
      "Heating Programs": "Gentle, standard, fast",
      "End-Point Modes": "Automatic, manual, timed",
      Display: "5-inch HD touchscreen",
      Interface: "RS-232 standard; USB customization available",
      "Sample Pan": "90 mm stainless-steel pan",
      "Operating Environment": "10°C to 40°C",
      "Product Size": "370 × 215 × 195 mm",
      "Packing Size": "445 × 300 × 330 mm",
      Weight: "3.8 kg net / 4.8 kg gross",
    },
    bestFor: [
      "Plants that need faster reference checks than a conventional drying oven",
      "Online moisture projects that require routine calibration and verification samples",
      "Laboratories that test multiple materials with saved heating and end-point methods",
      "Quality teams that need printed or computer-recorded test results",
    ],
    benefits: [
      "Shorten routine moisture checks from hours to minutes for many suitable samples",
      "Create a repeatable reference method for commissioning online analyzers",
      "View the drying curve and live moisture trend during each test",
      "Reduce manual calculations with automatic moisture and solids reporting",
    ],
    integration: [
      "Standard RS-232 connection for compatible printers and PCs",
      "Optional customized USB communication",
      "Use alongside oven-method samples when establishing a material test method",
      "Pair with ALZRO online NIR systems for calibration checks",
    ],
    referenceIndustries: [
      "Plastics and polymer pellets",
      "Grain, food, flour, and feed",
      "Powders and chemical raw materials",
      "Paper, tobacco, and textiles",
      "Pharmaceutical and laboratory testing",
      "Online analyzer commissioning and verification",
    ],
    installationOverview:
      "Place the analyzer on a stable, level laboratory bench away from vibration and strong airflow. Prepare a representative sample, spread it evenly across the stainless-steel pan, and select a validated heating temperature and end-point method. For online sensor calibration, collect the reference sample at the measuring point and keep the sampling, preparation, and test method consistent.",
    limitations: [
      "This is a destructive, sample-based test and does not provide continuous process measurement.",
      "A representative sample is essential; non-uniform material or poor sample preparation can dominate the result.",
      "Loss on drying can include volatile compounds other than water, and heat-sensitive, flammable, foaming, or skin-forming samples require method and safety review.",
      "Halogen and oven results are not automatically equivalent; the method must be validated for each material and reporting basis.",
    ],
    selectionInputs: [
      "Sample material, physical form, expected moisture range, and volatile components",
      "Current oven or reference method, drying temperature, test time, and reporting basis",
      "Typical sample mass, daily sample volume, and required turnaround time",
      "Required readability, printer or PC connection, and quality-record needs",
      "Whether the result will support incoming inspection, finished-product release, or online analyzer calibration",
    ],
    referenceGuidance: [
      "Suggested sample mass and typical test time must be established by method trials for the actual material.",
      "Repeatability should be demonstrated with replicate tests using fixed sample preparation, mass, temperature, and end-point settings.",
      "Weight and temperature verification frequency should follow the laboratory quality system and usage; the current datasheet does not state a universal interval.",
      "Internal result storage is not specified in the current datasheet; RS-232 is standard and USB is available as a customized option.",
    ],
    maintenance: [
      "Allow the chamber to cool, then clean the sample pan and chamber without contaminating or loading the weighing mechanism.",
      "Keep the instrument level and away from vibration, strong airflow, and rapid ambient-temperature changes.",
      "Include routine mass and temperature checks in the laboratory quality plan and document any method changes.",
    ],
    applicationImage:
      "/images/site-real/halogen-moisture-analyzer-laboratory-calibration.jpg",
    heroImage: "halogen-analyzer",
    image: productImages["halogen-moisture-analyzer-al-1201"],
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductSlugs(): string[] {
  return products.map((p) => p.slug);
}
