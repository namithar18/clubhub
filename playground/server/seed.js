import mongoose from "mongoose";
import dotenv from "dotenv";
import Club from "./models/Club.js"; // adjust path if needed

dotenv.config();

mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    console.log("✅ Connected to MongoDB");

    await Club.deleteMany();

    await Club.insertMany([
      // 🧠 TECHNICAL CLUBS
      {
        emoji: "💻",
        name: "Epsilon",
        category: "Technical",
        description: "Coding and innovation club of PES University.",
        members: 120,
        tags: ["Programming", "Coding", "Projects"],
        about:
          "Epsilon is a hub for passionate coders and developers at PES University. We aim to enhance students’ coding skills through hackathons, coding marathons, and workshops. Our mission is to foster innovation through collaboration and technical excellence.",
        tagline: "Coding Beyond Limits",
      },
      {
        emoji: "🌳",
        name: "QForest",
        category: "Technical",
        description: "Quiz club for trivia and logical thinking enthusiasts.",
        members: 80,
        tags: ["Quiz", "Logic", "Knowledge"],
        about:
          "QForest is the place where curiosity meets intellect. We host weekly quizzes, logic puzzles, and competitive events that challenge your knowledge and reasoning. Join us to explore, learn, and have fun while expanding your mind.",
        tagline: "Think, Code, Solve",
      },
      {
        emoji: "🤖",
        name: "PES Robotics",
        category: "Technical",
        description:
          "Building robots and exploring automation & AI systems.",
        members: 150,
        tags: ["Robotics", "AI", "Automation"],
        about:
          "PES Robotics is dedicated to building innovative robots and exploring AI-driven automation. Our members work on hands-on robotics projects, AI vision systems, and participate in national-level robotics competitions.",
        tagline: "Innovation in Motion",
      },
      {
        emoji: "🎨",
        name: "Pixelate",
        category: "Technical",
        description:
          "Creative hub for photography, art, and digital design.",
        members: 100,
        tags: ["Photography", "Design", "Creativity"],
        about:
          "Pixelate is the creative heartbeat of PES University. We bring together photographers, designers, and artists to explore visual storytelling and digital design. Our club nurtures artistic expression through creative workshops and exhibitions.",
        tagline: "Design. Develop. Deliver.",
      },
      {
        emoji: "⚡",
        name: "IEEE",
        category: "Technical",
        description:
          "Advancing technology through innovation and collaboration.",
        members: 200,
        tags: ["Research", "Electronics", "Networking"],
        about:
          "IEEE PESU is dedicated to promoting technical research and innovation. We organize seminars, workshops, and paper presentations to encourage students to explore technology’s real-world applications.",
        tagline: "Advancing Technology for Humanity",
      },

      // 🎭 CULTURAL CLUBS
      {
        emoji: "🎤",
        name: "Pitch Please",
        category: "Cultural",
        description:
          "A cappella club of PES University — a blend of rhythm, harmony, and creativity.",
        members: 30,
        tags: ["Music", "A Cappella", "Performance"],
        about:
          "Pitch Please is PES University’s a cappella club that celebrates music without instruments. With pure vocals and creative arrangements, the club performs at campus events and inter-college fests, showcasing innovation and harmony in sound.",
        tagline: "Harmony in Every Note",
      },
      {
        emoji: "🎶",
        name: "Fantom",
        category: "Cultural",
        description:
          "The official Western Music Band of PES University. Known for its energetic live shows.",
        members: 25,
        tags: ["Music", "Band", "Western"],
        about:
          "Fantom is the face of Western music at PES University. The band brings together talented singers and instrumentalists who perform classic and contemporary hits, electrifying audiences with live performances and original compositions.",
        tagline: "Feel the Beat of PES",
      },
      {
        emoji: "💡",
        name: "TEDx PESU",
        category: "Cultural",
        description:
          "An independently organized TED event at PES University that spreads ideas worth sharing.",
        members: 40,
        tags: ["Innovation", "Talks", "Events"],
        about:
          "TEDxPESU is a platform for spreading ideas worth sharing. The club organizes TED-style talks by thought leaders, innovators, and students to inspire creativity, innovation, and dialogue on impactful topics.",
        tagline: "Ideas Worth Spreading",
      },
      {
        emoji: "🎷",
        name: "Saarang",
        category: "Cultural",
        description:
          "The Indian music club of PES University promoting classical and cultural music.",
        members: 20,
        tags: ["Indian Music", "Culture", "Club"],
        about:
          "Saarang preserves and promotes Indian classical and cultural music at PES University. The club performs Carnatic, Hindustani, and fusion pieces at university events, keeping traditions alive through soulful renditions.",
        tagline: "Keeping Traditions Alive",
      },

      // ⚽ SPORTS CLUBS
      {
        emoji: "🏀",
        name: "Mastadon Basketball Women",
        category: "Sports",
        description:
          "Basketball team representing PES University in tournaments.",
        members: 12,
        tags: ["Basketball", "Sports", "Team"],
        about:
          "Mastadon Basketball Women represents PES University in regional and national tournaments. The team emphasizes teamwork, endurance, and skill development through regular practice and inter-university competitions.",
        tagline: "Play with Passion",
      },
      {
        emoji: "🏸",
        name: "PESU Shuttlers Men",
        category: "Sports",
        description:
          "Badminton club with multiple state-level representations.",
        members: 10,
        tags: ["Badminton", "Men’s Team", "Sports"],
        about:
          "PESU Shuttlers Men’s club nurtures badminton talent through professional training and competitive play. Members have represented the university in several state-level events, showcasing agility and determination.",
        tagline: "Smash Your Limits",
      },
      {
        emoji: "🏸",
        name: "PESU Shuttlers Women",
        category: "Sports",
        description:
          "Women’s badminton club empowering athletes with passion and teamwork.",
        members: 10,
        tags: ["Badminton", "Women’s Team", "Sports"],
        about:
          "PESU Shuttlers Women’s team focuses on building strong, confident players through discipline and teamwork. The club encourages female athletes to participate in tournaments and promote women’s sports culture.",
        tagline: "Empowered Through Sport",
      },
      {
        emoji: "🤼",
        name: "Mastadon Kabaddi",
        category: "Sports",
        description:
          "Kabaddi team representing strength, agility, and competition.",
        members: 14,
        tags: ["Kabaddi", "Fitness", "Sports"],
        about:
          "Mastadon Kabaddi is known for its strength, coordination, and team strategy. The club trains athletes for competitive kabaddi events, reflecting the university’s commitment to physical excellence and sportsmanship.",
        tagline: "Strength. Spirit. Strategy.",
      },
    ]);

    console.log("🌱 All clubs seeded successfully!");
    process.exit(0);
  })
  .catch(err => console.error("❌ Error seeding data:", err));
