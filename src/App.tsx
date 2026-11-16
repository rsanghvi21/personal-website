import QuietPortfolio, {
  type QuietBook,
  type QuietHighlight,
  type QuietProject,
  type QuietRole,
  type QuietSkillGroup,
} from "./components/quiet-portfolio"

// All site content lives here. Edit, push to main, and the site redeploys.

const currentRoles: QuietRole[] = [
  {
    title: "Teaching Assistant & Web Developer",
    company: "Ohio State, Engineering Education",
    period: "Aug 2025 – Present",
    location: "Columbus, OH",
    summary:
      "Help maintain the robotics store website used by 400+ students and its AWS setup, and teach C/C++ and MATLAB labs to 115+ students.",
  },
  {
    title: "Mentor",
    company: "FIRST Robotics, STEMstangs",
    period: "Apr 2024 – Present",
    href: "https://stemstangs.com/",
    summary: (
      <>
        Mentor students on the{" "}
        <a href="https://stemstangs.com/" target="_blank" rel="noreferrer">
          STEMstangs
        </a>{" "}
        FIRST robotics team.
      </>
    ),
  },
]

const previousRoles: QuietRole[] = [
  {
    title: "IT Engineer Intern, Infrastructure",
    company: "The J.M. Smucker Co.",
    period: "May – Aug 2026",
    location: "Orrville, OH",
    summary: "Automated hardware rollout, scaling from 40 to 200 devices a month across 17 sites.",
  },
  {
    title: "VR Developer Intern",
    company: "DXFactor",
    period: "Jun – Aug 2025",
    location: "Remote",
    summary: "Built Unity VR apps for Meta Quest 3, including a Whisper and GPT voice chatbot.",
  },
  {
    title: "Electronics Assembler",
    company: "Darrah Electric Company",
    period: "Jun – Aug 2024",
    location: "Cleveland, OH",
    summary: "Prepared heat sinks and pucks for semiconductor and power supply assemblies.",
  },
]

const projects: QuietProject[] = [
  {
    name: "Distill",
    summary: "Cuts LLM prompts by 68% with a fine-tuned BERT model. 3rd place in a NexHacks sponsor track.",
    description:
      "Distill compresses LLM prompts before they reach the model. A fine-tuned BERT token classifier removes filler words, cutting prompts by 68% while keeping 99% accuracy on LongBench V2. I co-built it with two teammates at NexHacks at Carnegie Mellon, where it placed 3rd in The Token Company sponsor track.",
    year: "2026",
    tags: ["PyTorch", "BERT", "LLMs"],
    href: "https://devpost.com/software/distill-fnk4as",
  },
  {
    name: "Understudy",
    summary: "Incident-response agent that tests every fix on live production twins before it touches production.",
    description:
      "When an alert fires, Understudy generates several candidate fixes, forks an isolated twin of production for each, mirrors live traffic into all of them, and scores the results against a shared set of invariants. The winning fix then goes to a Z3-backed safety kernel that can veto it before anything reaches production. I co-built it with a teammate for the Multi-App AI Agent Hackathon.",
    year: "2026",
    tags: ["Python", "AI agents", "Kubernetes", "Z3"],
    href: "https://github.com/Harikeshav-R/Understudy",
  },
  {
    name: "Donor impact platform",
    summary: "Donor portal, staff dashboard, and source-grounded SMS outreach for a nonprofit.",
    description:
      "The donor impact platform helps the Sturge-Weber Foundation show donors where their money goes. Donors get a portal with their giving history and impact, staff get a financial dashboard with a Sankey diagram of how donations flow to programs, and Gemini drafts SMS outreach grounded in the foundation's approved stories, which staff review before anything is sent. I co-built it with three teammates in 24 hours at JPMorganChase's Code for Good.",
    year: "2026",
    tags: ["React", "TypeScript", "Supabase", "Gemini", "pgvector"],
    href: "https://lnkd.in/p/d-7x4kgz",
  },
  {
    name: "BuckeyeGrub",
    summary: "Plans Ohio State dining hall meals around your calorie and protein targets.",
    description:
      "BuckeyeGrub is a meal planner for Ohio State dining halls. It pulls the real menus and builds a day of meals that hits your calorie and protein targets.",
    year: "2026",
    tags: ["TypeScript", "Gemini"],
    href: "https://github.com/rsanghvi21/buckeyegrub",
  },
  {
    name: "LeadForge",
    summary: "Six AI agents that find, research, and contact sales leads.",
    description:
      "LeadForge uses six AI agents to find sales leads, research them, write outreach, and book meetings. I co-built it at Hack OHI/O with LangGraph, FastAPI, and React.",
    year: "2025",
    tags: ["LangGraph", "FastAPI", "AWS"],
  },
  {
    name: "Autonomous robot",
    summary: "C++ robot for the Fundamentals of Engineering Honors design project.",
    description:
      "An autonomous robot for the Fundamentals of Engineering Honors (1282) design project that completes a course on its own using sensors and encoders. I wrote the C++ code, helped with the CAD models, and did the soldering. The team site covers the build, electrical system, code, and testing.",
    year: "2025",
    tags: ["C++", "Hardware", "CAD"],
    href: "https://u.osu.edu/feh250150f1/",
  },
]

const skills: QuietSkillGroup[] = [
  {
    label: "Languages",
    items: ["Python", "Java", "C/C++", "TypeScript", "JavaScript", "SQL (PostgreSQL)"],
  },
  {
    label: "AI / ML & LLMs",
    items: [
      "Multi-agent systems",
      "LangChain",
      "LangGraph",
      "TensorFlow",
      "PyTorch",
      "Hugging Face",
      "Claude",
      "GPT-4o",
      "Gemini",
      "Fine-tuning (BERT)",
      "Prompt engineering",
    ],
  },
  {
    label: "Backend & Web",
    items: ["React.js", "Vue.js", "Node.js", "FastAPI", "REST APIs", "Microservices", "Playwright"],
  },
  {
    label: "Cloud & DevOps",
    items: ["AWS", "EC2", "S3", "ECS", "DynamoDB", "Lambda", "CloudFront", "Terraform", "Docker", "CI/CD (GitHub Actions)"],
  },
]

// Newest first.
const highlights: QuietHighlight[] = [
  {
    title: "JPMorganChase Code for Good",
    detail: "24-hour build for the Sturge-Weber Foundation",
    date: "Nov 2026",
    href: "https://www.jpmorganchase.com/careers/explore-opportunities/programs/tfsg-hackathons",
  },
  {
    title: "AWS Certified Cloud Practitioner",
    detail: "Amazon Web Services",
    date: "Sep 2026",
    href: "https://cp.certmetrics.com/amazon/en/public/verify/credential/eff296120a524ab497caa85588d90c0d",
  },
  {
    title: "3rd place, The Token Company sponsor track",
    detail: "NexHacks at Carnegie Mellon, for Distill",
    date: "Jan 2026",
    href: "https://devpost.com/software/distill-fnk4as",
  },
]

const education: QuietRole[] = [
  {
    title: "B.S. Computer Science and Engineering",
    company: "The Ohio State University",
    period: "Aug 2024 – May 2028",
    location: "Columbus, OH",
    summary:
      "Specialization in AI, minor in business. GPA 3.7. Coursework includes data structures and algorithms, database systems, deep learning, full-stack web apps, low-level C, and computer organization.",
  },
]

// Reading tab. status: "read" or "want". The tab stays hidden while this list is empty.
const books: QuietBook[] = [
  { title: "Death", author: "Sadhguru", status: "read" },
  { title: "Karma", author: "Sadhguru", status: "read" },
  { title: "Raja Yoga", author: "Swami Vivekananda", status: "read" },
  { title: "Karma Yoga", author: "Swami Vivekananda", status: "read" },
  { title: "Bhakti Yoga", author: "Swami Vivekananda", status: "read" },
  { title: "Drg Drsya Viveka", status: "read" },
  { title: "A Manual of Self Unfoldment", author: "Swami Chinmayananda", status: "read" },
  { title: "Moments of Awakening: Vedantic Stories That Stir the Soul", author: "Swami Sarvapriyananda", status: "read" },
  { title: "Conversations on Mind and Consciousness", author: "Swami Sarvapriyananda", status: "read" },
  { title: "Conversations on Vedanta in Practice", author: "Swami Sarvapriyananda", status: "read" },
  { title: "The Gospel of Sri Ramakrishna", author: "Mahendranath Gupta", status: "read" },
  { title: "The Complete Works of Swami Vivekananda", author: "Swami Vivekananda", status: "read" },

  { title: "Aparokshanubhuti", author: "Adi Shankaracharya", status: "want" },
  { title: "Vedantasara", author: "Sadananda", status: "want" },
  { title: "Panchadasi", author: "Vidyaranya", status: "want" },
  { title: "Bhakti Schools of Vedanta", author: "Swami Tapasyananda", status: "want" },
  { title: "American Veda", author: "Philip Goldberg", status: "want" },
]

const about = (
  <>
    <p>
      I'm a computer science and engineering student at THE Ohio State University, specializing in AI with a minor in business. I work across
      full-stack development, infrastructure, and AI engineering: I help run a web app that hundreds of students use, manage the
      AWS setup behind it, and build AI tools at hackathons.
    </p>
    <p>
      In my free time, I enjoy reading, making{" "}
      <a href="https://doughguy.co/" target="_blank" rel="noreferrer">
        pizza
      </a>
      , and playing pickleball.
    </p>
  </>
)

function syncPageTheme(theme: "light" | "dark") {
  document.documentElement.dataset.theme = theme
}

export default function App() {
  return (
    <QuietPortfolio
      name="Rahul"
      fullName="Rahul Sanghvi"
      tagline="I study computer science at THE Ohio State University and work across full-stack development, infrastructure, and AI engineering."
      location="Cleveland, OH"
      timeZone="America/New_York"
      email="rahulksanghvi21@gmail.com"
      status="CSE at tOSU, class of 2028"
      accent="#b4363f"
      defaultTheme="dark"
      avatar="/rahul.jpg"
      currentRoles={currentRoles}
      previousRoles={previousRoles}
      about={about}
      projects={projects}
      skills={skills}
      highlights={highlights}
      education={education}
      books={books}
      socials={[
        { label: "GitHub", href: "https://github.com/rsanghvi21" },
        { label: "LinkedIn", href: "https://www.linkedin.com/in/rahul-sanghvi-" },
      ]}
      onThemeChange={syncPageTheme}
    />
  )
}
