/**
 * The Chronicle Express — Dummy Editorial Data Store
 * Lightweight in-memory content powering home, section pages, search, and article reader.
 */
window.CHRONICLE_DATA = {
  breakingNews: [
    {
      id: "ind-101",
      text: "Cabinet approves National Clean Grid Corridor spanning 11 states with ₹42,000 crore outlay"
    },
    {
      id: "biz-201",
      text: "RBI holds repo rate steady at 6.25% while raising FY27 urban services growth forecast"
    },
    {
      id: "exp-301",
      text: "Explained: How the new Digital Public Infrastructure framework speeds up municipal permits"
    },
    {
      id: "opn-401",
      text: "Editorial: Why tier-2 cities need dedicated metro feeder networks before highway expansions"
    }
  ],

  markets: [
    { name: "SENSEX", value: "81,420.35", change: "+0.64%", direction: "up" },
    { name: "NIFTY 50", value: "24,685.10", change: "+0.58%", direction: "up" },
    { name: "INR / USD", value: "84.12", change: "-0.08%", direction: "down" },
    { name: "10Y G-SEC", value: "6.78%", change: "-0.02%", direction: "down" }
  ],

  articles: [
    {
      id: "ind-101",
      title: "Cabinet Clears ₹42,000 Crore Clean Grid Corridor Across 11 States",
      deck: "The high-capacity transmission spine aims to evacuate 38 GW of solar and wind power from western and southern clusters into industrial belts.",
      category: "india",
      subtopic: "Policy",
      author: "Aarav Deshmukh",
      role: "National Infrastructure Bureau",
      date: "Dec 15, 2026",
      readTime: "4 min read",
      featured: true,
      mostReadRank: 1,
      palette: ["#1e293b", "#c8102e"],
      takeaways: [
        "11 states linked via 4,800 circuit kilometres of high-voltage transmission lines.",
        "Grid balancing batteries will absorb daytime solar peaks across industrial corridors.",
        "First phase commissioning is targeted for Q4 2028."
      ],
      body: [
        "NEW DELHI — In a major push to prevent renewable energy curtailment, the Union Cabinet on Tuesday cleared a ₹42,000 crore Clean Grid Corridor designed to move surplus solar and wind generation across 11 states without overloading regional substations.",
        "Energy planners say generation capacity in Rajasthan, Gujarat, and Tamil Nadu has grown faster than interstate transmission lines, forcing grid operators to throttle clean power during peak afternoon hours.",
        "Under the newly approved plan, state utilities will integrate automated forecasting relays with grid-scale battery hubs. Officials noted that industrial estates in Maharashtra, Karnataka, and Uttar Pradesh will receive priority green-power open access once phase one comes online.",
        "Independent power analysts welcomed the timeline but cautioned that right-of-way clearances and transformer supply chains remain critical bottlenecks over the next 24 months."
      ]
    },
    {
      id: "ind-102",
      title: "Railways Rolls Out Dynamic Peak-Hour Pricing on 18 Intercity Corridors",
      deck: "Commuter passes remain shielded while last-minute executive bookings will adjust based on coach occupancy.",
      category: "india",
      subtopic: "Transport",
      author: "Meera Krishnan",
      role: "Transport Correspondent",
      date: "Dec 15, 2026",
      readTime: "3 min read",
      featured: false,
      mostReadRank: 4,
      palette: ["#0f172a", "#0284c7"],
      takeaways: [
        "Monthly season tickets see zero fare changes.",
        "Off-peak mid-day departures receive a 15% automated discount.",
        "Pilot covers Mumbai-Pune, Delhi-Jaipur, and Bengaluru-Mysuru routes."
      ],
      body: [
        "MUMBAI — Intercity rail travellers on 18 busy corridors will soon see off-peak fare discounts alongside modest peak-hour surges under a pilot announced by the Railway Board.",
        "Officials emphasised that suburban season passes and unreserved second-class fares will remain untouched. Instead, the dynamic band applies strictly to chair-car and executive classes booked within 48 hours of departure.",
        "Transport economists point out that mid-day trains frequently run at 55% occupancy while morning and evening departures sell out weeks ahead. Nudging flexible travellers toward afternoon slots could free up thousands of peak seats daily."
      ]
    },
    {
      id: "ind-103",
      title: "Eight Coastal Cities Launch Early Flood-Warning Sensor Networks",
      deck: "Real-time drainage telemetry will feed directly into ward-level disaster response rooms ahead of monsoon 2027.",
      category: "india",
      subtopic: "Cities",
      author: "Rohan Chatterjee",
      role: "Urban Affairs Desk",
      date: "Dec 14, 2026",
      readTime: "5 min read",
      featured: false,
      palette: ["#134e4a", "#0d9488"],
      takeaways: [
        "1,400 ultrasonic water-level sensors installed across storm-water drains.",
        "Public traffic alerts trigger automatically when underpasses cross 25 cm depth.",
        "Jointly funded by municipal bonds and state resilience grants."
      ],
      body: [
        "CHENNAI — Civic authorities in eight coastal cities have completed the first phase of an interconnected flood-telemetry grid that tracks storm-water surge minute by minute.",
        "Rather than relying on manual helpline calls during heavy downpours, ward engineers will receive automated threshold warnings whenever low-lying culverts approach overflow capacity.",
        "Urban hydrologists note that telemetry works best when paired with regular desilting audits and permeable street paving, urging municipalities to publish real-time sensor dashboards to citizens."
      ]
    },
    {
      id: "ind-104",
      title: "Higher Education Council Finalises Credit-Transfer Rules for Vocational Tracks",
      deck: "Students switching between polytechnic diplomas and degree universities can now carry verified semester credits.",
      category: "india",
      subtopic: "Education",
      author: "Nandini Rao",
      role: "Education Editor",
      date: "Dec 13, 2026",
      readTime: "4 min read",
      featured: false,
      palette: ["#312e81", "#6366f1"],
      takeaways: [
        "Unified Academic Credit Ledger links 420 universities and state technical boards.",
        "Apprenticeship hours count toward up to 25% of final-year credits.",
        "Rollout begins with the July 2027 admission cycle."
      ],
      body: [
        "NEW DELHI — Bridging a long-standing divide between hands-on diplomas and university degrees, the Higher Education Council has notified national credit-transfer standards for technical and vocational learners.",
        "Under the framework, students who complete accredited lab modules or industry apprenticeships can bank their credits digitally and resume degree programmes without repeating foundational coursework."
      ]
    },
    {
      id: "biz-201",
      title: "RBI Holds Repo Rate at 6.25%, Signals Confidence in Services Momentum",
      deck: "Monetary Policy Committee maintains neutral stance as food inflation moderates across northern mandis.",
      category: "business",
      subtopic: "Policy",
      author: "Siddharth Verma",
      role: "Economy & Banking Editor",
      date: "Dec 15, 2026",
      readTime: "4 min read",
      featured: true,
      mostReadRank: 2,
      palette: ["#1e293b", "#b45309"],
      takeaways: [
        "Repo rate unchanged at 6.25% by a 5-1 MPC vote.",
        "FY27 GDP projection nudged upward to 6.9% on urban services demand.",
        "Banks urged to speed up MSME digital invoice financing."
      ],
      body: [
        "MUMBAI — The Reserve Bank of India's Monetary Policy Committee voted 5-1 to keep the benchmark repo rate steady at 6.25%, citing steadier vegetable arrivals and resilient domestic credit growth.",
        "In its policy statement, the central bank highlighted strong capital expenditure by logistics and manufacturing firms alongside healthy bank balance sheets. Market indices rallied modestly following the governor's remarks on liquidity comfort.",
        "Economists now expect any potential rate easing cycle to remain gradual and data-dependent as global commodity prices fluctuate."
      ]
    },
    {
      id: "biz-202",
      title: "Domestic Semiconductor Packaging Plant Begins Trial Wafers in Sanand",
      deck: "First commercial automotive and power-management chip lots slated for export by mid-2027.",
      category: "business",
      subtopic: "Tech",
      author: "Ananya Kapoor",
      role: "Industry & Tech Reporter",
      date: "Dec 14, 2026",
      readTime: "5 min read",
      featured: false,
      mostReadRank: 5,
      palette: ["#1f2937", "#2563eb"],
      takeaways: [
        "Facility focuses on OSAT testing and wire-bond packaging.",
        "Creates 2,800 specialised engineering and cleanroom technician roles.",
        "Local chemical suppliers certified for ultra-pure water and gases."
      ],
      body: [
        "AHMEDABAD — Trial wafer dicing and packaging runs have commenced at the new Outsourced Semiconductor Assembly and Test facility in Sanand, marking a tangible milestone for domestic electronics supply chains.",
        "Company executives said early batches target electric two-wheeler controllers and smart-meter microcontrollers before scaling up to automotive-grade modules."
      ]
    },
    {
      id: "biz-203",
      title: "Mid-Cap Logistics Firms Bet on Cold-Chain Hubs Along Dedicated Freight Routes",
      deck: "Horticulture exporters and pharma shippers drive double-digit demand for temperature-controlled warehousing.",
      category: "business",
      subtopic: "Markets",
      author: "Vikramaditya Sen",
      role: "Markets Bureau",
      date: "Dec 13, 2026",
      readTime: "3 min read",
      featured: false,
      palette: ["#064e3b", "#10b981"],
      takeaways: [
        "Cold-storage capacity near freight junctions up 28% year-on-year.",
        "Solar-hybrid refrigeration cuts warehouse power bills by a third.",
        "Regional dairy cooperatives join shared pallet pools."
      ],
      body: [
        "PUNE — Listed mid-cap logistics operators are earmarking fresh capital for automated cold-chain parks situated within 15 kilometres of Dedicated Freight Corridor interchanges.",
        "Industry trackers note that reducing farm-to-port spoilage by even four percentage points dramatically improves export margins for grapes, marine products, and vaccines."
      ]
    },
    {
      id: "exp-301",
      title: "Explained: How Digital Public Infrastructure Cuts Municipal Permit Delays",
      deck: "What changes when building approvals, property tax records, and utility clearances share one verifiable API layer?",
      category: "explained",
      subtopic: "Governance",
      author: "Priya Nair",
      role: "Explained Desk",
      date: "Dec 15, 2026",
      readTime: "6 min read",
      featured: true,
      mostReadRank: 3,
      palette: ["#3b0764", "#c8102e"],
      takeaways: [
        "Single-window workflows eliminate duplicate physical notarisation.",
        "Automated rule engines validate setback and floor-area ratios in minutes.",
        "Audit trails make file movement timestamps visible to applicants."
      ],
      body: [
        "Why does obtaining a small commercial renovation permit take weeks in one city and 48 hours in another? The answer increasingly lies in whether municipal departments share open, standardised data rails—often called Digital Public Infrastructure (DPI).",
        "In traditional workflows, an applicant submits the same land deed, identity proof, and architectural drawing separately to water, fire, and town-planning offices. Each desk re-verifies the paperwork manually.",
        "Under the new DPI model, architectural CAD files are checked automatically against local zoning bylaws, while land titles are fetched via consent-based tokens from state registries. Human inspectors focus strictly on edge cases and site safety.",
        "Privacy researchers emphasise that transparency must work both ways: citizen dashboards should display exactly which official holds a pending file and why, while strictly limiting data access to the permit's scope."
      ]
    },
    {
      id: "exp-302",
      title: "Explained: Why Grid-Scale Batteries Are Replacing Peaker Diesel Generators",
      deck: "Falling lithium-iron-phosphate cell costs are reshaping how Indian utilities manage evening air-conditioning spikes.",
      category: "explained",
      subtopic: "Science",
      author: "Karan Malhotra",
      role: "Climate & Energy Desk",
      date: "Dec 14, 2026",
      readTime: "5 min read",
      featured: false,
      palette: ["#1e1b4b", "#d97706"],
      takeaways: [
        "4-hour battery tenders now clear below legacy peak-power tariff benchmarks.",
        "Millisecond response helps stabilise grid frequency during cloud cover.",
        "Pumped hydro and batteries serve complementary evening durations."
      ],
      body: [
        "Between 6 PM and 10 PM, solar panels go dark just as households switch on lights, appliances, and cooling units. Historically, power utilities met this steep evening ramp with expensive spot purchases or fossil-fuel peaking plants.",
        "Recent utility auctions show four-hour Lithium-Iron-Phosphate (LFP) battery banks charging on cheap afternoon solar and discharging at dusk at competitive tariffs, transforming peak power economics."
      ]
    },
    {
      id: "exp-303",
      title: "Explained: What Urban Heat Islands Mean for Street Design in 2027",
      deck: "From reflective cool-roof coatings to shaded bus bays, planners rethink asphalt-heavy intersections.",
      category: "explained",
      subtopic: "Environment",
      author: "Devika Menon",
      role: "Science & Cities Desk",
      date: "Dec 12, 2026",
      readTime: "4 min read",
      featured: false,
      palette: ["#7c2d12", "#ea580c"],
      takeaways: [
        "Dark asphalt absorbs up to 90% of incoming solar radiation.",
        "Continuous tree canopies lower pedestrian-level heat stress by 3–5°C.",
        "Ward heat action plans now tie worker break hours to wet-bulb readings."
      ],
      body: [
        "Satellite thermal maps consistently show dense commercial districts running four to six degrees hotter at night than surrounding rural belts—a phenomenon known as the urban heat island effect.",
        "Replacing heat-trapping dark roofs with high-albedo coatings and restoring street-level shade corridors are emerging as low-cost municipal priorities."
      ]
    },
    {
      id: "opn-401",
      title: "Editorial: Build the Metro Feeder Before the Next Ring Road",
      deck: "Mass transit only transforms urban commutes when the last two kilometres feel safe, predictable, and walkable.",
      category: "opinion",
      subtopic: "Editorial",
      author: "The Editorial Board",
      role: "The Chronicle Express",
      date: "Dec 15, 2026",
      readTime: "4 min read",
      featured: true,
      palette: ["#18181b", "#c8102e"],
      takeaways: [
        "Ridership stalls where station approaches lack continuous footpaths.",
        "Unified smart cards should cover metro, city buses, and e-rickshaw feeders.",
        "Ring roads without transit corridors quickly fill with induced private traffic."
      ],
      body: [
        "Across India's fast-growing tier-2 cities, elevated metro pillars are rising with impressive speed. Yet in city after city, initial ridership projections stumble against a mundane obstacle: getting to the station.",
        "When commuters face broken pavements, unlit crossings, and unpredictable auto fares for a 1.5-kilometre hop, they revert to two-wheelers or cars. A world-class rail line cannot thrive as an island.",
        "Municipal budgets must treat shaded walkways, cycle docks, and timed electric feeder buses as integral parts of transit construction—not afterthoughts tacked on years after inauguration."
      ]
    },
    {
      id: "opn-402",
      title: "Column: Public Libraries Are Quietly Becoming India's Best Civic Tech Hubs",
      deck: "With reliable Wi-Fi and peer study groups, neighbourhood reading rooms are bridging the digital divide.",
      category: "opinion",
      subtopic: "Columns",
      author: "Dr. Farah Siddiqui",
      role: "Guest Columnist",
      date: "Dec 13, 2026",
      readTime: "5 min read",
      featured: false,
      palette: ["#27272a", "#9333ea"],
      takeaways: [
        "Quiet study infrastructure matters deeply for first-generation learners.",
        "District libraries double as digital literacy clinics for senior citizens.",
        "Modest annual book-and-bandwidth grants yield outsized social returns."
      ],
      body: [
        "Step into a renovated district library on a weekday afternoon and the silence is deceptive. Alongside civil-service aspirants are freelancers, retired teachers, and high-schoolers sharing a cool room and steady broadband.",
        "In an era obsessed with private apps, revitalised physical commons remind us that accessible public space remains the bedrock of equal opportunity."
      ]
    },
    {
      id: "opn-403",
      title: "Perspective: Why Local Sports Leagues Need Transparent Youth Academies",
      deck: "Structured district calendars and sports medicine access matter more than one-off stadium spectacles.",
      category: "opinion",
      subtopic: "Perspective",
      author: "Arjun Rathore",
      role: "Sports Columnist",
      date: "Dec 12, 2026",
      readTime: "4 min read",
      featured: false,
      palette: ["#1e293b", "#16a34a"],
      takeaways: [
        "District-level age verification builds trust among school athletes.",
        "Shared physiotherapy hubs prevent early burnout in teenage pacers and sprinters.",
        "Consistent 9-month school league fixtures widen the talent funnel."
      ],
      body: [
        "Every four years, national debates erupt over medal tallies and infrastructure. Yet genuine sporting depth is forged quietly on Tuesday afternoons in district school leagues.",
        "Giving young athletes predictable match calendars, basic nutrition guidance, and accredited coaching pathways delivers lasting results far beyond headline tournaments."
      ]
    }
  ],

  polls: {
    defaultQuestion: "Which urban priority should your city fund first in 2027?",
    options: [
      { id: "opt-1", label: "Electric feeder buses & shaded footpaths", votes: 412 },
      { id: "opt-2", label: "Storm-water drainage & flood sensors", votes: 348 },
      { id: "opt-3", label: "Neighbourhood public libraries & clinics", votes: 215 }
    ]
  }
};
