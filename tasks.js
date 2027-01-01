const WORLD_DATA = {
  "phases": [
    {
      "name": "Phase 1 – World creation and preparation",
      "description": "Establish the world and decide where your civilisation will begin.",
      "tasks": [
        "Create your new survival world.",
        "Explore the surrounding area.",
        "Choose a suitable location for your starter base.",
        "Locate a nearby village if possible.",
        "Identify useful biomes, rivers, mountains and forests.",
        "Collect basic survival resources.",
        "Build a temporary shelter.",
        "Set up a bed and basic storage.",
        "Gather iron, coal, copper and other early resources.",
        "Establish a reliable food supply.",
        "Mark interesting locations with waypoints.",
        "Create a basic mine.",
        "Collect your first diamonds.",
        "Set up an enchanting area."
      ]
    },
    {
      "name": "Phase 2 – Your first settlement",
      "description": "Create a permanent home and a small workshop.",
      "tasks": [
        "Build a permanent starter house.",
        "Build a dedicated Create workshop.",
        "Build an organised storage room.",
        "Create a basic furnace and smelting area.",
        "Build a small food farm.",
        "Build a livestock enclosure.",
        "Establish a tree farm area.",
        "Build paths connecting your buildings.",
        "Create a small marketplace or village centre.",
        "Build a watchtower or landmark.",
        "Decorate the surrounding landscape.",
        "Set up a dedicated materials storage area.",
        "Build a proper mine entrance.",
        "Build your first water wheel.",
        "Produce your first rotational power."
      ]
    },
    {
      "name": "Phase 3 – Early Create engineering",
      "description": "Learn the machinery and automate basic materials.",
      "tasks": [
        "Build a mechanical press.",
        "Build a mechanical mixer.",
        "Build a mechanical saw.",
        "Build a mechanical drill.",
        "Build a mechanical crafter.",
        "Build a basic belt transportation system.",
        "Automate Andesite Alloy production.",
        "Automate wood processing.",
        "Build a cobblestone generator.",
        "Automate gravel and sand production.",
        "Build an automatic wheat farm.",
        "Build an automatic carrot or potato farm.",
        "Automate basic stone production.",
        "Build a simple item sorting system.",
        "Build a small automated workshop.",
        "Create your first mechanical contraption."
      ]
    },
    {
      "name": "Phase 4 – First proper factories",
      "description": "Move from individual machines to organised production facilities.",
      "tasks": [
        "Choose a location for your first industrial district.",
        "Build a dedicated Andesite Alloy factory.",
        "Build a brass production factory.",
        "Automate precision mechanism production.",
        "Build an iron processing facility.",
        "Create an automated gold processing line.",
        "Build a copper processing line.",
        "Create a bulk wood processing facility.",
        "Build a charcoal production facility.",
        "Create a food processing factory.",
        "Build a stone and building materials factory.",
        "Create a central factory warehouse.",
        "Connect factories using belts and item transport.",
        "Create loading and unloading areas.",
        "Build proper factory exteriors and interiors.",
        "Establish a reliable factory power supply."
      ]
    },
    {
      "name": "Phase 5 – Railway development",
      "description": "Use Steam 'n' Rails to connect your growing industrial operations.",
      "tasks": [
        "Build your first railway station.",
        "Construct your first locomotive.",
        "Build your first passenger train.",
        "Create your first freight train.",
        "Connect your base to your industrial district.",
        "Construct a railway bridge.",
        "Build a railway tunnel.",
        "Create a train maintenance depot.",
        "Build a freight loading station.",
        "Create a dedicated passenger station.",
        "Experiment with train schedules.",
        "Automate deliveries between two factories.",
        "Build a railway signal system.",
        "Create a railway crossing.",
        "Establish a route to a distant biome.",
        "Build a central railway terminal.",
        "Create a map of your railway network."
      ]
    },
    {
      "name": "Phase 6 – Advanced engineering and electricity",
      "description": "Expand your engineering capabilities with your Create addons.",
      "tasks": [
        "Experiment with electric motors.",
        "Build an electrical generator.",
        "Create an electrical power station.",
        "Establish an electrical distribution network.",
        "Build an electrically powered factory.",
        "Create an advanced mechanical workshop.",
        "Build an automated component assembly line.",
        "Experiment with mechanical arms.",
        "Build an automated crafting facility.",
        "Create a multi-stage production line.",
        "Build an advanced item distribution system.",
        "Experiment with different power generation methods.",
        "Create a research and development building.",
        "Build an industrial control room.",
        "Create a large-scale automated storage system."
      ]
    },
    {
      "name": "Phase 7 – Exploration and new settlements",
      "description": "Expand your civilisation into the surrounding world.",
      "tasks": [
        "Explore at least five different biomes.",
        "Find a location for a second settlement.",
        "Establish a mining outpost.",
        "Build a remote mining facility.",
        "Construct a railway to your mining outpost.",
        "Build a second industrial town.",
        "Establish a farming settlement.",
        "Build a harbour or riverside port.",
        "Find and renovate an abandoned village.",
        "Build a trading post.",
        "Establish a resource collection outpost.",
        "Create a railway connecting your settlements.",
        "Build roads between nearby locations.",
        "Explore a Roguelike Dungeon.",
        "Establish a remote expedition base.",
        "Create a network of Waystones between important settlements."
      ]
    },
    {
      "name": "Phase 8 – Large-scale industrialisation",
      "description": "Turn separate factories into a functioning industrial economy.",
      "tasks": [
        "Build a large-scale iron production complex.",
        "Build a brass manufacturing complex.",
        "Create a mass-production component factory.",
        "Build a food processing facility.",
        "Create an industrial logging operation.",
        "Build an automated mining and ore processing complex.",
        "Establish a fuel production facility.",
        "Create a central logistics warehouse.",
        "Build an automated train cargo network.",
        "Connect every major factory to the logistics network.",
        "Create separate production and residential districts.",
        "Build an industrial power station.",
        "Create a large industrial storage facility.",
        "Build a central distribution centre.",
        "Create a complete automated supply chain.",
        "Ensure every major production facility has transport access."
      ]
    },
    {
      "name": "Phase 9 – City development and infrastructure",
      "description": "Give your civilisation the appearance and functionality of a real place.",
      "tasks": [
        "Build a large central industrial city.",
        "Construct a city hall or administration building.",
        "Build a residential district.",
        "Build a commercial district.",
        "Create a large marketplace.",
        "Build a central train station.",
        "Build a road transport network.",
        "Construct a large railway yard.",
        "Build bridges across major rivers.",
        "Create a proper road network.",
        "Build a hospital or medical building.",
        "Build a school or research institution.",
        "Create parks and public spaces.",
        "Build a power distribution facility.",
        "Construct a water supply facility.",
        "Create a city-wide lighting network.",
        "Build warehouses and commercial buildings.",
        "Decorate streets with signs, lamps and details."
      ]
    },
    {
      "name": "Phase 10 – Mega projects",
      "description": "Take on your biggest and most ambitious engineering projects.",
      "tasks": [
        "Build a gigantic underground factory.",
        "Construct a massive automated power station.",
        "Build an enormous railway terminal.",
        "Create a world-spanning freight railway network.",
        "Build a huge industrial shipyard.",
        "Construct a massive automated storage complex.",
        "Build an enormous manufacturing plant.",
        "Create a fully functioning industrial harbour.",
        "Build a mountain railway.",
        "Construct a giant suspension bridge.",
        "Build an automated farm complex.",
        "Create a central logistics hub.",
        "Build an industrial city in another biome.",
        "Construct a passenger railway network.",
        "Build an engineering exhibition or museum.",
        "Create a complete world map of your civilisation."
      ]
    },
    {
      "name": "Phase 11 – World completion and ongoing projects",
      "description": "Polish your world and keep expanding indefinitely.",
      "tasks": [
        "Ensure all major resources have automated production.",
        "Ensure factories are connected to your transport network.",
        "Finish decorating unfinished buildings.",
        "Improve the efficiency of existing factories.",
        "Upgrade outdated machinery.",
        "Expand your railway network into unexplored areas.",
        "Create backup power supplies for important facilities.",
        "Build additional settlements wherever useful.",
        "Complete remaining exploration objectives.",
        "Create a museum displaying engineering achievements.",
        "Build a monument commemorating your civilisation.",
        "Create a headquarters documenting your projects.",
        "Build a world-class central railway station.",
        "Complete your final mega factory.",
        "Continue expanding into new territory."
      ]
    }
  ],
  "optional": [
    {
      "name": "Engineering experiments",
      "tasks": [
        "Build a working clock tower.",
        "Create a moving drawbridge.",
        "Build a rotating observatory.",
        "Create a mechanical elevator.",
        "Build a moving factory floor.",
        "Make a working mechanical display or sculpture."
      ]
    },
    {
      "name": "Transportation projects",
      "tasks": [
        "Build a large airship if your addons support it.",
        "Create a moving cargo vessel if supported.",
        "Build a mountain cable car.",
        "Construct a large passenger train.",
        "Build a transport exhibition."
      ]
    },
    {
      "name": "Decorative projects",
      "tasks": [
        "Build an engineering museum.",
        "Create a factory showroom.",
        "Build a mechanical sculpture.",
        "Create a working theatre.",
        "Build an industrial monument."
      ]
    },
    {
      "name": "Personal world milestones",
      "tasks": [
        "Create a map wall showing explored territory.",
        "Record a cinematic tour of your civilisation with Flashback.",
        "Build a trophy room for rare finds and achievements.",
        "Create a visitor centre explaining your factories.",
        "Make a backup copy of your world."
      ]
    }
  ]
};
