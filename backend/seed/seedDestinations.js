const mongoose = require("mongoose");
require("dotenv").config();

const Destination = require("../models/Destination");

const destinations = [
  { name:"Paris, France", description:"The city of love, lights, and iconic art. Explore museums, enjoy exquisite cuisine, and stroll along the Seine.", image:"https://picsum.photos/400/300?random=10", tags:["europe","city","romance","art"], youtubeVideoId:"pSucxmTc7iM0" },
  { name:"Kyoto, Japan", description:"A city of ancient temples, traditional gardens, and geishas.", image:"https://picsum.photos/400/300?random=11", tags:["asia","culture","nature","history"], youtubeVideoId:"1-cv_1t-CfM" },
  { name:"Maui, Hawaii", description:"A tropical paradise with stunning beaches and volcanic landscapes.", image:"https://picsum.photos/400/300?random=12", tags:["usa","beach","nature","adventure"], youtubeVideoId:"3n-NT_B67-Q" },
  { name:"Rome, Italy", description:"Walk through history in the Eternal City.", image:"https://picsum.photos/400/300?random=13", tags:["europe","city","history","food"], youtubeVideoId:"si=q40_pu_5lRGDEPF6" },
  { name:"Bora Bora, French Polynesia", description:"Famous for overwater bungalows and turquoise lagoons.", image:"https://picsum.photos/400/300?random=14", tags:["oceania","beach","romance","luxury"], youtubeVideoId:"1c-jB4RU-T4" },
  { name:"Cairo, Egypt", description:"Home to the Pyramids of Giza and the Sphinx.", image:"https://picsum.photos/400/300?random=15", tags:["africa","history","city","culture"], youtubeVideoId:"v_T_gceg_TE" },
  { name:"Goa, India", description:"Pristine beaches, nightlife, and Portuguese heritage.", image:"https://picsum.photos/400/300?random=16", tags:["asia","beach","party","culture"], youtubeVideoId:"g-j9k9s_NcA" },
  { name:"Jaipur, India", description:"The Pink City, famous for forts and palaces.", image:"https://picsum.photos/400/300?random=17", tags:["asia","city","history","culture"], youtubeVideoId:"z-a_60lC_Z8" },
  { name:"Kerala, India", description:"God’s Own Country with serene backwaters.", image:"https://picsum.photos/400/300?random=18", tags:["asia","nature","relaxation","boat"], youtubeVideoId:"VX-D4w3qr4w" },
  { name:"Queenstown, New Zealand", description:"Adventure capital of the world.", image:"https://picsum.photos/400/300?random=19", tags:["oceania","adventure","mountains","nature"], youtubeVideoId:"NpD-YaI_p-E" },

  { name:"Machu Picchu, Peru", description:"Ancient Incan citadel high in the Andes.", image:"https://picsum.photos/400/300?random=20", tags:["south america","history","mountains","adventure"], youtubeVideoId:"cn1A_a-b2pc" },
  { name:"Santorini, Greece", description:"Whitewashed villages and stunning sunsets.", image:"https://picsum.photos/400/300?random=21", tags:["europe","beach","romance","city"], youtubeVideoId:"MLpWRcr4i4A" },
  { name:"Serengeti National Park, Tanzania", description:"Ultimate safari experience.", image:"https://picsum.photos/400/300?random=22", tags:["africa","nature","safari","adventure"], youtubeVideoId:"VL3n4jYfn4Y" },
  { name:"New York City, USA", description:"The city that never sleeps.", image:"https://picsum.photos/400/300?random=23", tags:["usa","city","culture","food"], youtubeVideoId:"sH_T2C50fP8" },
  { name:"Bangkok, Thailand", description:"Bustling street life and temples.", image:"https://picsum.photos/400/300?random=24", tags:["asia","city","food","culture"], youtubeVideoId:"S-7p_TaEjd4" },
  { name:"Dubai, UAE", description:"Luxury skyscrapers and desert beauty.", image:"https://picsum.photos/400/300?random=25", tags:["asia","city","luxury","modern"], youtubeVideoId:"sS_YL9vV3bA" },
  { name:"Rio de Janeiro, Brazil", description:"Carnival and iconic beaches.", image:"https://picsum.photos/400/300?random=26", tags:["south america","city","beach","party"], youtubeVideoId:"3V_G1-ljY-s" },
  { name:"Prague, Czech Republic", description:"Fairytale Gothic architecture.", image:"https://picsum.photos/400/300?random=27", tags:["europe","city","history","art"], youtubeVideoId:"dPl6-Q1EZw4" },
  { name:"Hanoi, Vietnam", description:"Rich culture and old architecture.", image:"https://picsum.photos/400/300?random=28", tags:["asia","city","culture","food"], youtubeVideoId:"ugRummq0hAY" },
  { name:"Vancouver, Canada", description:"Mountains meet city life.", image:"https://picsum.photos/400/300?random=29", tags:["north america","city","nature","mountains"], youtubeVideoId:"q-jI4kO6vY0" },

  { name:"Amalfi Coast, Italy", description:"Cliffside villages and beaches.", image:"https://picsum.photos/400/300?random=30", tags:["europe","beach","nature","romance"], youtubeVideoId:"ckq1fFss20A" },
  { name:"Sydney, Australia", description:"Opera House and beaches.", image:"https://picsum.photos/400/300?random=31", tags:["oceania","city","beach","culture"], youtubeVideoId:"Rbh07590A4E" },
  { name:"Istanbul, Turkey", description:"City across two continents.", image:"https://picsum.photos/400/300?random=32", tags:["europe","asia","city","history"], youtubeVideoId:"LIaJM8VGr7E" },
  { name:"Marrakech, Morocco", description:"Colorful souks and markets.", image:"https://picsum.photos/400/300?random=33", tags:["africa","city","culture","market"], youtubeVideoId:"fStyJu2eGMk" },
  { name:"Reykjavik, Iceland", description:"Glaciers and Northern Lights.", image:"https://picsum.photos/400/300?random=34", tags:["europe","nature","adventure","northern lights"], youtubeVideoId:"dTrw2c4X12o" },
  { name:"Galapagos Islands, Ecuador", description:"Unique wildlife paradise.", image:"https://picsum.photos/400/300?random=35", tags:["south america","nature","wildlife","adventure"], youtubeVideoId:"Y-Nq_5u_d4M" },
  { name:"Seoul, South Korea", description:"Modern city meets tradition.", image:"https://picsum.photos/400/300?random=36", tags:["asia","city","modern","culture"], youtubeVideoId:"lZ-s9zFk-Fk" },
  { name:"Amsterdam, Netherlands", description:"Canals and art heritage.", image:"https://picsum.photos/400/300?random=37", tags:["europe","city","art","culture"], youtubeVideoId:"M-ON-ICHH0I" },
  { name:"Cape Town, South Africa", description:"Table Mountain views.", image:"https://picsum.photos/400/300?random=38", tags:["africa","city","nature","mountains"], youtubeVideoId:"o2d_aVHyP5o" },
  { name:"Venice, Italy", description:"Canals and gondolas.", image:"https://picsum.photos/400/300?random=39", tags:["europe","city","romance","history"], youtubeVideoId:"cyG2iR32j6c" },

  { name:"The Great Wall, China", description:"Ancient fortifications.", image:"https://picsum.photos/400/300?random=40", tags:["asia","history","mountains","adventure"], youtubeVideoId:"EotbKqZm8R4" },
  { name:"Petra, Jordan", description:"Ancient city carved in stone.", image:"https://picsum.photos/400/300?random=41", tags:["asia","history","adventure","desert"], youtubeVideoId:"ixg_iVDRryI" },
  { name:"Banff National Park, Canada", description:"Turquoise lakes and peaks.", image:"https://picsum.photos/400/300?random=42", tags:["north america","nature","mountains","adventure"], youtubeVideoId:"76k7t1-G_wE" },
  { name:"Lisbon, Portugal", description:"Historic coastal capital.", image:"https://picsum.photos/400/300?random=43", tags:["europe","city","culture","food"], youtubeVideoId:"l-iDS9341Gs" },
  { name:"Angkor Wat, Cambodia", description:"Massive ancient temple complex.", image:"https://picsum.photos/400/300?random=44", tags:["asia","history","culture","temple"], youtubeVideoId:"kvyQZw4442g" },
  { name:"London, United Kingdom", description:"Historic global city.", image:"https://picsum.photos/400/300?random=45", tags:["europe","city","history","culture"], youtubeVideoId:"45ETZ1xvHS0" },
  { name:"Scottish Highlands, Scotland", description:"Rugged landscapes and lochs.", image:"https://picsum.photos/400/300?random=46", tags:["europe","nature","mountains","history"], youtubeVideoId:"OwPaU0o4_ko" },
  { name:"Bagan, Myanmar", description:"Thousands of ancient temples.", image:"https://picsum.photos/400/300?random=47", tags:["asia","history","culture","temple"], youtubeVideoId:"8hMcPZtCgqQ" },
  { name:"Havana, Cuba", description:"Vintage charm and music.", image:"https://picsum.photos/400/300?random=48", tags:["north america","city","culture","history"], youtubeVideoId:"J9eA14f-oSM" },
  { name:"Buenos Aires, Argentina", description:"Tango and European architecture.", image:"https://picsum.photos/400/300?random=49", tags:["south america","city","culture","food"], youtubeVideoId:"YS354So8i7c" }
];

async function seed() {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/traveldb");
    console.log("✅ MongoDB connected (traveldb)");

    await Destination.deleteMany();
    await Destination.insertMany(destinations);

    console.log("✅ ALL 49 DESTINATIONS INSERTED SUCCESSFULLY");
    process.exit();
  } catch (error) {
    console.error("❌ Error seeding destinations:", error);
    process.exit(1);
  }
}

seed();
