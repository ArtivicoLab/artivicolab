/**
 * ArtivicoLab, Data
 * Real-world static applications + reusable website templates
 */

const SHOWCASE_WEBSITES = [
    // ───────────────────────── Applications ─────────────────────────
    {
        "id": 127,
        "category": "application",
        "glance": "What your member of Congress spends",
        "title": "MemberSpending",
        "description": "Look up any member of Congress by name or ZIP. See how they vote, what their office spends, staff pay, bills and campaign money.",
        "url": "https://memberspending.com/",
        "thumbnail": "assets/images/apps/memberspending.webp",
        "metadata": {
            "created": "2026",
            "technologies": ["HTML", "CSS", "JavaScript"],
            "organization": "ArtivicoLab",
            "type": "Congress spending lookup"
        }
    },
    {
        "id": 126,
        "category": "application",
        "glance": "How popular is your name, year by year",
        "title": "NameSince",
        "description": "Every US baby name since 1880. Type a first name to see how many babies got it each year, when it peaked, and how it is doing now.",
        "url": "https://namesince.com/",
        "thumbnail": "assets/images/apps/namesince.webp",
        "metadata": {
            "created": "2026",
            "technologies": ["HTML", "CSS", "JavaScript"],
            "organization": "ArtivicoLab",
            "type": "Baby name history"
        }
    },
    {
        "id": 125,
        "category": "application",
        "glance": "Who made my meat? USDA plant lookup",
        "title": "MeatLookup",
        "description": "Type the EST number from a meat, poultry or egg package to see which plant made it. Farmers can find USDA-inspected processors near them.",
        "url": "https://meatlookup.com/",
        "thumbnail": "assets/images/apps/meatlookup.webp",
        "metadata": {
            "created": "2026",
            "technologies": ["HTML", "CSS", "JavaScript"],
            "organization": "ArtivicoLab",
            "type": "Food origin lookup"
        }
    },
    {
        "id": 124,
        "category": "application",
        "glance": "Find stores that take EBT near you",
        "title": "EBTNearby",
        "description": "Find stores that take EBT (SNAP) by ZIP code, city or county, from supermarkets to farmers markets. Updated weekly from public USDA data.",
        "url": "https://ebtnearby.com/",
        "thumbnail": "assets/images/apps/ebtnearby.webp",
        "metadata": {
            "created": "2026",
            "technologies": ["HTML", "CSS", "JavaScript"],
            "organization": "ArtivicoLab",
            "type": "SNAP retailer directory"
        }
    },
    {
        "id": 123,
        "category": "application",
        "glance": "Trucking company safety records, decoded",
        "title": "DOTDecoded",
        "description": "Look up any trucking company by name, USDOT or MC number and get a plain-English safety report from public FMCSA records.",
        "url": "https://dotdecoded.com/",
        "thumbnail": "assets/images/apps/dotdecoded.webp",
        "metadata": {
            "created": "2026",
            "technologies": ["HTML", "CSS", "JavaScript"],
            "organization": "ArtivicoLab",
            "type": "Trucking safety records"
        }
    },
    {
        "id": 122,
        "category": "application",
        "glance": "File tools that never upload",
        "title": "OfflinePixels",
        "description": "29 free image, PDF, and file tools that run entirely in your browser. Convert, compress, merge, and split without uploading a thing.",
        "url": "https://offlinepixels.com/",
        "thumbnail": "assets/images/apps/offlinepixels.webp",
        "metadata": {
            "created": "2026",
            "technologies": ["HTML", "CSS", "JavaScript"],
            "organization": "ArtivicoLab",
            "type": "File conversion tools"
        }
    },
    {
        "id": 101,
        "category": "application",
        "glance": "Ad profit calculator for store owners",
        "title": "AdCalc",
        "description": "Free, private ad profit & unit-economics calculator for DTC and dropshipping store owners.",
        "url": "https://adcalc.artivicolab.com/",
        "thumbnail": "assets/images/apps/adcalc.webp",
        "metadata": {
            "created": "2025",
            "technologies": ["HTML", "CSS", "JavaScript"],
            "organization": "ArtivicoLab",
            "type": "Marketing analytics tool"
        }
    },
    {
        "id": 102,
        "category": "application",
        "glance": "Private chat by link, no account",
        "title": "Btwinus",
        "description": "Real-world static application by ArtivicoLab.",
        "url": "https://btwinus.com/",
        "thumbnail": "assets/images/apps/btwinus.webp",
        "metadata": {
            "created": "2025",
            "technologies": ["HTML", "CSS", "JavaScript"],
            "organization": "ArtivicoLab",
            "type": "Web application"
        }
    },
    {
        "id": 103,
        "category": "application",
        "glance": "Contracts you fill and sign in the browser",
        "title": "Foolscap",
        "description": "Generate, fill, and live-sign contracts in your browser, verified PDF with signing certificate.",
        "url": "https://foolscap.artivicolab.com/",
        "thumbnail": "assets/images/apps/foolscap.webp",
        "metadata": {
            "created": "2025",
            "technologies": ["HTML", "CSS", "JavaScript"],
            "organization": "ArtivicoLab",
            "type": "Contracts & e-signing"
        }
    },
    {
        "id": 104,
        "category": "application",
        "glance": "Scripts for short-form video",
        "title": "Hookline",
        "description": "Script short-form video in blocks, timed to your speaking pace.",
        "url": "https://hookline.artivicolab.com/",
        "thumbnail": "assets/images/apps/hookline.webp",
        "metadata": {
            "created": "2025",
            "technologies": ["HTML", "CSS", "JavaScript"],
            "organization": "ArtivicoLab",
            "type": "Content creation"
        }
    },
    {
        "id": 105,
        "category": "application",
        "glance": "Markdown into email newsletters",
        "title": "Pressdown",
        "description": "Write Markdown, see the real email render live, copy the HTML and send anywhere.",
        "url": "https://pressdown.artivicolab.com/",
        "thumbnail": "assets/images/apps/pressdown.webp",
        "metadata": {
            "created": "2025",
            "technologies": ["HTML", "CSS", "JavaScript"],
            "organization": "ArtivicoLab",
            "type": "Email & newsletters"
        }
    },
    {
        "id": 106,
        "category": "application",
        "glance": "Free invoice generator",
        "title": "InvoiceMaster",
        "description": "Private, free invoice generator, 12 templates, no signup required.",
        "url": "https://invoicemaster.artivicolab.com/",
        "thumbnail": "assets/images/apps/invoicemaster.webp",
        "metadata": {
            "created": "2025",
            "technologies": ["HTML", "CSS", "JavaScript"],
            "organization": "ArtivicoLab",
            "type": "Business tool"
        }
    },
    {
        "id": 107,
        "category": "application",
        "glance": "Practice tests for certifications",
        "title": "QuizBuffet",
        "description": "Real-world static application by ArtivicoLab.",
        "url": "https://quizbuffet.com/",
        "thumbnail": "assets/images/apps/quizbuffet.webp",
        "metadata": {
            "created": "2025",
            "technologies": ["HTML", "CSS", "JavaScript"],
            "organization": "ArtivicoLab",
            "type": "Web application"
        }
    },
    {
        "id": 120,
        "category": "application",
        "glance": "Wedding plans on your own Google Sheet",
        "subcategory": "planner",
        "title": "Wedding Planner",
        "description": "Organize wedding events, vendors, guests, and planning details in one place. Your own Google Sheet is the backend.",
        "url": "https://weddingplanner.artivicolab.com/",
        "thumbnail": "assets/images/apps/weddingplanner.webp",
        "metadata": {
            "created": "2026",
            "technologies": ["HTML", "CSS", "JavaScript", "Google Sheets"],
            "organization": "ArtivicoLab",
            "type": "Wedding planning · bring-your-own-sheet"
        }
    },
    {
        "id": 119,
        "category": "application",
        "glance": "Events on your own Google Sheet",
        "subcategory": "planner",
        "title": "Events Planner",
        "description": "Organize event details, guests, and logistics in one place. Zero tracking. Your own Google Sheet is the backend.",
        "url": "https://eventsplanner.artivicolab.com/",
        "thumbnail": "assets/images/apps/eventsplanner.webp",
        "metadata": {
            "created": "2026",
            "technologies": ["HTML", "CSS", "JavaScript", "Google Sheets"],
            "organization": "ArtivicoLab",
            "type": "Event management · bring-your-own-sheet"
        }
    },
    {
        "id": 117,
        "category": "application",
        "glance": "Tasks on your own Google Sheet",
        "subcategory": "planner",
        "title": "Task Tracker",
        "description": "Manage and organize tasks and daily activities. Zero tracking. Your own Google Sheet is the backend.",
        "url": "https://tasktracker.artivicolab.com/",
        "thumbnail": "assets/images/apps/tasktracker.webp",
        "metadata": {
            "created": "2026",
            "technologies": ["HTML", "CSS", "JavaScript", "Google Sheets"],
            "organization": "ArtivicoLab",
            "type": "Project management · bring-your-own-sheet"
        }
    },
    {
        "id": 116,
        "category": "application",
        "glance": "Life planner on your own Google Sheet",
        "subcategory": "planner",
        "title": "Life Planner",
        "description": "Organize personal goals and life activities. Zero tracking. Your own Google Sheet is the backend.",
        "url": "https://lifeplanner.artivicolab.com/",
        "thumbnail": "assets/images/apps/lifeplanner.webp",
        "metadata": {
            "created": "2026",
            "technologies": ["HTML", "CSS", "JavaScript", "Google Sheets"],
            "organization": "ArtivicoLab",
            "type": "Personal organization · bring-your-own-sheet"
        }
    },
    {
        "id": 118,
        "category": "application",
        "glance": "Budget on your own Google Sheet",
        "subcategory": "planner",
        "title": "Budget Planner",
        "description": "Plan your money, income, bills, expenses, transactions, savings, debt payoff, and net worth. Your own Google Sheet is the backend.",
        "url": "https://budget.artivicolab.com/",
        "thumbnail": "assets/images/apps/budget.webp",
        "metadata": {
            "created": "2026",
            "technologies": ["HTML", "CSS", "JavaScript", "Google Sheets"],
            "organization": "ArtivicoLab",
            "type": "Personal finance · bring-your-own-sheet"
        }
    },
    {
        "id": 121,
        "category": "application",
        "glance": "Content calendar on your own Google Sheet",
        "subcategory": "planner",
        "title": "Social Planner",
        "description": "Plan your social media content, ideas, a monthly calendar, and a posting schedule. Your own Google Sheet is the backend.",
        "url": "https://social.artivicolab.com/",
        "thumbnail": "assets/images/apps/social.webp",
        "metadata": {
            "created": "2026",
            "technologies": ["HTML", "CSS", "JavaScript", "Google Sheets"],
            "organization": "ArtivicoLab",
            "type": "Content planning · bring-your-own-sheet"
        }
    },
    {
        "id": 115,
        "category": "application",
        "glance": "Lottery number generator",
        "title": "Number Lab",
        "description": "Georgia Lottery number generator (Mega Millions) with 15 model predictions.",
        "url": "https://lottery.artivicolab.com/",
        "thumbnail": "assets/images/apps/lottery.webp",
        "metadata": {
            "created": "2026",
            "technologies": ["HTML", "CSS", "JavaScript"],
            "organization": "ArtivicoLab",
            "type": "Lottery number generator"
        }
    },
    {
        "id": 114,
        "category": "application",
        "glance": "Georgia pawn shop directory",
        "title": "GA Pawns",
        "description": "Compare licensed Georgia pawn shops, title pawns, and gold buyers by rating, reviews, and specialty.",
        "url": "https://pawns.artivicolab.com/",
        "thumbnail": "assets/images/apps/pawns.webp",
        "metadata": {
            "created": "2026",
            "technologies": ["HTML", "CSS", "JavaScript"],
            "organization": "ArtivicoLab",
            "type": "Marketplace directory"
        }
    },
    {
        "id": 113,
        "category": "application",
        "glance": "Find a lawyer near you",
        "title": "Local Lawyer Lookup",
        "description": "Browse 5,178 law firms and attorneys across Georgia by city, county, ZIP, or practice area.",
        "url": "https://locallawyerlookup.com/",
        "thumbnail": "assets/images/apps/locallawyerlookup.webp",
        "metadata": {
            "created": "2026",
            "technologies": ["HTML", "CSS", "JavaScript"],
            "organization": "ArtivicoLab",
            "type": "Legal services directory"
        }
    },
    {
        "id": 112,
        "category": "application",
        "glance": "Georgia contractor directory",
        "title": "GA Contractors",
        "description": "Find licensed Georgia builders by trade, city, county, or ZIP.",
        "url": "https://gac.artivicolab.com/",
        "thumbnail": "assets/images/apps/gac.webp",
        "metadata": {
            "created": "2026",
            "technologies": ["HTML", "CSS", "JavaScript"],
            "organization": "ArtivicoLab",
            "type": "Business directory"
        }
    },
    {
        "id": 111,
        "category": "application",
        "glance": "Spa directory, going nationwide",
        "title": "UnwindMap",
        "description": "A spa and wellness directory going nationwide. Find day spas, med spas, and massage studios near you.",
        "url": "https://unwindmap.com/",
        "thumbnail": "assets/images/apps/unwindmap.webp",
        "metadata": {
            "created": "2026",
            "technologies": ["HTML", "CSS", "JavaScript"],
            "organization": "ArtivicoLab",
            "type": "Spa & wellness directory"
        }
    },
    {
        "id": 110,
        "category": "application",
        "glance": "A Lingala phrase a day",
        "title": "Lingala",
        "description": "A daily phrase from home for Congolese everywhere, wrapped in a beautifully designed culture card.",
        "url": "https://lingala.artivicolab.com/",
        "thumbnail": "assets/images/apps/lingala.webp",
        "metadata": {
            "created": "2026",
            "technologies": ["HTML", "CSS", "JavaScript"],
            "organization": "ArtivicoLab",
            "type": "Language & cultural identity"
        }
    },
    {
        "id": 109,
        "category": "application",
        "glance": "Grocery price tracker",
        "title": "PricePrint",
        "description": "Your personal grocery price memory. Detect fake sales, shrinkflation, and track personal inflation.",
        "url": "https://priceprint.artivicolab.com/",
        "thumbnail": "assets/images/apps/priceprint.webp",
        "metadata": {
            "created": "2026",
            "technologies": ["HTML", "CSS", "JavaScript"],
            "organization": "ArtivicoLab",
            "type": "Price tracking & shopping analytics"
        }
    },
    {
        "id": 108,
        "category": "application",
        "glance": "Private medical intake forms",
        "title": "ProxForm",
        "description": "GDPR-proof medical intake forms, 100% browser-only, peer-to-peer, no server.",
        "url": "https://proxform.artivicolab.com/",
        "thumbnail": "assets/images/apps/proxform.webp",
        "metadata": {
            "created": "2025",
            "technologies": ["HTML", "CSS", "JavaScript"],
            "organization": "ArtivicoLab",
            "type": "Healthcare forms"
        }
    },

    // ───────────────────────── Templates ─────────────────────────
    {
        "id": 1,
        "category": "template",
        "title": "Island Vibes Kitchen",
        "description": "Complete Restaurant Website Template with Jamaican/Caribbean Theme",
        "url": "https://gradikay.github.io/IslandVibesKitchen/",
        "thumbnail": "assets/images/IslandVibesKitchen-thumbnail.png",
        "metadata": {
            "created": "May 10, 2025",
            "technologies": ["HTML", "CSS", "JavaScript"],
            "organization": "ArtivicoLab",
            "type": "Jamaican Restaurant"
        }
    },
    {
        "id": 2,
        "category": "template",
        "title": "Nail Nova",
        "description": "Complete Nail Salon Website Template with orange and pink Theme",
        "url": "https://gradikay.github.io/NailNova/",
        "thumbnail": "assets/images/nailnova.webp",
        "metadata": {
            "created": "May 19, 2025",
            "technologies": ["HTML", "CSS", "JavaScript"],
            "organization": "ArtivicoLab",
            "type": "Nail Salon"
        }
    },
    {
        "id": 3,
        "category": "template",
        "title": "Island Flavors",
        "description": "Complete Restaurant Website Template with Jamaican/Caribbean Theme",
        "url": "https://gradikay.github.io/JamaicanCuisine/",
        "thumbnail": "assets/images/IslandFlavors-JamaicanCuisine.webp",
        "metadata": {
            "created": "May 10, 2025",
            "technologies": ["HTML", "CSS", "JavaScript"],
            "organization": "ArtivicoLab",
            "type": "Jamaican Restaurant"
        }
    },
    {
        "id": 4,
        "category": "template",
        "title": "Sparkle Nails",
        "description": "Complete Nail Salon Website Template with red and pink Theme",
        "url": "https://gradikay.github.io/SparkleNails/",
        "thumbnail": "assets/images/sparklenailshome.webp",
        "metadata": {
            "created": "May 19, 2025",
            "technologies": ["HTML", "CSS", "JavaScript"],
            "organization": "ArtivicoLab",
            "type": "Nail Salon"
        }
    },
    {
        "id": 5,
        "category": "template",
        "title": "Elegant Hair Studio",
        "description": "Complete Hair Salon Landing Page Template with Yellow and Orange Theme",
        "url": "https://gradikay.github.io/ElegantHairStudio/",
        "thumbnail": "assets/images/ElegantHairStudio.webp",
        "metadata": {
            "created": "May 21, 2025",
            "technologies": ["HTML", "CSS", "JavaScript"],
            "organization": "ArtivicoLab",
            "type": "Hair Salon"
        }
    },
    {
        "id": 6,
        "category": "template",
        "title": "Neon Fluencer",
        "description": "Complete Influencer Landing Page Template with Black Theme",
        "url": "https://gradikay.github.io/NeonFluencer/",
        "thumbnail": "assets/images/neonfluencer.webp",
        "metadata": {
            "created": "May 21, 2025",
            "technologies": ["HTML", "CSS", "JavaScript"],
            "organization": "ArtivicoLab",
            "type": "Influencer"
        }
    },
    {
        "id": 7,
        "category": "template",
        "title": "Luxe Hair Studio",
        "description": "Premium Hair Salon Website Template with Luxury Theme",
        "url": "https://luxehairstudio.artivicolab.com/",
        "thumbnail": "assets/images/luxehairstudio.png",
        "metadata": {
            "created": "July 19, 2025",
            "technologies": ["HTML", "CSS", "JavaScript"],
            "organization": "ArtivicoLab",
            "type": "Hair Salon"
        }
    },
    {
        "id": 8,
        "category": "template",
        "title": "Luxe Styles by Jasmine",
        "description": "Professional Hair Styling Website with Pink Theme",
        "url": "https://luxestylesbyjasmine.artivicolab.com/",
        "thumbnail": "assets/images/luxestylesbyjasmine.png",
        "metadata": {
            "created": "July 20, 2025",
            "technologies": ["HTML", "CSS", "JavaScript"],
            "organization": "ArtivicoLab",
            "type": "Hair Salon"
        }
    }
];
