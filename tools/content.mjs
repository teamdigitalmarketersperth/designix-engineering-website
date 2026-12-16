/**
 * Designix Engineering: production site content.
 * Source of truth: client notes RevB and the verified Phase 2 content (phase-2/prototypes/src/data/content.ts).
 * Australian English. Nothing here may be invented: no statistics, clients, testimonials or certifications.
 */

export const site = {
  origin: 'https://designix.com.au', // confirm the production domain before launch
  name: 'Designix Engineering',
  legalName: 'Designix Engineering Pty Ltd',
  locality: 'Pakenham',
  region: 'VIC',
  location: 'Pakenham, Victoria',
  phone: '0491 621 141',
  phoneHref: 'tel:+61491621141',
  phoneIntl: '+61491621141',
  whatsapp: 'https://wa.me/61491621141',
  email: 'designixengineering@outlook.com', // pending client confirmation for public use
  cta: 'Get a Quote in 1 Business Day',
  offer: '1st consultation free',
  quoteNote: 'One business day is our quote turnaround. Delivery timing is set out in your quote.',
  confidentiality: 'Have confidentiality requirements? Discuss them with us before sending files.',
  scope:
    'Designix provides CAD drafting, 3D modelling, detailing and fabrication project coordination. Where statutory engineering certification or structural/mechanical RPEV sign-off is required, we work alongside your nominated registered engineer.',
  illustrative: 'Illustrative example, not a client project',
  acceptedFiles: 'PDF, DWG, DXF, STEP/STP, IGES, SAT, JPG, PNG, ZIP',
};

export const audiences = ['Manufacturers', 'Steel fabricators', 'OEMs', 'Product developers', 'Engineering teams'];

/** Eight approved service divisions. */
export const services = [
  {
    slug: 'mechanical-drafting',
    photo: 'metal-components-on-blueprints',
    photoAlt: 'Machined metal components resting on engineering drawings',
    glyph: 'mechanical',
    title: 'Mechanical Drafting & Detailing',
    short: 'Assemblies, component details and GA drawings for machines and equipment, drawn from your designs.',
    output: 'GA, assembly and part drawings',
    meta: 'Mechanical drafting and detailing in Pakenham, Victoria: machine assemblies, component details, GA drawings and modification drawings from your designs.',
    lead: 'Machine and equipment assemblies, component details, General Arrangement (GA) drawings and modification drawings, prepared from your designs and specifications.',
    who: ['Manufacturers and OEMs', 'Workshops modifying existing equipment', 'Product developers'],
    deliver: [
      'GA and assembly drawings',
      'Part and component detail drawings',
      'Modification drawings for existing equipment',
      '3D part and assembly models',
      'Bills of materials',
    ],
    detail: [
      { q: 'Machine documentation', a: 'Component and assembly drawings for custom machinery, jigs, fixtures and equipment modifications, including shafts, drives and commercial hydraulic/pneumatic component integration.' },
      { q: 'Working from your design', a: 'We document designs you or your engineer have developed. Design responsibility and any certification stay with the nominated engineer.' },
    ],
  },
  {
    slug: 'outsourced-overflow-cad',
    photo: 'engineer-cad-workstation',
    photoAlt: 'Engineer reviewing a CAD model on a workstation',
    glyph: 'overflow',
    title: 'Outsourced & Overflow CAD',
    short: 'Extra 3D modelling and 2D drafting capacity for peak workloads, drawn to your templates.',
    output: 'Drawn to your standards',
    meta: 'Outsourced and overflow CAD drafting for engineering consultancies, fabricators and OEMs, drawn to your title blocks, layer standards and revision control.',
    lead: 'On-demand 3D modelling and 2D drafting for engineering consultancies, fabricators and OEMs during peak workloads, working directly to your templates and CAD standards.',
    who: ['Engineering consultancies', 'Fabricators', 'OEMs with internal drawing offices'],
    deliver: [
      'Drawings in your title blocks, layer standards and revision control',
      'Mark-ups, legacy clean-ups and production releases',
      'Project-based or retainer capacity',
    ],
    detail: [
      { q: 'Why outsource', a: 'Flexible capacity clears internal bottlenecks without adding full-time overhead.' },
      { q: 'Templates and standards', a: 'Send your title block, layer standards and CAD templates. Every sheet is drawn to them.' },
    ],
  },
  {
    slug: 'structural-steel-detailing',
    photo: 'industrial-steel-stairs-walkways',
    photoAlt: 'Industrial steel stairs and walkways with mesh flooring',
    glyph: 'steel',
    title: 'Structural Steel Detailing',
    short: 'Workshop drawings, connection details and cutting lists from supplied or engineer-certified designs.',
    output: 'Shop drawings, cutting lists, MTO',
    meta: 'Structural steel detailing: workshop fabrication drawings, connection details, cutting lists and material take-offs from supplied or engineer-certified designs.',
    lead: 'Workshop fabrication drawings, connection details, cutting lists and material take-offs, prepared from client-supplied or engineer-certified designs.',
    who: ['Steel fabricators', 'Manufacturers needing frames, supports or platforms', 'Engineering teams'],
    deliver: [
      'Workshop fabrication drawings',
      'Connection details',
      'Cutting lists',
      'Material take-offs',
    ],
    detail: [
      { q: 'Typical scopes', a: 'Frames, equipment supports, platforms, walkways and stair details developed from supplied or engineer-approved designs.' },
    ],
    limit: 'Detailing is prepared from client-supplied or engineer-certified designs. Structural certification stays with your nominated registered engineer.',
  },
  {
    slug: 'fabrication-coordination',
    photo: 'product-prototype-components',
    photoAlt: 'Metal components laid out for production',
    glyph: 'coordination',
    title: 'Project & Fabrication Coordination',
    short: 'RFQ packages, supplier liaison, schedule tracking and dimensional QA checks before dispatch.',
    output: 'RFQ packs, schedules, QA checks',
    meta: 'Project and fabrication coordination: vendor RFQ support, laser, machining and fabrication liaison, BoM and procurement tracking, and pre-delivery QA checks.',
    lead: 'Vendor RFQ support, laser, machining and fabrication liaison, BoM and procurement tracking, manufacturing schedule management and pre-delivery dimensional QA checks.',
    who: ['Manufacturers and OEMs', 'Project teams without a dedicated coordinator', 'Product developers moving into production'],
    deliver: [
      'Technical RFQ packages',
      'Help selecting fabricators, laser cutters and machine shops',
      'Design clarifications between your shop floor, suppliers and certifying engineers',
      'Manufacturing milestone tracking',
      'Visual and dimensional QA checks against release drawings',
    ],
    detail: [],
  },
  {
    slug: 'layouts-equipment-arrangement',
    photo: 'industrial-machine-design',
    photoAlt: 'Industrial machine installed on a workshop floor',
    glyph: 'layouts',
    title: 'Layouts & Equipment Arrangement',
    short: 'Plant, workshop and installation layouts with footprint, clearance and access checks.',
    output: 'Layouts, footprints, clearances',
    meta: 'Plant, workshop and installation layout drawings with footprint checks and clearance and access layouts.',
    lead: 'Plant, workshop and installation layout drawings, footprint checks, and clearance and access layouts.',
    who: ['Manufacturers planning a new line or machine', 'Workshops reorganising a floor', 'Installers needing an arrangement drawing'],
    deliver: [
      'Plant and workshop layout drawings',
      'Installation layout drawings',
      'Equipment footprint checks',
      'Clearance and access layouts',
    ],
    detail: [],
  },
  {
    slug: 'sheet-metal-laser',
    photo: 'sheet-metal-laser-cutting',
    photoAlt: 'Laser cutting sheet metal with sparks',
    glyph: 'sheetmetal',
    title: 'Sheet Metal & Laser Packages',
    short: 'Enclosures, guards, chutes and hoppers with flat patterns, bend tables and nest-ready DXFs.',
    output: 'Flat patterns, bend tables, DXF',
    meta: 'Sheet metal and laser packages: enclosures, guards, chutes and hoppers with flat patterns, bend tables and clean laser/punch DXF files ready for nesting.',
    lead: 'Sheet metal enclosures, guards, chutes, hoppers, flat patterns, bend tables and clean laser/punch DXF files ready for nesting.',
    who: ['Sheet metal and laser shops', 'Manufacturers of cabinets, guards and housings', 'Product developers'],
    deliver: [
      'Accurate flat patterns',
      'Bend tables and bend details',
      'Clean laser/punch DXF files',
      'Fabrication and assembly drawings',
    ],
    detail: [
      { q: 'Typical parts', a: 'Enclosures, electrical cabinets, control panels, brackets, guards, housings, ducts, transitions, chutes, hoppers and trays.' },
    ],
  },
  {
    slug: 'reverse-engineering',
    photo: 'engineering-drafting-caliper-drawings',
    photoAlt: 'Measuring a component against drawings with a caliper',
    glyph: 'reverse',
    title: 'Reverse Engineering & CAD Conversion',
    short: 'Measured parts rebuilt in 3D CAD, legacy drawings digitised and files translated between formats.',
    output: 'Measured drawings, STEP, DWG',
    meta: 'Reverse engineering and CAD conversion: part measurement, 3D CAD reconstruction, paper-to-CAD conversion and STEP, DWG and IGES translations.',
    lead: 'Physical part measurement and 3D CAD reconstruction, legacy paper-to-CAD conversion, obsolete spare-part documentation and STEP/DWG/IGES translations.',
    who: ['Maintenance teams replacing worn or obsolete parts', 'Manufacturers with paper or legacy drawings', 'Teams moving between CAD formats'],
    deliver: [
      'On-site or workshop measurement',
      '2D drawing recreation',
      '3D reconstruction of worn or legacy parts',
      'Paper-to-CAD digitisation',
      'STEP, DWG, IGES and SAT translations',
    ],
    detail: [],
  },
  {
    slug: 'technical-documentation',
    photo: 'engineering-drawing-on-monitor',
    photoAlt: 'Engineering drawing open on a desktop monitor',
    glyph: 'documentation',
    title: 'Technical Documentation',
    short: 'Workshop drawings to AS 1100 conventions, with weld symbols, BoMs and assembly manuals.',
    output: 'AS 1100 sheets, BoMs, manuals',
    meta: 'Technical documentation: standardised workshop drawings to AS 1100 conventions, weld symbol callouts, bills of materials and assembly and installation manuals.',
    lead: 'Standardised workshop drawings to AS 1100 conventions, weld symbol callouts, bills of materials and assembly/installation manuals.',
    who: ['Manufacturers standardising their drawing set', 'Fabricators needing clear workshop documentation', 'OEMs supplying installation manuals'],
    deliver: [
      'Workshop drawings to AS 1100 conventions or your specification',
      'Weld symbols, surface finish callouts and tolerances',
      'Material and fabrication notes',
      'Bills of materials',
      'Assembly and installation manuals',
    ],
    detail: [],
  },
];

/** Three engagement packages: three of the ten approved offer groups. */
export const packages = [
  {
    id: 'workshop',
    photo: 'engineering-drawing-on-monitor',
    photoAlt: 'Engineering drawing open on a desktop monitor',
    title: 'Workshop Support Package',
    lead: 'A complete drawing package for one job, at a fixed price.',
    items: [
      '3D part and assembly modelling; 2D manufacturing and GA drawings',
      'Fabrication, weldment, sub-assembly and exploded-view drawings',
      'BoMs, DXF/DWG preparation and STEP/SAT/IGES file conversions',
      'Drawing revisions, redline updates, as-built documentation and CAD template standardisation',
    ],
  },
  {
    id: 'overflow',
    photo: 'engineer-cad-workstation',
    photoAlt: 'Engineer working on a CAD model',
    title: 'Outsourced CAD & Overflow Support',
    lead: 'Drafting capacity for your team, project-based or on retainer.',
    items: [
      'Flexible capacity to clear internal bottlenecks without adding full-time overhead',
      'Works within your existing title blocks, layer standards and revision control',
      'Rapid turnaround on mark-ups, legacy drawing clean-ups and production releases',
    ],
  },
  {
    id: 'coordination',
    photo: 'industrial-machine-design',
    photoAlt: 'Industrial machine on a workshop floor',
    title: 'Project Coordination',
    lead: 'Support from release drawings through to dispatch.',
    items: [
      'Technical RFQ packages; help selecting fabricators, laser cutters and machine shops',
      'Coordinating design clarifications between your shop floor, suppliers and certifying engineers',
      'Tracking manufacturing milestones; visual/dimensional QA checks against release drawings before dispatch',
    ],
  },
];

/** Seven specialist capability groups: the remaining approved offer groups. */
export const specialist = [
  { glyph: 'sheetmetal', title: 'Sheet Metal Solutions', short: 'Enclosures, cabinets, guards and hoppers', body: 'Enclosures, electrical cabinets, control panels, brackets, guards, housings, ducts, transitions, chutes, hoppers and trays, with accurate flat patterns, bend details and clean laser/punch DXFs.' },
  { glyph: 'steel', title: 'Structural Steel Detailing', short: 'Frames, platforms, walkways and stairs', body: 'Frames, equipment supports, platforms, walkways and stair details developed from supplied or engineer-approved designs, plus connection details, take-offs and cutting lists.' },
  { glyph: 'mechanical', title: 'Mechanical Detailing & Machine Documentation', short: 'Machinery, jigs, fixtures and drives', body: 'Component and assembly drawings for custom machinery, jigs, fixtures and equipment modifications, including shafts, drives and commercial hydraulic/pneumatic component integration.' },
  { glyph: 'layouts', title: 'Conveyor & Material Handling Detailing', short: 'Conveyors, frames, trolleys and stillages', body: 'Roller and belt conveyor assemblies, modular frames, trolleys, stillages, non-structural supports, safety guarding and mounting details.' },
  { glyph: 'overflow', title: 'Sign Fabrication Drawings', short: 'Enclosures, lightboxes and metal lettering', body: 'Workshop fabrication and assembly drawings for client-designed signage: enclosures, lightboxes, 3D metal lettering and mounting brackets. Non-structural; excludes footing and wind-load certification.' },
  { glyph: 'reverse', title: 'Reverse Engineering & CAD Reconstruction', short: 'Measured, rebuilt and digitised parts', body: 'On-site or workshop measurement, 2D drawing recreation, 3D reconstruction of worn or legacy parts, obsolete spare-part modelling and paper-to-CAD digitisation.' },
  { glyph: 'documentation', title: 'Drawing Standards & Technical Documentation', short: 'Weld symbols, tolerances and AS 1100 sheets', body: 'Clear weld symbols, surface finish callouts, tolerances and material/fabrication notes, with production drawings formatted to AS 1100 conventions and your specifications.' },
];

export const process = [
  { title: 'Send your brief', body: 'Sketches, photos, drawings or specs. Whatever you have.', out: 'Your inputs, as they are' },
  { title: 'Fixed-price quote', body: 'Scope, price and turnaround within one business day.', out: 'Scope, price, timing' },
  { title: 'Model and detail', body: '3D models and 2D drawings to AS 1100 conventions.', out: '3D model and drawing set' },
  { title: 'Markups and revisions', body: 'Reviewed together, every revision tracked.', out: 'Rev A to Rev B' },
  { title: 'Release package', body: 'PDF, DXF, STEP, BoMs and cutting lists, ready for the workshop.', out: 'Released for fabrication' },
];

export const deliverables = [
  { ext: 'PDF', title: 'Drawing set', body: 'GA, assembly, part and weldment sheets with title block and revision table.' },
  { ext: 'DXF', title: 'Profiles', body: 'Clean laser/punch geometry, ready for nesting.' },
  { ext: 'STEP', title: '3D model', body: 'Neutral solid model for your fabricator, machinist or CAD team.' },
  { ext: 'BoM', title: 'Bill of materials', body: 'Item numbers, descriptions, quantities and materials.' },
  { ext: 'CUT', title: 'Cutting list', body: 'Lengths, profiles and quantities for the saw and the workshop.' },
];

export const why = [
  { value: '7+', unit: 'years', title: 'Hands-on experience', body: 'Drawings that make sense on the workshop floor.' },
  { value: 'Fixed', unit: 'price', title: 'Fixed-price quotations', body: 'Scope and price agreed before work starts.' },
  { value: 'AS 1100', unit: '', title: 'Manufacturing-ready documentation', body: 'AS 1100 conventions, or your own standards.' },
  { value: 'Rev B', unit: '', title: 'Collaborative revisions', body: 'Markups reviewed together, every revision tracked.' },
  { value: '1', unit: 'business day', title: 'Quick quotation turnaround', body: 'Your fixed-price quote, back fast.' },
];

export const faqs = [
  { id: 'quote-time', home: true, q: 'How quickly will I receive a quote?', a: 'Within one business day of receiving your brief. The quote sets out a fixed price, the scope and the turnaround time. One business day is the quote promise, not the project delivery time.' },
  { id: 'what-to-send', home: true, q: 'What do I need to send to get started?', a: 'Whatever you have: sketches, photos, legacy drawings, a 3D scan or a technical specification. If something is missing, we will ask during the free first consultation.' },
  { id: 'file-formats', home: true, q: 'What file formats do you deliver?', a: 'A typical release package includes PDF drawings, DXF profiles, STEP models, bills of materials and cutting lists. DWG, SAT and IGES conversions are also available.' },
  { id: 'templates', home: true, q: 'Can you work to our company templates and CAD standards?', a: 'Yes. Outsourced and overflow work is drawn to your title blocks, layer standards and revision control workflows.' },
  { id: 'certification', home: true, q: 'Do you certify designs or provide RPEV sign-off?', a: 'No. Designix provides drafting, 3D modelling, detailing and fabrication coordination. Where statutory certification or structural/mechanical RPEV sign-off is required, we work alongside your nominated registered engineer.' },
  { id: 'revisions', q: 'How are revisions handled?', a: 'Mark-ups and revisions are part of the process: we review together, update the drawings and track every revision before final workshop release.' },
  { id: 'confidentiality', q: 'How do you handle confidential drawings and files?', a: 'Have confidentiality requirements? Discuss them with us before sending files, and we will agree how your documents are handled.' },
];

export const sendUs = [
  { title: 'Sketches', body: 'Hand sketches, marked-up prints, whiteboard photos.' },
  { title: 'Photos', body: 'Of the part, site or equipment, ideally with a tape or scale in shot.' },
  { title: 'Legacy drawings', body: 'Paper drawings, scans and old CAD files.' },
  { title: '3D scans', body: 'Point clouds or meshes for reverse engineering.' },
  { title: 'Specifications', body: 'Requirements, standards, your title block and templates.' },
];

export const serviceOptions = [
  ...services.map((s) => s.title),
  ...packages.map((p) => p.title),
  'Not sure yet',
];
