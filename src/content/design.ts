export const observations = {
  "Street frontage": {
    question: "Where does the residential entrance begin?",
    idea: "A shop needs to be visible from along the footpath. A resident coming home wants a clear turn away from the same footpath. Set the lobby back by one bay and the change in depth can do much of the work of a sign.",
    test: "Follow a delivery from the kerb to the shop at the same hour a child returns home. Mark where a trolley might wait and where a gate opens. Those two small rectangles often tell us whether the entrances are far enough apart.",
  },
  "Residential detail": {
    question: "Can a balcony work as a room?",
    idea: "Start with the plan of a chair, a planter and a person walking past. If the chair blocks the door, an impressive length of balcony still offers very little usable space. A deeper recess concentrates that space where someone can sit.",
    test: "The outer screen changes the view from the street. From inside, test the same screen at seated eye level. A small shift in the spacing of the slats can keep a view of the tree canopy without opening up a direct view from the opposite flat.",
  },
  "Hotel interior": {
    question: "What should a guest see from the door?",
    idea: "The bend of a stair can draw the eye before a guest notices the reception desk. In this study the quieter edge of the lobby is as important as the stair. There is a place to pause while another guest passes through with luggage.",
    test: "Draw a line from the entrance to check-in, then another from the lifts to the exit. Put a suitcase next to each waiting chair. The space left between these lines is a better guide to furniture placement than the empty room.",
  },
  "Temple courtyard": {
    question: "How does the court change on a festival day?",
    idea: "On a quiet morning the court gives a visitor a long view of the carved entrance. During a gathering the same space has to accommodate people waiting, people leaving and families looking for each other.",
    test: "Sketch the return journey first. A shaded place to meet, a route back to footwear storage and a step-free approach all need space near the threshold. Reserve these edges before deciding how much of the centre can hold a gathering.",
  },
  "Institutional facade": {
    question: "Could the corridor become a meeting place?",
    idea: "The brick screen gives the upper level an even texture. At ground level the wall draws back, turning the space between classrooms and the garden into a covered path. An edge wide enough to stop at changes how that path is used.",
    test: "Picture two classes changing rooms in the rain. Keep the straight route clear, then locate a bench, noticeboard or drinking point in the wider bays. A small change in the building line can give those everyday pauses a place of their own.",
  },
  "Residential towers": {
    question: "Which journeys belong together?",
    idea: "Seen from above, a pair of towers might look like a single address. On the ground there are at least three destinations. The clubhouse attracts visitors, each lobby serves residents and the service entrance receives deliveries.",
    test: "Trace the walk from each lobby to the shared garden. Count crossings of the driveway and check where a parked car could conceal a pedestrian. Moving an entrance can do more for that walk than adding another footpath.",
  },
  "Corner office": {
    question: "How can a large floor plate meet a small street?",
    idea: "The repeated bays reduce a long elevation to the scale of individual windows. At the corner the pattern stops. That break opens a view towards the reception desk and provides a sheltered space between pavement and lobby.",
    test: "Test the building with a single tenant and with two smaller offices. In each plan, mark the routes from the lift to reception, the location of a meeting room and the line where a partition would meet a window. The rhythm outside needs to make sense inside.",
  },
  "Neighbourhood clinic": {
    question: "How close should waiting seats be to the desk?",
    idea: "A patient arriving for the first time should be able to locate reception immediately. Someone already seated should have a view other than the next conversation at the desk. The long garden window gives the chairs a second focus.",
    test: "Plan for a companion and a mobility aid alongside a seat. Then follow a patient from the door to the desk and on to a consultation room. Notice where that route crosses the queue or exposes a screen at reception.",
  },
  "Hospital arrival": {
    question: "Where can a car stop without delaying the next arrival?",
    idea: "The roof draws a clear line between the public driveway and the protected walk to the main entrance. What matters underneath it is the moment when a passenger is out of the car and the driver needs to move on.",
    test: "Map the everyday visitor drop-off separately from emergency and service arrivals. Walk the plan with the people who manage the entrance. Where do they bring a wheelchair from, and where can a family wait under cover while the car is parked?",
  },
} as const;

export const briefs = {
  Commercial: {
    title: "Plan for a change of tenant",
    text: "Mark which parts of the floor a tenant can change and which must stay accessible to everyone. Test two smaller tenancies against one large floor before fixing the core.",
    bring:
      "An occupancy estimate, delivery pattern and likely fit-out requirements",
    related: "Electrical Design",
  },
  Healthcare: {
    title: "Give conversations some privacy",
    text: "Place the queue, desk and waiting seats on the same plan. Test what a seated visitor might see on a screen and how a practitioner reaches the next room.",
    bring:
      "A list of consultations, equipment and typical appointment overlaps",
    related: "Mechanical Design",
  },
  Hospitals: {
    title: "Start at the site boundary",
    text: "Use separate drawings for public arrivals, staff movement and supplies. Review the points where they meet with the hospital team, including how those routes might change during a future expansion.",
    bring: "A departmental brief, movement priorities and expansion plans",
    related: "Structural Engineering",
  },
  "Mixed Use": {
    title: "Draw the building twice",
    text: "Make one ground-floor plan for a busy trading hour and another for late evening. Shutters, gates, lighting and deliveries can change the route residents use to reach home.",
    bring:
      "The mix of uses, operating hours and access needs for each occupier",
    related: "Plumbing Design",
  },
  Housing: {
    title: "Look out from inside the room",
    text: "Check each window against the next balcony and the building opposite. Mark the position of a bed or dining table before deciding where a door should open.",
    bring: "Household sizes, a preferred mix of homes and shared amenities",
    related: "Structural Design",
  },
  Temples: {
    title: "Plan for two scales of gathering",
    text: "Trace the sequence of arrival, footwear storage, worship and departure with the community. Revisit the same sequence for a festival and identify the shaded spaces where a queue can wait.",
    bring:
      "The sequence of rituals, event calendar and expected congregation sizes",
    related: "Master Planning",
  },
  Hotels: {
    title: "Follow a room through the day",
    text: "Overlay a guest’s route with a housekeeping round. The place where the trolley waits, how linen arrives and how luggage enters the lift can change an entire corridor plan.",
    bring: "A room mix, guest facilities and housekeeping routines",
    related: "Mechanical Design",
  },
  Institutions: {
    title: "Test the interval between classes",
    text: "Map the busiest changeover on a wet day. Covered paths need enough space for people moving in both directions and those stopping to talk, check a notice or wait outside a room.",
    bring: "A typical timetable, group sizes and longer-term growth plans",
    related: "Master Planning",
  },
} as const;

export const disciplines = {
  "Master Planning": {
    study: "Residential towers",
    question: "How should the site grow?",
    example:
      "Compare a single build with a phased plan. If a second block is added later, its construction route could cross the garden or close an entrance that the first occupants already use. Drawing the final layout and the first phase side by side exposes these conflicts.",
    bring: "Site survey or boundary sketch, intended uses and likely phases",
    review:
      "Access options, open space and the order in which the site can develop",
    related: "Architectural Design",
  },
  "Architectural Design": {
    study: "Street frontage",
    question: "What shapes the first floor plan?",
    example:
      "Take a corner site with shops below and homes above. The most visible corner might suit a shop, but it may also be the easiest place for a resident to arrive. Compare both plans against daylight, street noise, stairs and the space a delivery takes up.",
    bring: "Plot dimensions, surroundings, room list and daily routines",
    review:
      "Room relationships, access, orientation and the shape of the building",
    related: "Structural Design",
  },
  "Interior Design": {
    study: "Hotel interior",
    question: "What makes a room work at full occupancy?",
    example:
      "In a hotel lobby, place the seats and the luggage first. Then trace a visitor’s route to the desk and the lift. This exercise reveals where to widen a passage, turn a chair or move a floor socket before selecting stone or timber.",
    bring: "Existing plan, photographs, furniture to retain and a budget range",
    review: "Furniture layouts, joinery, materials, lighting and finishes",
    related: "Electrical Design",
  },
  "Structural Design": {
    study: "Corner office",
    question: "Where can a column go?",
    example:
      "An office can accommodate a regular column grid more easily than a ground-floor entrance. Overlay typical floors on the lobby and parking plan. Compare which arrangements keep access clear and how the alternatives affect spans and ceiling space.",
    bring:
      "Current architectural drawings, intended room uses and available site data",
    review:
      "Support locations, floor systems and coordination with circulation",
    related: "Structural Engineering",
  },
  "Structural Engineering": {
    study: "Institutional facade",
    question: "How does a change travel through the building?",
    example:
      "A deeper canopy changes more than the line of shade on a drawing. Its weight and the way it meets the main frame need review. An engineer traces these effects through the connections and supports, and identifies which assumptions still need site information.",
    bring:
      "Drawings, available ground investigation records and planned changes in use",
    review:
      "Analysis assumptions, structural details and the information needed for review",
    related: "Structural Design",
  },
  "Electrical Design": {
    study: "Neighbourhood clinic",
    question: "Where will equipment actually sit?",
    example:
      "Place a workstation on a plan and add the devices that serve it. A desk that turns to face an arriving patient can leave its outlets across a walkway. Coordinate the furniture, lights, controls and equipment before the finishes are fixed.",
    bring:
      "Equipment list, hours of use, furniture layout and backup power needs",
    review: "Outlet locations, lighting zones, distribution and future access",
    related: "Interior Design",
  },
  "Mechanical Design": {
    study: "Hospital arrival",
    question: "Where will the air systems fit?",
    example:
      "The ceiling plan can look generous until it is drawn in section. Compare the depth of beams with the routes for air distribution, lights and other services. Check how someone would reach an item that needs periodic attention.",
    bring:
      "Occupancy by room, operating hours, equipment and available ceiling heights",
    review:
      "Ventilation needs, equipment space, distribution routes and maintenance access",
    related: "Electrical Design",
  },
  "Plumbing Design": {
    study: "Residential detail",
    question: "How do wet rooms line up?",
    example:
      "Stack the apartment plans over the shared floor below. An efficient bathroom position upstairs may place a pipe route through the middle of the entrance ceiling. Test the route down to its destination and leave space for inspection.",
    bring:
      "Floor plans, fixture list and available water and drainage information",
    review: "Wet areas, service shafts, drainage routes and access points",
    related: "Architectural Design",
  },
} as const;

export const serviceQuestions = {
  "Master Planning": [
    [
      "Can part of the site open before the rest?",
      "Draw the first phase as a place in its own right. Mark how people reach its entrance, where deliveries stop and which ground must stay available for later work."
    ],
    [
      "What if our room list changes?",
      "Group uses by their need for daylight, access and outdoor space. Comparing the groups lets the plan accommodate a change in numbers before individual rooms are fixed."
    ]
  ],
  "Architectural Design": [
    [
      "Can a plan be reviewed before the facade is decided?",
      "Yes. Read a plan with a section through the main rooms. The two drawings show whether an opening can admit light, offer privacy and give the room a useful view."
    ],
    [
      "Which neighbouring details matter?",
      "Bring photographs looking out from the plot as well as towards it. An overlooking balcony or a shaded lane can influence which side of a room should open."
    ]
  ],
  "Interior Design": [
    [
      "Should we choose finishes before furniture?",
      "Start with the items that must fit, including their door swings and the space to pass them. Material samples can then be compared under the light those positions receive."
    ],
    [
      "How do built-in units affect services?",
      "Mark sockets, lighting controls and inspection panels on the joinery elevation. A full-height cupboard changes which parts of the wall can be reached."
    ]
  ],
  "Structural Design": [
    [
      "When should we discuss a column grid?",
      "Compare possible grids while room arrangements and parking layouts can still change. A column that works upstairs might interrupt a turning space below."
    ],
    [
      "What happens if we want a larger opening?",
      "Show its position in plan and section. The team can discuss how the opening changes the surrounding supports and what further study is needed."
    ]
  ],
  "Structural Engineering": [
    [
      "What information helps when considering an alteration?",
      "Gather available structural drawings, survey records and photographs of the affected area. An engineer can identify what additional investigation the proposal requires."
    ],
    [
      "How is a revised architectural detail reviewed?",
      "Trace the changed element back to its connections and supports. A change in projection or material may alter the assumptions used in an earlier review."
    ]
  ],
  "Electrical Design": [
    [
      "How early do we need an equipment list?",
      "Start with equipment positions and how often each item runs. Mark anything likely to move, so outlet locations can be reviewed with the layout."
    ],
    [
      "Can lighting change between daytime and evening use?",
      "Describe those two routines room by room. The designer can compare control groups and switch positions with the route people take through the building."
    ]
  ],
  "Mechanical Design": [
    [
      "Why review the ceiling in section?",
      "A plan can place a grille neatly between lights while hiding a conflict above them. A section shows the depth available where a duct crosses the structure."
    ],
    [
      "Where should maintenance space appear?",
      "Show access panels, the furniture below and the route to equipment together. Changes are easier while ceiling lines and room layouts are still open."
    ]
  ],
  "Plumbing Design": [
    [
      "Do bathrooms need to sit directly above each other?",
      "Stacking is one option to review. Where rooms move between floors, trace the route through the intervening ceiling and check where inspection access would fall."
    ],
    [
      "When should roof drainage enter the discussion?",
      "Review the roof and site plans together. Follow water from each collecting surface to the ground, paying particular attention to entrances and shared walks."
    ]
  ]
} as const;

export const sectorPlanning = {
  "Commercial": {
    "question": "Who needs access when a tenant is closed?",
    "priorities": "Draw the route from the street to the lift, shared toilets and maintenance rooms. A tenancy line can move between floors while these shared destinations stay accessible.",
    "coordination": "Separate tenant fit-out decisions from shared systems. Mark the distribution routes and review which components need access outside trading hours."
  },
  "Healthcare": {
    "question": "What happens between two overlapping appointments?",
    "priorities": "Allow for a patient checking in, someone waiting with a companion and a private conversation at the desk. Place chairs and consultation doors on the plan before comparing waiting-room sizes.",
    "coordination": "Review ventilation, lighting and equipment positions with the people who use each room. A change in the orientation of an examination couch can affect several drawings."
  },
  "Hospitals": {
    "question": "Which departments need a short connection?",
    "priorities": "Ask each department to describe a frequent journey, including what travels with the person. Compare the strongest relationships before arranging the departments around a corridor.",
    "coordination": "Reserve service routes and plant access alongside the clinical brief. Show how an extension could connect while occupied departments keep their own entrances."
  },
  "Mixed Use": {
    "question": "Who arrives after the shops close?",
    "priorities": "Draw the ground floor once during trading hours and once with shutters down. Locate the residential bell, delivery point and waste collection on both versions.",
    "coordination": "Review ventilation outlets, loading areas and drainage with the rooms above. Give each occupier a practical way to reach shared systems without entering a private lobby."
  },
  "Housing": {
    "question": "Where can everyday activities spill outside?",
    "priorities": "Place a chair beside the balcony door and walk from the kitchen to the shared garden. Compare the route for a child, a visitor and a resident bringing home groceries.",
    "coordination": "Line up wet rooms and service shafts across the apartment mix. Check their positions again at the ground floor, where parking and pedestrian entrances change the layout."
  },
  "Temples": {
    "question": "Where can families regroup after a gathering?",
    "priorities": "Set aside shaded edges for meeting, footwear and waiting. Ask the people organising events to trace arrival and departure at both ordinary and festival times.",
    "coordination": "Review lighting, power for gatherings and drainage around stone thresholds with the architectural layout. Keep inspection points accessible when the court is occupied."
  },
  "Hotels": {
    "question": "What crosses the guest route at changeover?",
    "priorities": "Draw a morning with guests checking out, luggage waiting and staff servicing rooms. Test the lift lobby and the route between housekeeping and guest floors together.",
    "coordination": "Coordinate room services with the headboard, bathroom and corridor ceiling. Review how maintenance can reach equipment while adjacent rooms are occupied."
  },
  "Institutions": {
    "question": "Where do two classes pass on a wet day?",
    "priorities": "Read the timetable beside the campus plan. Locate covered places to wait, drinking points and benches outside the main line of movement.",
    "coordination": "Compare the structural bays and drainage edges along the covered walks. Keep the connections between teaching blocks in the phasing plan for future buildings."
  }
} as const;
