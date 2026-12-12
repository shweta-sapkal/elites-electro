// All company facts come from the Elites company profile PDF / visiting card.
// Descriptive sentences (scope, deliverables, challenges, inputs/outputs, FAQ) are general
// engineering explanations drafted for this website. They make no claims about specific
// projects, numbers or approvals. Items flagged `review` should be read by the company once.
import { asset } from '../config/site'

export const SERVICES = [
  {
    id: 'fire-pump-room', title: 'Fire Pump Room Systems', img: asset('/images/services/profile-pump-room.webp'), source: 'profile',
    short: 'Pump rooms that keep water pressure and flow available when a fire demands it.',
    body: 'The fire pump room is the heart of any water-based fire protection system. We engineer the pump arrangement, capacities, suction and delivery layout and room planning so the system can deliver the required flow and pressure to hydrants and sprinklers.',
    deliverables: ['Pump selection and duty points', 'Suction and delivery piping layout', 'Pump room general arrangement', 'Specifications for procurement'],
    applications: ['Industrial plants', 'High-rise buildings', 'Warehouses', 'Campuses and large complexes'],
  },
  {
    id: 'fire-hydrant', title: 'Fire Hydrant Systems', img: asset('/images/company/about-riser-pipes.webp'), source: 'profile',
    short: 'Internal and external hydrant networks designed to recognised Indian standards.',
    body: 'Hydrant systems give firefighters and building occupants a dependable water supply. We design internal and external hydrant networks, landing valves, hose reels and ring mains with reference to the applicable IS codes and the National Building Code.',
    deliverables: ['Hydrant network layout', 'Pipe sizing and riser details', 'Hydrant and hose reel locations', 'Schematic and detail drawings'],
    applications: ['Factory yards', 'Residential towers', 'Commercial complexes', 'Institutional campuses'],
  },
  {
    id: 'automatic-sprinkler', title: 'Automatic Sprinkler Systems', img: asset('/images/services/profile-sprinkler-hall.webp'), source: 'profile',
    short: 'Hazard-based sprinkler design for buildings, warehouses and industrial plants.',
    body: 'Automatic sprinklers control a fire at its source. We select the system type, sprinkler coverage and pipe network based on occupancy and hazard, and verify performance through hydraulic calculations.',
    deliverables: ['Hazard and occupancy classification', 'Sprinkler layout and coverage drawings', 'Pipe network design', 'Hydraulic calculation report'],
    applications: ['Warehouses and storage', 'Offices and retail', 'Hotels', 'Manufacturing halls'],
  },
  {
    id: 'fire-detection-alarm', title: 'Fire Detection & Alarm Systems', img: asset('/images/services/fire-detection-alarm.webp'), source: 'illustrative',
    short: 'Early detection and clear alarm design for safer evacuation.',
    body: 'Early warning gives people time to leave and responders time to act. We plan detector selection and placement, manual call points, sounders and panel architecture in line with the applicable codes.',
    deliverables: ['Detector layout and zoning', 'Panel and loop architecture', 'Cable routing and schematics', 'Cause-and-effect information'],
    applications: ['Hospitals', 'Hotels', 'Educational institutions', 'Offices and data rooms'],
  },
  {
    id: 'hvws-mvws', title: 'HVWS & MVWS Systems', img: asset('/images/services/hvws-mvws.webp'), source: 'illustrative',
    short: 'High and medium velocity water spray systems for high-hazard equipment.',
    body: 'High velocity and medium velocity water spray systems protect high-hazard risks such as transformers and certain process equipment. We engineer the nozzle layout, deluge arrangement and water demand.',
    deliverables: ['Nozzle layout and coverage', 'Deluge valve arrangement', 'Water demand calculation', 'Design drawings'],
    applications: ['Transformers', 'Process equipment', 'Industrial installations', 'Power-related facilities'],
  },
  {
    id: 'foam', title: 'Foam Systems', img: asset('/images/services/foam-systems.webp'), source: 'illustrative',
    short: 'Foam-based protection for flammable-liquid hazards.',
    body: 'Where flammable liquids are present, water alone is not enough. We engineer foam systems — concentrate selection, proportioning and discharge arrangements — suited to the hazard being protected.',
    deliverables: ['Foam type and concentrate selection', 'Proportioning arrangement', 'Discharge device layout', 'System drawings'],
    applications: ['Flammable-liquid storage', 'Process areas', 'Fuel handling areas', 'Industrial plants'],
  },
  {
    id: 'gas-suppression', title: 'Gas Suppression Systems', img: asset('/images/services/gas-suppression.webp'), source: 'illustrative',
    short: 'Clean-agent protection for rooms where water is not suitable.',
    body: 'Server rooms, control rooms and electrical areas often need protection that leaves no water damage. We engineer gas suppression systems, including agent quantity, enclosure considerations and nozzle layout.',
    deliverables: ['Enclosure and hazard assessment', 'Agent quantity calculation', 'Cylinder and nozzle layout', 'Detection interface details'],
    applications: ['Data centers', 'Control rooms', 'Electrical rooms', 'Archives'],
  },
  {
    id: 'hydraulic-calculations', title: 'Hydraulic Calculations', img: asset('/images/services/hydraulic-calculations.webp'), source: 'illustrative',
    short: 'Pressure, flow and pump performance proven on paper before installation.',
    body: 'Hydraulic calculations confirm that a designed system can deliver the required pressure and flow at the most demanding point. They also support pump selection and water demand assessment.',
    deliverables: ['Pressure and flow analysis', 'Pump duty confirmation', 'Water demand assessment', 'Calculation reports for review'],
    applications: ['Sprinkler systems', 'Hydrant networks', 'Pump room design', 'Design review'],
  },
  {
    id: 'shop-drawing-tendering', title: 'Shop Drawing & Tendering', img: asset('/images/services/shop-drawing-tendering.webp'), source: 'illustrative',
    short: 'Execution-ready drawings and tender documentation.',
    body: 'Clear drawings and complete tender documents let contractors price and build correctly. We prepare detailed shop drawings, specifications and BOQ support for procurement and execution.',
    deliverables: ['Detailed shop drawings', 'Material specifications', 'BOQ and tender documentation', 'Technical clarifications'],
    applications: ['Contractor tendering', 'Procurement', 'Site execution', 'Coordination with other services'],
  },
]

export const INDUSTRIES = [
  { id: 'manufacturing', title: 'Manufacturing & Industrial Plants', icon: 'Factory', img: asset('/images/industries/manufacturing.webp'), source: 'profile',
    challenge: 'Varied process areas, utilities and stores with different fire loads under one roof.',
    systems: ['Sprinklers', 'Hydrants', 'Pump room', 'Foam / HVWS where required'] },
  { id: 'warehouses', title: 'Warehouses & Logistics', icon: 'Warehouse', img: asset('/images/industries/warehouses.webp'), source: 'profile',
    challenge: 'Large volumes and tall racked storage that demand a carefully engineered water supply.',
    systems: ['Sprinklers', 'Hydrants', 'Pump room', 'Hydraulic calculations'] },
  { id: 'commercial', title: 'Commercial Buildings', icon: 'Building2', img: asset('/images/industries/commercial.webp'), source: 'profile',
    challenge: 'Many occupants, multiple floors and tenant fit-outs that change over time.',
    systems: ['Sprinklers', 'Detection & alarm', 'Hydrants'] },
  { id: 'residential', title: 'Residential Projects', icon: 'Building', img: asset('/images/industries/residential.webp'), source: 'profile',
    challenge: 'High-rise living where reliable risers, hydrants and alarms protect large numbers of people.',
    systems: ['Hydrants & risers', 'Detection & alarm', 'Pump room'] },
  { id: 'healthcare', title: 'Hospitals & Healthcare', icon: 'HeartPulse', img: asset('/images/industries/healthcare.webp'), source: 'profile',
    challenge: 'Occupants who cannot evacuate quickly, so early detection and protection in place matter.',
    systems: ['Detection & alarm', 'Sprinklers', 'Hydrants'] },
  { id: 'education', title: 'Educational Institutions', icon: 'GraduationCap', img: asset('/images/industries/education.webp'), source: 'profile',
    challenge: 'Large groups of occupants and campuses with several buildings.',
    systems: ['Detection & alarm', 'Hydrants', 'Sprinklers'] },
  { id: 'data-centers', title: 'Data Centers', icon: 'Server', img: asset('/images/industries/data-centers.webp'), source: 'profile',
    challenge: 'Critical equipment where water damage must be avoided and downtime is costly.',
    systems: ['Gas suppression', 'Detection & alarm', 'Sprinklers (support areas)'] },
  { id: 'hospitality', title: 'Hotels & Hospitality', icon: 'ConciergeBell', img: asset('/images/industries/hospitality.webp'), source: 'profile',
    challenge: 'Guests unfamiliar with the building, sleeping occupants and busy back-of-house areas.',
    systems: ['Sprinklers', 'Detection & alarm', 'Hydrants'] },
]

// Input / activity / output are drafted from the profile's description of each stage. `review`: company to confirm wording.
export const PROCESS = [
  { n: '01', title: 'Client Requirement', img: asset('/images/company/contact-engineer.webp'), source: 'profile',
    text: 'Understanding client needs, project scope, building information and objectives.',
    input: 'Client brief, project scope, building information', activity: 'Discuss objectives and requirements', output: 'Agreed scope of engineering work' },
  { n: '02', title: 'Site Survey & Data Collection', img: asset('/images/process/site-survey.webp'), source: 'illustrative',
    text: 'On-site survey to gather essential data, drawings and site conditions.',
    input: 'Existing drawings, site access', activity: 'Survey the site and collect data', output: 'Verified site data and conditions' },
  { n: '03', title: 'Risk Assessment', img: asset('/images/process/risk-assessment.webp'), source: 'illustrative',
    text: 'Analysing hazards and risks to determine system requirements.',
    input: 'Site data, occupancy and use', activity: 'Analyse hazards and risks', output: 'System requirements' },
  { n: '04', title: 'Code Compliance', img: asset('/images/technology/profile-codes-standards.webp'), source: 'profile',
    text: 'Design in accordance with applicable codes, standards and authority requirements.',
    input: 'System requirements, applicable codes', activity: 'Align design basis with codes and authority requirements', output: 'Design basis' },
  { n: '05', title: 'Hydraulic Calculations', img: asset('/images/services/hydraulic-calculations.webp'), source: 'illustrative',
    text: 'Accurate calculations for pressure, flow, pump performance and water demand.',
    input: 'Design basis, layouts', activity: 'Calculate pressure, flow and pump duty', output: 'Calculation report' },
  { n: '06', title: 'Detailed Design & Drawings', img: asset('/images/technology/autocad-illustration.webp'), source: 'illustrative',
    text: 'Detailed system drawings, layouts, schematics and specifications.',
    input: 'Design basis, calculations', activity: 'Prepare layouts, schematics and specifications', output: 'Design drawings and specifications' },
  { n: '07', title: 'BOQ & Cost Estimation', img: asset('/images/services/shop-drawing-tendering.webp'), source: 'illustrative',
    text: 'BOQ, material specifications and cost estimation for procurement.',
    input: 'Drawings and specifications', activity: 'Quantify materials and estimate cost', output: 'BOQ and cost estimate' },
  { n: '08', title: 'Execution Support', img: asset('/images/services/profile-pump-room.webp'), source: 'profile',
    text: 'Technical support during procurement, installation, testing and commissioning.',
    input: 'Approved design documents', activity: 'Technical support through installation and commissioning', output: 'Installed system supported to commissioning' },
]

export const TECH = [
  { id: 'autocad', title: 'AutoCAD', tag: '2D & 3D drafting', icon: 'PencilRuler', img: asset('/images/technology/autocad-illustration.webp'), source: 'illustrative',
    text: 'Precision 2D and 3D drafting for accurate system design and documentation.',
    points: ['Layouts and riser diagrams', 'Schematics and details', 'Shop drawings'],
    placeholder: 'Authentic AutoCAD drawing screenshot — to be added' },
  { id: 'hydraulic', title: 'Hydraulic Calculations', tag: 'System performance', icon: 'Gauge', img: asset('/images/services/hydraulic-calculations.webp'), source: 'illustrative',
    text: 'Hydraulic analysis using industry-standard software for optimal system performance.',
    points: ['Pressure and flow', 'Pump duty', 'Water demand'],
    placeholder: 'Authentic hydraulic calculation report page — to be added' },
  { id: 'revit', title: 'Revit Modelling', tag: '3D coordination', icon: 'Box', img: asset('/images/technology/profile-bim-model.webp'), source: 'profile',
    text: 'Intelligent 3D modelling for accurate coordination, clash detection and better visualisation.',
    points: ['3D coordination', 'Clash detection', 'Visualisation'],
    placeholder: 'Authentic Revit model screenshot — to be added' },
]

// group: 'india' | 'international'. verify: true => needs company confirmation before publishing.
export const STANDARDS = [
  { code: 'NBC', group: 'india', name: 'National Building Code of India', text: 'Fire and Life Safety provisions for buildings and structures.' },
  { code: 'IS 15105', group: 'india', name: 'Automatic sprinkler systems', text: 'Code of practice for fire protection systems – automatic sprinkler systems.' },
  { code: 'IS 13039', group: 'india', name: 'External hydrant systems', text: 'Code of practice for installation of external hydrant systems.' },
  { code: 'IS 3844', group: 'india', name: 'Internal hydrants and hose reels', text: 'Code of practice for installation of internal hydrant systems.' },
  { code: 'IS 15301', group: 'india', name: 'Fire safety in buildings', text: 'Listed in the company profile as a code for fire safety in buildings – occupant safety measures.', verify: true },
  { code: 'IS 2189', group: 'india', name: 'Detection and alarm systems', text: 'Code of practice for automatic fire detection and alarm systems.' },
  { code: 'IS 2190', group: 'india', name: 'Portable fire extinguishers', text: 'Code of practice for selection, installation, maintenance and performance of portable fire extinguishers.' },
  { code: 'FM Global', group: 'international', name: 'Factory Mutual standards', text: 'Property loss prevention standards published by FM Global.' },
  { code: 'NFPA', group: 'international', name: 'National Fire Protection Association', text: 'Globally recognised fire protection standards (the profile cites NFPA 13, 20, 72, 14 and 25).' },
]

// Names exactly as listed in the company profile. Shown as text until authentic logo files + permission exist.
export const CLIENTS = [
  'Mahindra', 'Voltas', 'Pall Corporation', 'Zomato Hyperpure', 'Reliance Retail',
  'Ahura', 'CIE Automotive', 'Eros Elevators', 'ESR Logistics', 'Aggreko',
  'Paranjape Autocast Pvt. Ltd.', 'Maschio Gaspardo India Pvt. Ltd.', 'Miba Drivetec India Pvt. Ltd.', 'Vanderlande', 'Cristol',
  'MRF Warehouse', 'Sterling & Wilson', 'Lloyds Metals & Energy Limited', 'Magarpatta City', 'Holystico Astrana',
]

export const CERTS = [
  { title: 'FSAI Accredited Professional', org: 'Fire & Security Association of India (FSAI)',
    text: 'Recognised for professional competency in fire protection engineering and life safety practices.', number: 'FSAI/0134/FSIAP/24' },
  { title: 'Workshop on Loss Prevention with Sprinkler System', org: 'FM Global & Fire & Security Association of India',
    text: 'Workshop focused on best practices in sprinkler system design, property loss prevention and risk mitigation strategies.', number: 'FMG/FSAI/MUM0324-10' },
  { title: 'Individual Membership', org: 'Fire & Security Association of India (FSAI)',
    text: 'Individual member of FSAI, contributing to the advancement of fire safety engineering and life protection standards in India.', number: null },
]

export const WHY = [
  { title: 'Expertise & Experience', text: 'A team of qualified engineers with deep domain knowledge in fire protection and life safety systems.' },
  { title: 'Quality Assurance', text: 'Quality control measures at every stage, using tested materials for dependable, code-compliant solutions.' },
  { title: 'Safety Focused', text: 'Safety is our core value. We design solutions that protect lives, assets and the environment.' },
  { title: 'Customised Solutions', text: 'Tailor-made designs and systems to meet the unique requirements of every project and industry.' },
  { title: 'Timely Delivery & Reliability', text: 'A commitment to on-time delivery and on-site support.' },
  { title: 'Client-Centric Approach', text: 'Long-term relationships through transparent communication, responsiveness and support.' },
]

export const VALUES = ['Safety First', 'Integrity', 'Quality', 'Commitment']
export const MISSION = 'To deliver innovative, reliable and cost-effective fire protection engineering solutions that safeguard lives and assets.'
export const VISION = 'To be a trusted leader in fire protection engineering by setting benchmarks in safety, quality and professionalism.'

// What We Deliver — summarises the services the profile describes (design, calculations, drawings, BOQ, execution support).
export const DELIVER = [
  { title: 'Engineered design', text: 'System design for pump rooms, hydrants, sprinklers, detection, spray, foam and gas suppression.' },
  { title: 'Hydraulic proof', text: 'Calculations that confirm pressure, flow and pump performance before anything is built.' },
  { title: 'Execution-ready drawings', text: 'Layouts, schematics and shop drawings that contractors can price and install from.' },
  { title: 'Tender & cost support', text: 'BOQ, material specifications and cost estimation for procurement.' },
  { title: 'Site-stage support', text: 'Technical support through installation, testing and commissioning.' },
]

export const PHILOSOPHY = [
  { title: 'Safety before everything', text: 'Every decision is judged first by whether it protects people.' },
  { title: 'Engineer it, then prove it', text: 'Designs are verified through calculation, not assumed.' },
  { title: 'Code-aware, project-specific', text: 'Recognised codes set the baseline; each building’s risk shapes the design.' },
  { title: 'Clear to build', text: 'Documents are written so that the people who install the system can build it correctly.' },
]

export const FAQ = [
  { q: 'What does Elites Electro Engineers do?', a: 'We are a fire protection and life safety engineering company. Our services cover design, hydraulic calculations, drawings, BOQ and execution support for fire protection systems.' },
  { q: 'Which fire protection systems do you design?', a: 'Fire pump rooms, fire hydrant systems, automatic sprinkler systems, fire detection and alarm systems, HVWS & MVWS systems, foam systems and gas suppression systems, along with hydraulic calculations and shop drawings and tendering.' },
  { q: 'Which codes and standards do you refer to?', a: 'Designs are prepared with reference to NBC, applicable IS codes, NFPA and FM Global standards. The codes that apply to a project depend on the building, its use and the local authority.' },
  { q: 'Which industries do you work with?', a: 'Manufacturing and industrial plants, warehouses and logistics, commercial buildings, residential projects, hospitals and healthcare, educational institutions, data centers and hotels.' },
  { q: 'How does a project start?', a: 'It starts with understanding your requirement. Send an enquiry with the project type, location and the systems you need, and our team will respond. Our eight-stage process then guides the work.' },
  { q: 'Do you provide support during installation?', a: 'Yes. Execution support — technical support during procurement, installation, testing and commissioning — is the final stage of our engineering process.' },
  { q: 'Which software do you use?', a: 'The company profile lists AutoCAD for 2D and 3D drafting, hydraulic calculation software for system performance analysis, and Revit for 3D modelling, coordination and clash detection.' },
  { q: 'Are the images on the website real projects?', a: 'No. Images are either visuals taken from the company profile (labelled “Company profile”) or original illustrations (labelled “Illustrative”). None is a photograph of a completed project; verified project photographs will be added when available.' },
]

export const SYSTEM_OPTIONS = SERVICES.map((s) => s.title)
export const PROJECT_TYPES = ['New building', 'Existing building / retrofit', 'Industrial / manufacturing plant', 'Warehouse / logistics', 'Design review / audit', 'Other']

// Client logos cropped individually from pages 6-7 of the company profile PDF (public/images/client-logos). Original artwork, not recreated.
export const CLIENT_LOGOS = [
  { name: 'Mahindra', file: asset('/images/client-logos/mahindra.png'), w: 213, h: 118 },
  { name: 'Voltas', file: asset('/images/client-logos/voltas.png'), w: 225, h: 58 },
  { name: 'Pall Corporation', file: asset('/images/client-logos/pall-corporation.png'), w: 184, h: 142 },
  { name: 'Zomato Hyperpure', file: asset('/images/client-logos/zomato-hyperpure.png'), w: 226, h: 106 },
  { name: 'Reliance Retail', file: asset('/images/client-logos/reliance-retail.png'), w: 196, h: 111 },
  { name: 'Ahura', file: asset('/images/client-logos/ahura.png'), w: 219, h: 114 },
  { name: 'CIE Automotive', file: asset('/images/client-logos/cie-automotive.png'), w: 189, h: 100 },
  { name: 'Eros Elevators', file: asset('/images/client-logos/eros-elevators.png'), w: 150, h: 141 },
  { name: 'ESR Logistics', file: asset('/images/client-logos/esr-logistics.png'), w: 219, h: 94 },
  { name: 'Aggreko', file: asset('/images/client-logos/aggreko.png'), w: 230, h: 78 },
  { name: 'Paranjape Autocast Pvt. Ltd.', file: asset('/images/client-logos/paranjape-autocast.png'), w: 249, h: 113 },
  { name: 'Maschio Gaspardo India Pvt. Ltd.', file: asset('/images/client-logos/maschio-gaspardo-india.png'), w: 169, h: 140 },
  { name: 'Miba Drivetec India Pvt. Ltd.', file: asset('/images/client-logos/miba-drivetec-india.png'), w: 153, h: 152 },
  { name: 'Vanderlande', file: asset('/images/client-logos/vanderlande.png'), w: 248, h: 57 },
  { name: 'Cristol', file: asset('/images/client-logos/cristol.png'), w: 251, h: 78 },
  { name: 'MRF Warehouse', file: asset('/images/client-logos/mrf-warehouse.png'), w: 148, h: 155 },
  { name: 'Sterling & Wilson', file: asset('/images/client-logos/sterling--wilson.png'), w: 252, h: 73 },
  { name: 'Lloyds Metals & Energy Limited', file: asset('/images/client-logos/lloyds-metals--energy-limited.png'), w: 196, h: 156 },
  { name: 'Magarpatta City Development & Co. Pvt. Ltd.', file: asset('/images/client-logos/magarpatta-city-development--co.png'), w: 238, h: 150 },
  { name: 'Holystico Astrana', file: asset('/images/client-logos/holystico-astrana.png'), w: 174, h: 155 },
]
