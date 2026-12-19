export const projects = [
  {
    id: 1,
    slug: 'ai-recipe-generator',
    title: 'AI Recipe Generator',
    description:
      'Generate recipe ideas from ingredients with AI, then organize meals with pantry management, weekly meal planning, and shopping lists.',
    image: '/images/projects/project6.jpg',
    category: 'Full Stack',
    technologies: ['React', 'Node.js', 'PostgreSQL', 'Google Gemini AI', 'Tailwind CSS'],
    demoUrl: 'https://ai-recipe-generator-omega-nine.vercel.app/',
    githubUrl: 'https://github.com/seid8974/ai-recipe-generator',
    caseStudy: {
      problem:
        'Planning meals around available ingredients and keeping track of groceries can take time.',
      contribution:
        'Built a full-stack recipe app that generates recipe ideas from ingredients and brings pantry tracking, weekly planning, and shopping lists together.',
      technicalChoices:
        'React and Tailwind CSS power the interface; Node.js and PostgreSQL support the application; Google Gemini AI generates recipe suggestions.',
      outcome:
        'The app brings ingredient-based recipe generation, pantry management, meal planning, and shopping lists into one workflow.',
    },
  },
  {
    id: 2,
    slug: 'weather-app',
    title: 'Modern Weather App',
    description:
      'Search for a city to see its current temperature, weather conditions, and matching weather icons.',
    image: '/images/projects/project5.jpg',
    category: 'Web Apps',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'Express', 'OpenWeather API'],
    demoUrl: 'https://weather-app-seid-rho.vercel.app',
    githubUrl: 'https://github.com/seid8974/weather-app-seid',
    caseStudy: {
      problem:
        'People need a quick way to look up current weather conditions for a city.',
      contribution:
        'Built a responsive weather app with city search and a clear display of current temperature and conditions.',
      technicalChoices:
        'The app uses HTML, CSS, and JavaScript for the interface, Node.js and Express for server-side work, and the OpenWeather API for weather data.',
      outcome:
        'A city search returns current weather conditions and matching icons in a responsive interface.',
    },
  },
  {
    id: 3,
    slug: 'chatify',
    title: 'Chatify',
    description:
      'A real-time chat app with instant messaging, typing indicators, read receipts, image sharing, and customizable themes.',
    image: '/images/optimized/project4.jpg',
    category: 'Full Stack',
    technologies: ['React', 'Node.js', 'Express', 'MongoDB', 'Socket.IO', 'Cloudinary'],
    githubUrl: 'https://github.com/seid8974/chatify',
    caseStudy: {
      problem:
        'A chat experience needs to show new messages and conversation activity without requiring users to refresh the page.',
      contribution:
        'Built a full-stack chat app with real-time messaging, typing indicators, read receipts, image sharing, and theme customization.',
      technicalChoices:
        'React handles the client interface; Node.js and Express provide the server; Socket.IO supports real-time events; MongoDB stores app data; Cloudinary handles shared images.',
      outcome:
        'The app combines real-time conversation updates, message status, image sharing, and customizable themes.',
    },
  },
];

export const categories = ['All', 'Web Apps', 'Full Stack'];
