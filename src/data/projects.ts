export type Project = {
  slug: string;
  name: string;
  tagline: string;
  image?: string;
  type: "Solo" | "Team";
  myPart: string;
  stack: string[];
  description: string;
  liveUrl?: string;
  clientRepo: string;
  challenges: string[];
  future: string[];
};

export const projects: Project[] = [
  {
    slug: "jontrolagbe",
    name: "JontroLagbe",
    tagline: "Rent the right equipment, only when you need it",
    image: "/images/projects/jontrolagbe.png",
    type: "Solo",
    myPart: "I built the full project: design, client, server, payments.",
    stack: [
      "Next.js",
      "TypeScript",
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "Better Auth",
      "Stripe",
    ],
    description:
      "A marketplace where customers find and rent equipment, and owners list and manage their own. It has customer, owner and admin roles, and every owner listing is approved by an admin first. Customers can search, filter by category, price and availability, save favourites, book, and pay with Stripe.",
    liveUrl: "https://jontrolagbe.vercel.app",
    clientRepo: "https://github.com/FayroSyrup/JontroLagbe_ClientSide",
    challenges: [
      "Double booking. Two people could book the same equipment for the same dates. I fixed it by checking availability on the server before saving a booking.",
      "Trusting the price. A price sent from the browser can be changed by anyone. I moved price calculation to the server and confirmed the Stripe payment there before a booking counted.",
      "Three roles. Customer, owner and admin see different things, and owner listings need approval. Keeping that clean in both the pages and the API took the most time.",
    ],
    future: [
      "Reviews and ratings for equipment and owners",
      "Chat between customer and owner",
      "Map-based search near me",
      "Email and push notifications",
      "Payout reports for owners",
    ],
  },
  {
    slug: "kindcircle",
    name: "KindCircle",
    tagline: "Small acts. Big change in your area",
    image: "/images/projects/kindcircle.png",
    type: "Solo",
    myPart: "I built the full project: client, server and login.",
    stack: [
      "Next.js",
      "React",
      "Tailwind CSS",
      "DaisyUI",
      "Better Auth",
      "Express",
      "MongoDB",
    ],
    description:
      "A community platform to find, create and join local social-service events like cleanups, clothing drives and tree planting. Users can manage their own events, search and filter upcoming ones, join with one click, and see the events they joined.",
    liveUrl: "https://kindcircle-client-inky.vercel.app",
    clientRepo: "https://github.com/FayroSyrup/KindCircle_clientSide_PH_B14_A8",
    challenges: [
      "Protecting routes. Hiding a page in the UI is not enough, so I verify the JWT on the server for every protected request.",
      "Own events only. A user must only edit or delete their own events, so I added an ownership check on the server.",
      "Search, type filter and joined state together. Keeping the list correct after every action needed extra care.",
    ],
    future: [
      "Event image upload",
      "Map location for every event",
      "Participant limits and reminders",
      "Comments and photos after an event",
    ],
  },
  {
    slug: "mission-control-jr",
    name: "Mission Control Jr",
    tagline: "Missions powered by real NASA data",
    image: "/images/projects/mission-control-jr.png",
    type: "Team",
    myPart:
      "Team project for NASA Space Apps 2026. I worked on the AI mission, The Greenhouse Promise.",
    stack: [], // add the real stack here, for example "React", "Netlify"
    description:
      "A set of missions built on real NASA data for the NASA Space Apps Challenge 2026. The Greenhouse Promise is the AI mission, about growing plants in space.",
    liveUrl: "https://mission-control-jr.netlify.app/",
    clientRepo: "https://github.com/asim-alam/Mission-Control-Jr",
    challenges: [
      "NASA data and papers are written for scientists. I had to read them slowly and pull out only what the mission needed.",
      "Two days is short. We had to decide fast what to build and what to leave out.",
      "Many people worked in one repo, so we agreed early on who touches which part.",
    ],
    future: [
      "More missions and more NASA datasets",
      "Check the AI mission against more NASA sources",
      "A smoother mobile experience",
    ],
  },
  {
    slug: "act-iii-hackathon",
    name: "AI Factory Quality and Maintenance Agent",
    tagline: "AMD Developer Hackathon ACT III prototype",
    image: "/images/projects/act-iii.png",
    type: "Team",
    myPart:
      "I built the frontend: dashboard, upload screen, approval screen, login and Docker setup.",
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Docker",
      "FastAPI",
      "LangGraph",
      "Supabase",
      "ChromaDB",
      "Groq",
    ],
    description:
      "An AI agent for factories. Staff upload a photo, sensor data or a document. The agent finds defects, checks company SOP documents, suggests an action, and a human approves or rejects it before any task is created.",
    liveUrl: "https://act-iii-hackathon-prototype.vercel.app/",
    clientRepo:
      "https://github.com/jannatmalaika01-alt/ACT-III-Hackathon-Prototype",
    challenges: [
      "The backend kept changing while I built the screens, so I connected to the real APIs early and fixed breaks fast.",
      "A judge must understand the screen in seconds. I added clear loading, error, success and low-confidence states.",
      "Five people each owned one piece. I left clear plug-in points in the frontend for the agent, model and backend.",
    ],
    future: [
      "Live sensor streams",
      "A stronger defect detection model",
      "Role-based approvals",
      "A history of past decisions",
    ],
  },
  {
    slug: "tom24-xai",
    name: "Tom24 XAI App",
    tagline: "A Python app built around Explainable AI",
    type: "Solo", // change to "Team" if others worked on it
    myPart: "I built and maintain this project.", // change if this is not true
    stack: ["Python"], // add the real libraries from requirements.txt
    description:
      "A Python application that explores Explainable AI (XAI), which means showing why an AI model made a certain decision. The code and setup steps are in the GitHub repository.",
    clientRepo: "https://github.com/FayroSyrup/Tom24_xai_app",
    challenges: [
      "Explaining a model decision in a way a normal user can follow.",
      "Keeping the app simple while the model behind it is complex.",
    ],
    future: [
      "Deploy a live demo",
      "Support more models",
      "Add more ways to view the explanations",
    ],
  },
    {
    slug: "tom24-xai",
    name: "Tom24 XAI App",
    tagline: "A Python app built around Explainable AI",
    type: "Solo", // change to "Team" if others worked on it
    myPart: "I built and maintain this project.", // change if this is not true
    stack: ["Python"], // add the real libraries from requirements.txt
    description:
      "A Python application that explores Explainable AI (XAI), which means showing why an AI model made a certain decision. The code and setup steps are in the GitHub repository.",
    clientRepo: "https://github.com/FayroSyrup/Tom24_xai_app",
    challenges: [
      "Explaining a model decision in a way a normal user can follow.",
      "Keeping the app simple while the model behind it is complex.",
    ],
    future: [
      "Deploy a live demo",
      "Support more models",
      "Add more ways to view the explanations",
    ],
  },
];
