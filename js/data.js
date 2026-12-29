/* ==========================================================================
   NOIR & BEAN — Shared Structured Content & Quiz Scoring Data
   ========================================================================== */

window.NB_DATA = {
  brand: {
    name: "NOIR & BEAN",
    addressLine1: "No. 42, 12th Main Road, HAL 2nd Stage",
    addressLine2: "Indiranagar, Bengaluru 560038",
    email: "hello@noirandbean.example",
    phone: "+91 80 4000 0192",
    hours: [
      { days: "Mon – Fri", time: "7:30 AM – 8:30 PM" },
      { days: "Saturday", time: "8:00 AM – 9:30 PM" },
      { days: "Sunday", time: "8:30 AM – 8:00 PM" }
    ]
  },

  menuCategories: [
    {
      id: "espresso",
      num: "01",
      title: "Espresso",
      subtitle: "Single-origin pulls calibrated each morning on our house lever and dual-boiler bar.",
      image: "assets/images/drink-espresso.jpg",
      imageAlt: "A double espresso with tiger-striped crema in a matte dark stoneware cup",
      items: [
        {
          name: "The Classic Espresso",
          price: 210,
          tag: "Signature",
          tagTone: "terracotta",
          desc: "Double shot of our Chikmagalur Estate blend. Syrupy body, roasted hazelnut, dark cocoa finish.",
          meta: "60 ml · Hot · Washed & Natural Blend"
        },
        {
          name: "Single-Origin Ristretto",
          price: 220,
          desc: "Short, concentrated extraction highlighting stewed plum, toasted almond, and crisp cacao nibs.",
          meta: "38 ml · Hot · Rotating Estate Lot"
        },
        {
          name: "Macchiato",
          price: 240,
          desc: "Our double espresso softened with a spoonful of warm, tightly textured microfoam.",
          meta: "90 ml · Hot · Double Shot"
        },
        {
          name: "Long Black",
          price: 230,
          desc: "Hot filtered water poured first, then crowned with a bright double espresso to preserve aromatic crema.",
          meta: "180 ml · Hot · Bright & Clean"
        },
        {
          name: "Cortado",
          price: 260,
          desc: "Equal parts double espresso and silky steamed milk. Structured, balanced, and quietly sweet.",
          meta: "120 ml · Hot · Equal Ratio"
        },
        {
          name: "Filter Pour-Over (V60)",
          price: 290,
          tag: "Small Lot",
          desc: "Hand-poured single-estate light roast with jasmine aromatics, golden honey, and tangerine acidity.",
          meta: "240 ml · Hot or Over Ice · 4 min brew"
        }
      ]
    },
    {
      id: "milk-based",
      num: "02",
      title: "Milk-Based Coffee",
      subtitle: "Velvety microfoam steamed to 60°C for natural sweetness without heavy syrups.",
      image: "assets/images/drink-latte.jpg",
      imageAlt: "Velvet café latte with delicate rosetta art on a terracotta saucer",
      items: [
        {
          name: "The Velvet Latte",
          price: 280,
          tag: "Signature",
          tagTone: "terracotta",
          desc: "Silky steamed milk folded gently into our house espresso. Balanced notes of caramelized sugar and toasted biscuit.",
          meta: "240 ml · Hot · Oat or Almond +₹60"
        },
        {
          name: "House Cappuccino",
          price: 270,
          desc: "Classic espresso topped with plush, airy milk foam dusted lightly with single-origin cacao on request.",
          meta: "180 ml · Hot · Dry or Wet"
        },
        {
          name: "Flat White",
          price: 280,
          desc: "A bold double ristretto beneath a whisper-thin ribbon of glossy microfoam. Smooth intensity in every sip.",
          meta: "170 ml · Hot · Double Ristretto"
        },
        {
          name: "Brown Butter Latte",
          price: 330,
          desc: "Warm latte infused with a house reduction of nutty browned butter, muscovado, and flaky sea salt.",
          meta: "250 ml · Hot or Iced · House Reduction"
        },
        {
          name: "Cardamom Jaggery Cortado",
          price: 290,
          tag: "Seasonal",
          desc: "Green cardamom pod steeped in warm milk, paired with raw sugarcane jaggery and dark-roast espresso.",
          meta: "130 ml · Hot · Karnataka Inspired"
        },
        {
          name: "Noir Affogato",
          price: 340,
          desc: "A scoop of house vanilla-bean gelato drowned at the table with a piping hot shot of espresso.",
          meta: "Served tableside · Hot + Cold"
        }
      ]
    },
    {
      id: "cold-coffee",
      num: "03",
      title: "Cold Coffee",
      subtitle: "Slow-steeped for sixteen hours in cold filtered water for clarity, sweetness, and crisp lift.",
      image: "assets/images/drink-citrus-coldbrew.jpg",
      imageAlt: "Iced citrus cold brew with blood orange wheel and rosemary in a fluted glass",
      items: [
        {
          name: "The Citrus Cold Brew",
          price: 310,
          tag: "Signature",
          tagTone: "terracotta",
          desc: "Sixteen-hour Biligirirangana cold brew brightened with blood orange peel, subtle raw honey, and rosemary.",
          meta: "280 ml · Iced · Bright & Refreshing"
        },
        {
          name: "Classic Slow Cold Brew",
          price: 260,
          desc: "Unfiltered clarity over crystal block ice. Notes of milk chocolate, black cherry, and velvety low acidity.",
          meta: "260 ml · Iced · 16-hour steep"
        },
        {
          name: "Iced Velvet Latte",
          price: 290,
          desc: "Chilled double espresso layered over cold organic milk and hand-cut clear ice. Smooth and effortless.",
          meta: "280 ml · Iced · Oat or Almond +₹60"
        },
        {
          name: "Espresso Tonic",
          price: 320,
          desc: "Chilled botanical Indian tonic crowned with a slow-poured floral espresso shot and expressed lime zest.",
          meta: "270 ml · Iced · Crisp & Dry"
        },
        {
          name: "Cold Brew Ginger Fizz",
          price: 310,
          desc: "Effervescent house ginger beer mellowed with dark cold brew concentrate and cracked black pepper mist.",
          meta: "280 ml · Iced · Lightly Spiced"
        },
        {
          name: "Vietnamese-Style Iced Coffee",
          price: 300,
          desc: "Slow-dripped dark roast poured over chilled condensed milk and crushed ice for a brisk, sweet pick-me-up.",
          meta: "240 ml · Iced · Strong & Sweet"
        }
      ]
    },
    {
      id: "signature-drinks",
      num: "04",
      title: "Signature Drinks",
      subtitle: "Small-batch experiments from our tasting bar balancing spice, cacao, citrus, and smoke.",
      image: "assets/images/drink-mocha.jpg",
      imageAlt: "Swirled dark chocolate mocha in a minimalist glass mug on a warm pale tabletop",
      items: [
        {
          name: "The Mocha Indulgence",
          price: 340,
          tag: "Signature",
          tagTone: "terracotta",
          desc: "Single-origin 70% Idukki dark chocolate melted into velvety espresso, warm milk, and toasted cinnamon cocoa.",
          meta: "250 ml · Hot or Iced · Single-Origin Cacao"
        },
        {
          name: "Smoked Maple Espresso",
          price: 350,
          desc: "Double espresso shaken with applewood-smoked maple reduction, orange oil, and chilled stone cream.",
          meta: "180 ml · Chilled · Up in Coupe"
        },
        {
          name: "Coorg Honey & Fig Latte",
          price: 340,
          tag: "House Special",
          desc: "Wild forest honey and macerated dried fig folded into steamed milk and balanced with bright espresso.",
          meta: "240 ml · Hot · Limited Weekly Batch"
        },
        {
          name: "Salted Dark Cocoa Espresso",
          price: 330,
          desc: "Concentrated dark drinking chocolate layered beneath crisp espresso and finished with smoked sea salt.",
          meta: "160 ml · Hot · Dessert Profile"
        },
        {
          name: "Cascade Cold Brew Sour",
          price: 360,
          desc: "Dry-shaken cold brew, tart kokum cordial, citrus mist, and silky botanical foam. Playful and aromatic.",
          meta: "210 ml · Chilled · Zero Proof"
        }
      ]
    },
    {
      id: "tea-non-coffee",
      num: "05",
      title: "Tea & Non-Coffee",
      subtitle: "Thoughtfully sourced leaf teas, ceremonial matcha, and comforting botanical infusions.",
      image: "assets/images/pour-over.jpg",
      imageAlt: "Hand-poured warm beverage brewing cleanly into a glass carafe",
      items: [
        {
          name: "First Flush Darjeeling",
          price: 250,
          desc: "Spring-harvested loose leaf steeped at 85°C. Pale golden liquor with muscatel grape and crisp floral lift.",
          meta: "350 ml Pot · Hot · Whole Leaf"
        },
        {
          name: "Ceremonial Uji Matcha Latte",
          price: 340,
          tag: "Popular",
          desc: "Shade-grown stone-milled green tea whisked by hand with bamboo chasen and gently steamed milk.",
          meta: "230 ml · Hot or Iced · Unsweetened"
        },
        {
          name: "House Masala Chai",
          price: 230,
          desc: "Whole Assam CTC simmered slowly with crushed green cardamom, fresh ginger, clove, and unrefined cane sugar.",
          meta: "210 ml · Hot · Made to Order"
        },
        {
          name: "Single-Estate Hot Chocolate",
          price: 310,
          desc: "70% Idukki dark chocolate whisked into rich warm milk with a hint of Madagascar vanilla bean.",
          meta: "220 ml · Hot · Rich & Thick"
        },
        {
          name: "Hibiscus & Orange Peel Infusion",
          price: 240,
          desc: "Ruby-red caffeine-free infusion steeped with dried hibiscus petals, lemongrass, and candied orange zest.",
          meta: "290 ml · Hot or Iced · Caffeine-Free"
        }
      ]
    },
    {
      id: "bakery",
      num: "06",
      title: "Bakery",
      subtitle: "Laminated every morning in small trays and baked before the doors open at 7:30 AM.",
      image: "assets/images/bakery-pastry.jpg",
      imageAlt: "Freshly baked flaky croissants on a ceramic plate beside coffee and a folded newspaper",
      items: [
        {
          name: "Cardamom Butter Croissant",
          price: 220,
          tag: "Morning Bake",
          tagTone: "terracotta",
          desc: "Three-day fermented laminated dough brushed with freshly ground green cardamom and cultured butter glaze.",
          meta: "Baked Daily · Vegetarian"
        },
        {
          name: "70% Dark Chocolate Kouign-Amann",
          price: 260,
          desc: "Caramelized Breton pastry layered with crisp salted butter folds and molten dark cacao shards.",
          meta: "Best Paired with Espresso"
        },
        {
          name: "Brown Butter Almond Tartine",
          price: 280,
          desc: "House country sourdough topped with whipped almond ricotta, poached pear, roasted flakes, and honey.",
          meta: "Served till 2 PM · Vegetarian"
        },
        {
          name: "Espresso Walnut Banana Bread",
          price: 210,
          desc: "Dense, lightly spiced loaf swirled with espresso mascarpone crumb and toasted Kashmir walnuts.",
          meta: "Thick Slice · Served Warm"
        },
        {
          name: "Rosemary Sea Salt Focaccia",
          price: 240,
          desc: "Cold-proofed olive oil flatbread blistered in deck ovens with fresh rosemary needles and flaky salt.",
          meta: "Savory · Vegan"
        }
      ]
    }
  ],

  quizDrinks: {
    espresso: {
      id: "espresso",
      name: "The Classic Espresso",
      price: 210,
      tagline: "Strong, concentrated and straightforward.",
      description:
        "Pulled as a double shot from our Chikmagalur house blend, The Classic Espresso delivers syrupy weight, dark chocolate depth, and a lingering roasted hazelnut finish — nothing disguised, nothing hurried.",
      notes: ["Dark Chocolate", "Roasted Hazelnut", "Syrupy Body", "Clean Finish"],
      image: "assets/images/drink-espresso.jpg",
      imageAlt: "Double espresso in a dark handmade ceramic demitasse cup",
      menuAnchor: "menu.html#espresso",
      matchHeadline: "You appreciate clarity, depth, and coffee that speaks for itself."
    },
    latte: {
      id: "latte",
      name: "The Velvet Latte",
      price: 280,
      tagline: "Smooth, balanced and comforting.",
      description:
        "Silky steamed milk microfoam poured seamlessly into a balanced double shot. Soft caramel sweetness, rounded toasted biscuit warmth, and a calm, lingering finish designed for unhurried mornings and steady work breaks.",
      notes: ["Toasted Caramel", "Velvet Microfoam", "Sweet Biscuit", "Low Bitterness"],
      image: "assets/images/drink-latte.jpg",
      imageAlt: "Velvet latte with delicate rosetta microfoam on a terracotta saucer",
      menuAnchor: "menu.html#milk-based",
      matchHeadline: "You gravitate toward warmth, balance, and an unhurried ritual."
    },
    coldbrew: {
      id: "coldbrew",
      name: "The Citrus Cold Brew",
      price: 310,
      tagline: "Refreshing, bright and adventurous.",
      description:
        "Steeped slowly in cold filtered water for sixteen hours to unlock smooth clarity, then lifted with bright blood orange peel, delicate raw honey, and a whisper of rosemary over clear ice.",
      notes: ["Blood Orange", "Crisp Acidity", "Light Honey", "16-Hour Steep"],
      image: "assets/images/drink-citrus-coldbrew.jpg",
      imageAlt: "Iced citrus cold brew with blood orange wheel and rosemary garnish",
      menuAnchor: "menu.html#cold-coffee",
      matchHeadline: "You enjoy lighter textures, lively aromatics, and trying something crisp."
    },
    mocha: {
      id: "mocha",
      name: "The Mocha Indulgence",
      price: 340,
      tagline: "Rich, chocolate-forward and sweet.",
      description:
        "House-melted 70% Idukki single-origin dark chocolate folded gently beneath a bold espresso pull, velvety milk, and a light dusting of spiced cocoa — structured enough for coffee lovers, lush enough to feel like a treat.",
      notes: ["70% Idukki Cacao", "Warm Spice", "Silky Cocoa", "Dessert-Like"],
      image: "assets/images/drink-mocha.jpg",
      imageAlt: "Swirled chocolate mocha served warm in a clear glass mug",
      menuAnchor: "menu.html#signature-drinks",
      matchHeadline: "You lean toward layered richness, cacao comfort, and indulgent detail."
    }
  },

  quizQuestions: [
    {
      id: "q1",
      stepLabel: "Strength & Style",
      question: "How do you usually like your coffee?",
      reasonPrefix: "your preference for",
      options: [
        {
          id: "q1-a",
          label: "Strong and intense.",
          trait: "bold, concentrated intensity",
          scores: { espresso: 3, latte: 0, coldbrew: 1, mocha: 0 }
        },
        {
          id: "q1-b",
          label: "Smooth and milky.",
          trait: "smooth, creamy balance",
          scores: { espresso: 0, latte: 3, coldbrew: 0, mocha: 1 }
        },
        {
          id: "q1-c",
          label: "Sweet and indulgent.",
          trait: "sweet, indulgent comfort",
          scores: { espresso: 0, latte: 1, coldbrew: 0, mocha: 3 }
        },
        {
          id: "q1-d",
          label: "Light and refreshing.",
          trait: "light, crisp refreshment",
          scores: { espresso: 0, latte: 0, coldbrew: 3, mocha: 0 }
        }
      ]
    },
    {
      id: "q2",
      stepLabel: "Flavour Notes",
      question: "What flavour sounds most appealing?",
      options: [
        {
          id: "q2-a",
          label: "Dark chocolate and roasted nuts.",
          trait: "dark chocolate and roasted nut notes",
          scores: { espresso: 3, latte: 0, coldbrew: 0, mocha: 1 }
        },
        {
          id: "q2-b",
          label: "Caramel and vanilla.",
          trait: "caramel and vanilla warmth",
          scores: { espresso: 0, latte: 3, coldbrew: 0, mocha: 1 }
        },
        {
          id: "q2-c",
          label: "Fruity and citrusy.",
          trait: "bright fruity and citrus aromatics",
          scores: { espresso: 0, latte: 0, coldbrew: 3, mocha: 0 }
        },
        {
          id: "q2-d",
          label: "Rich cocoa and spices.",
          trait: "deep cocoa and warm spice",
          scores: { espresso: 1, latte: 0, coldbrew: 0, mocha: 3 }
        }
      ]
    },
    {
      id: "q3",
      stepLabel: "Daily Rhythm",
      question: "When are you most likely to enjoy your coffee?",
      options: [
        {
          id: "q3-a",
          label: "Early morning.",
          trait: "quiet early mornings",
          scores: { espresso: 2, latte: 1, coldbrew: 0, mocha: 0 }
        },
        {
          id: "q3-b",
          label: "During a work break.",
          trait: "midday work pauses",
          scores: { espresso: 1, latte: 2, coldbrew: 1, mocha: 0 }
        },
        {
          id: "q3-c",
          label: "After lunch.",
          trait: "post-lunch resets",
          scores: { espresso: 1, latte: 0, coldbrew: 2, mocha: 1 }
        },
        {
          id: "q3-d",
          label: "Whenever I feel like it.",
          trait: "spontaneous coffee breaks",
          scores: { espresso: 0, latte: 1, coldbrew: 1, mocha: 2 }
        }
      ]
    },
    {
      id: "q4",
      stepLabel: "Temperature",
      question: "What is your preferred coffee temperature?",
      options: [
        {
          id: "q4-a",
          label: "Hot.",
          trait: "hot pours",
          scores: { espresso: 2, latte: 2, coldbrew: 0, mocha: 1 }
        },
        {
          id: "q4-b",
          label: "Iced.",
          trait: "chilled glass pours",
          scores: { espresso: 0, latte: 0, coldbrew: 3, mocha: 1 }
        },
        {
          id: "q4-c",
          label: "Depends on the day.",
          trait: "mood-led choices",
          scores: { espresso: 0, latte: 1, coldbrew: 1, mocha: 1 }
        },
        {
          id: "q4-d",
          label: "No strong preference.",
          trait: "open flexibility",
          scores: { espresso: 1, latte: 1, coldbrew: 1, mocha: 1 }
        }
      ]
    },
    {
      id: "q5",
      stepLabel: "Experience",
      question: "What kind of coffee experience do you prefer?",
      options: [
        {
          id: "q5-a",
          label: "Classic and uncomplicated.",
          trait: "classic, uncomplicated craft",
          scores: { espresso: 3, latte: 1, coldbrew: 0, mocha: 0 }
        },
        {
          id: "q5-b",
          label: "Smooth and comforting.",
          trait: "smooth, comforting rituals",
          scores: { espresso: 0, latte: 3, coldbrew: 0, mocha: 1 }
        },
        {
          id: "q5-c",
          label: "Something adventurous.",
          trait: "adventurous, bright profiles",
          scores: { espresso: 0, latte: 0, coldbrew: 3, mocha: 1 }
        },
        {
          id: "q5-d",
          label: "Rich and dessert-like.",
          trait: "rich, dessert-like indulgence",
          scores: { espresso: 0, latte: 1, coldbrew: 0, mocha: 3 }
        }
      ]
    },
    {
      id: "q6",
      stepLabel: "Atmosphere",
      question: "Choose the café atmosphere you enjoy most:",
      options: [
        {
          id: "q6-a",
          label: "Quiet and minimal.",
          trait: "quiet, minimal spaces",
          scores: { espresso: 2, latte: 0, coldbrew: 1, mocha: 0 }
        },
        {
          id: "q6-b",
          label: "Warm and cosy.",
          trait: "warm, cosy corners",
          scores: { espresso: 0, latte: 2, coldbrew: 0, mocha: 1 }
        },
        {
          id: "q6-c",
          label: "Creative and lively.",
          trait: "creative, lively rooms",
          scores: { espresso: 0, latte: 0, coldbrew: 2, mocha: 1 }
        },
        {
          id: "q6-d",
          label: "Modern and sophisticated.",
          trait: "modern, refined interiors",
          scores: { espresso: 1, latte: 1, coldbrew: 1, mocha: 2 }
        }
      ]
    }
  ],

  articles: [
    {
      slug: "why-coffee-origin-changes-everything",
      category: "Sourcing",
      date: "November 2026",
      readTime: "5 min read",
      author: "Meera Nair, Head of Sourcing",
      title: "Why Coffee Origin Changes Everything",
      excerpt:
        "From misty shade-grown estates in Chikmagalur to mineral-rich slopes in Kodagu, geography shapes every note before the beans ever reach our roaster.",
      image: "assets/images/coffee-cherries.jpg",
      imageAlt: "Ripe crimson coffee cherries growing on shade-grown branches in highland mist",
      featured: true,
      leadParagraph:
        "Two bags of coffee roasted on the exact same machine, to the exact same temperature, can taste remarkably different in the cup. One may bloom with dried fig and warm cacao; another may open crisp with sweet lime and jasmine. The secret rarely begins inside the roastery — it begins years earlier in soil, altitude, shade, and rain.",
      sections: [
        {
          heading: "Altitude slows down the cherry",
          text:
            "At higher elevations — typically between 1,100 and 1,600 metres across Karnataka's Western Ghats — cooler night temperatures slow the maturation of each coffee cherry. That extra time lets sugars and complex organic acids concentrate inside the seed. When roasted gently, those sugars translate into layered sweetness instead of flat bitterness."
        },
        {
          heading: "Shade is part of the flavour",
          text:
            "Much of India's finest specialty coffee grows beneath canopies of silver oak, pepper vines, and native fig trees. This biodiverse shade protects the delicate plants from harsh midday sun, preserves moisture in the soil, and encourages slower, steadier ripening across the harvest season."
        }
      ],
      pullQuote: "Roasting does not invent flavour — it listens carefully to what the mountain already grew.",
      closingHeading: "Processing: the quiet turning point",
      closingText:
        "Once picked ripe by hand, how a farmer separates the seed from the fruit sets its personality. Washed lots highlight bright clarity and floral aromatics. Honey-processed coffees retain a thin layer of mucilage while drying, bringing nectar-like roundness. Natural lots dry whole inside the cherry under open sun, yielding deep berry and dark chocolate notes. At NOIR & BEAN, we print the estate, elevation, and process on every tasting card so you can trace your cup back to its landscape.",
      takeaways: [
        "Higher altitude usually produces denser beans with sweeter, brighter acidity.",
        "Shade-grown estates foster biodiversity and balanced, gradual cherry ripening.",
        "Washed, honey, and natural processes produce distinctly different cup textures from the very same harvest."
      ]
    },
    {
      slug: "understanding-the-art-of-espresso",
      category: "Brewing",
      date: "October 2026",
      readTime: "4 min read",
      author: "Kabir Menon, Lead Barista",
      title: "Understanding the Art of Espresso",
      excerpt:
        "Nine bars of pressure, thirty seconds of focus, and a millimetre of grind adjustment: a closer look at how balance is dialled in every morning.",
      image: "assets/images/barista-extraction.jpg",
      imageAlt: "Close-up of rich tiger-striped espresso pouring from a naked portafilter",
      featured: false,
      leadParagraph:
        "Espresso is often misunderstood as a type of bean or a heavy dark roast. In truth, espresso is a brewing method — a concentrated extraction forged when hot, mineral-balanced water passes through finely ground coffee under steady pressure. In roughly twenty-eight seconds, every small decision becomes audible in the cup.",
      sections: [
        {
          heading: "The quiet discipline of dial-in",
          text:
            "Every morning before the shutters rise, our bar team pulls test shots to adjust grind size against humidity and bean age. A fraction too fine, and the shot drags heavy, drying the palate with bitterness. A fraction too coarse, and water races past the grounds, leaving sharp sourness behind. Good espresso sits in the narrow sweet spot where acidity, sweetness, and body lock into harmony."
        },
        {
          heading: "Reading the crema without superstition",
          text:
            "A glossy, tiger-striped crema is visually rewarding, yet it tells only part of the story. True quality reveals itself once the crema settles — in the viscosity across the tongue, the clarity of dark chocolate or citrus notes, and a finish that lingers cleanly rather than turning harsh."
        }
      ],
      pullQuote: "Great espresso should never feel aggressive. Even at its boldest, it ought to finish sweet.",
      closingHeading: "Ratio as a creative tool",
      closingText:
        "At NOIR & BEAN, our standard house espresso uses an 18-gram dose yielding 36 to 40 grams in about 27 to 30 seconds — a classic 1:2 ratio. For lighter, brighter single origins, we sometimes stretch to 1:2.4 so delicate fruit aromatics open effortlessly. Think of pressure and ratio not as rigid rules, but as tuning forks.",
      takeaways: [
        "Humidity and bean degassing require fresh grind calibration every day.",
        "Start tasting with a classic 1:2 dose-to-yield ratio before exploring longer pulls.",
        "Swirl your espresso gently with a small spoon so the top crema blends into the body."
      ]
    },
    {
      slug: "cold-brew-a-different-kind-of-coffee",
      category: "Cold Craft",
      date: "September 2026",
      readTime: "4 min read",
      author: "Ananya Rao, Roaster & Trainer",
      title: "Cold Brew: A Different Kind of Coffee",
      excerpt:
        "Why patience and cold water extract an entirely distinct chemistry — smoother, lower in perceived bitterness, and built for warm afternoons.",
      image: "assets/images/drink-citrus-coldbrew.jpg",
      imageAlt: "Tall fluted glass of citrus cold brew with crystal-clear ice and dried blood orange",
      featured: false,
      leadParagraph:
        "Pour hot coffee over ice and you get brisk aromatic energy. Steep coarse grounds in cold water for sixteen hours and you arrive somewhere altogether different. Without heat to accelerate extraction, temperature becomes an editor — leaving certain harsh bitter compounds behind while coaxing out silky cocoa and soft fruit sweetness.",
      sections: [
        {
          heading: "Time replaces heat",
          text:
            "Because cold water dissolves coffee solubles far more slowly than near-boiling water, grind size and steep duration matter enormously. We crack our beans coarse — similar to raw sea salt — and immerse them in chilled filtered water inside sealed glass vessels for sixteen hours. Too short and the brew feels hollow; too long and woody dryness creeps in."
        },
        {
          heading: "Balancing sweetness with citrus lift",
          text:
            "Classic cold brew excels at velvety chocolate weight, which can feel surprisingly rich on a humid Bengaluru afternoon. Adding expressed blood orange peel and a brief steep of rosemary brightens that foundation without drowning the coffee in sugar or syrups."
        }
      ],
      pullQuote: "Cold brew rewards restraint: good ice, clean water, and sixteen uninterrupted hours of quiet.",
      closingHeading: "Brewing cleanly at home",
      closingText:
        "Use a 1:8 coffee-to-water ratio by weight for a ready-to-pour smooth glass, or 1:5 if you prefer a concentrate to dilute over milk, tonic, or chilled filtered water. Always filter twice — once through coarse mesh, once through paper — so fine silt never turns your refrigerator carafe muddy by day two.",
      takeaways: [
        "Cold extraction lowers perceived acidity and creates a naturally rounder mouthfeel.",
        "Always use a coarse grind to keep your cold brew clean and easy to filter.",
        "Double-filtering preserves bright clarity for up to four chilled days."
      ]
    },
    {
      slug: "how-to-build-a-better-morning-coffee-ritual",
      category: "Ritual",
      date: "August 2026",
      readTime: "3 min read",
      author: "Vikram Deshmukh, Founder",
      title: "How to Build a Better Morning Coffee Ritual",
      excerpt:
        "A good cup changes the pace of the room. Small, deliberate habits that turn the first ten minutes of your morning into something grounding.",
      image: "assets/images/pour-over.jpg",
      imageAlt: "Morning hand-pour ceramic dripper brewing specialty coffee with gentle steam",
      featured: false,
      leadParagraph:
        "Most mornings accelerate before we have finished opening the curtains. Coffee gets reduced to a hurried shortcut — swallowed standing up while scanning a glowing screen. Yet the same three ingredients — freshly ground beans, hot water, and five unhurried minutes — can quietly reset how the entire day begins.",
      sections: [
        {
          heading: "Warm the vessel, slow your hands",
          text:
            "Before brewing, rinse your ceramic cup with hot water. It keeps your coffee at peak drinking temperature longer, and more subtly, it acts as a tactile cue that the rush can wait a moment. Grinding your beans right before pouring releases aromatics that vanish within minutes of sitting exposed."
        },
        {
          heading: "Choose one simple recipe and stay curious",
          text:
            "A memorable ritual does not demand laboratory clutter. A ceramic dripper, a basic kitchen scale, and fresh whole beans roasted within the last three weeks will carry you 90% of the way. Pay attention to what changes when you pour slowly in steady concentric circles — the bloom rising, the aroma shifting from toasted grain to warm caramel."
        }
      ],
      pullQuote: "The cup matters, yes — yet it is the quiet five minutes before the first sip that truly shifts your pace.",
      closingHeading: "Sit down for the first five sips",
      closingText:
        "Try leaving your phone face down on another table until your mug is half empty. Notice how the flavour evolves as the cup cools from steaming hot to comfortably warm — often the clearest sweetness and fruit notes appear halfway through. Coffee is one of the rare everyday luxuries that asks for nothing except a little attention.",
      takeaways: [
        "Grind fresh just before brewing to capture volatile morning aromatics.",
        "Pre-warm your ceramic cup so temperature drops gradually and flavours open.",
        "Pause for the first five sips without screens to notice how the cup changes as it cools."
      ]
    }
  ]
};
