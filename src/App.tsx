import QuietPortfolio, { type QuietProject, type QuietRole, type QuietSkillGroup } from "./components/quiet-portfolio"

// All site content lives here. Edit, push to main, and the site redeploys.

const currentRole: QuietRole = {
  title: "Teaching Assistant & Web Developer",
  company: "Ohio State, Engineering Education",
  period: "Aug 2025 – Present",
  location: "Columbus, OH",
}

const previousRoles: QuietRole[] = [
  {
    title: "IT Engineer Intern, Infrastructure",
    company: "The J.M. Smucker Co.",
    period: "May – Aug 2026",
    location: "Orrville, OH",
  },
  {
    title: "VR Developer Intern",
    company: "DXFactor",
    period: "Jun – Aug 2025",
    location: "Remote",
  },
  {
    title: "Electronics Assembler",
    company: "Darrah Electric Company",
    period: "Jun – Aug 2024",
    location: "Cleveland, OH",
  },
]

const projects: QuietProject[] = [
  {
    name: "Distill",
    description:
      "Distill compresses LLM prompts before they reach the model. A fine-tuned BERT token classifier removes filler words, cutting prompts by 68% while keeping 99% accuracy on LongBench V2. I co-built it with two teammates at NexHacks at Carnegie Mellon, where it placed 3rd in The Token Company sponsor track.",
    year: "2026",
    tags: ["PyTorch", "BERT", "LLMs"],
    href: "https://devpost.com/software/distill-fnk4as",
    hue: 205,
  },
  {
    name: "Donor impact platform",
    description:
      "I co-built this with three teammates in 24 hours at JPMorganChase's Code for Good for the Sturge-Weber Foundation. It shows donors where their money goes and drafts outreach messages from the foundation's approved stories, which staff review before anything is sent.",
    year: "2026",
    tags: ["React", "Supabase", "RAG"],
    hue: 170,
  },
  {
    name: "BuckeyeGrub",
    description:
      "BuckeyeGrub is a meal planner for Ohio State dining halls. It pulls the real menus and builds a day of meals that hits your calorie and protein targets.",
    year: "2026",
    tags: ["TypeScript", "Gemini"],
    href: "https://github.com/rsanghvi21/buckeyegrub",
    hue: 0,
  },
  {
    name: "LeadForge",
    description:
      "LeadForge uses six AI agents to find sales leads, research them, write outreach, and book meetings. I co-built it at Hack OHI/O with LangGraph, FastAPI, and React.",
    year: "2025",
    tags: ["LangGraph", "FastAPI", "AWS"],
    hue: 30,
  },
  {
    name: "Autonomous robot",
    description:
      "An autonomous robot for the First-Year Engineering program that completes a course on its own using sensors and encoders. I wrote the C++ code, helped with the CAD models, and did the soldering.",
    year: "2025",
    tags: ["C++", "Hardware"],
    href: "https://github.com/rsanghvi21/F1Robot2025",
    hue: 140,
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
      "Multi-Agent Systems (LangChain, LangGraph)",
      "TensorFlow",
      "PyTorch",
      "LLM Integration (Anthropic Claude, OpenAI GPT-4o, Google Gemini)",
      "Fine-Tuning (BERT)",
      "Prompt Engineering",
    ],
  },
  {
    label: "Backend & Web",
    items: ["React.js", "Vue.js", "Node.js", "FastAPI", "REST APIs", "Microservices"],
  },
  {
    label: "Cloud & DevOps",
    items: [
      "AWS Certified Cloud Practitioner",
      "EC2",
      "S3",
      "ECS",
      "DynamoDB",
      "Lambda",
      "CloudFront",
      "Terraform IaC",
      "Docker",
      "CI/CD (GitHub Actions)",
    ],
  },
]

const about = (
  <>
    <p>
      I'm a computer science and engineering student at Ohio State, specializing in AI with a minor in business. My work spans
      three areas: full-stack development, infrastructure, and AI engineering.
    </p>
    <p>
      On the full-stack side, I help maintain the robotics store website, where 400+ first-year engineering students order their
      parts. I add features that students and faculty request, using Vue, TypeScript, and Node. At hackathons, I've co-built React and
      FastAPI apps backed by PostgreSQL and Supabase.
    </p>
    <p>
      For infrastructure, I help manage the store's AWS environment with Terraform and Docker, including ECS, RDS, Lambda, and
      CloudWatch. At Smucker, I automated device rollouts across 17 sites. I'm also an AWS Certified Cloud Practitioner.
    </p>
    <p>
      In AI engineering, I co-built Distill, which uses a fine-tuned BERT model to cut LLM prompts by 68%, and LeadForge, a system
      of six LangGraph agents. I also built BuckeyeGrub, which plans meals with Gemini. At DXFactor, I connected Whisper and GPT to a
      voice chatbot inside a Quest 3 VR app.
    </p>
    <p>
      Outside of that, I teach C/C++ and MATLAB labs and mentor FIRST robotics teams. In my free time, I enjoy reading philosophy,
      making pizza, and playing pickleball.
    </p>
  </>
)

function Monogram() {
  return (
    <svg width={56} height={56} viewBox="0 0 56 56" role="img" aria-label="Rahul Sanghvi">
      <rect width="56" height="56" fill="#18181b" />
      <text
        x="28"
        y="34.5"
        textAnchor="middle"
        fontSize="19"
        fontWeight="600"
        fill="#fafafa"
        fontFamily="ui-sans-serif,system-ui,-apple-system,'Segoe UI',Arial,sans-serif"
        letterSpacing="-0.4"
      >
        RS
      </text>
    </svg>
  )
}

function syncPageTheme(theme: "light" | "dark") {
  document.documentElement.dataset.theme = theme
}

export default function App() {
  return (
    <QuietPortfolio
      name="Rahul"
      fullName="Rahul Sanghvi"
      tagline="I study computer science at Ohio State and build AI tools, along with the infrastructure they run on."
      location="Columbus, OH"
      timeZone="America/New_York"
      email="rahulksanghvi21@gmail.com"
      status="CSE at Ohio State, class of 2028"
      accent="#b4363f"
      defaultTheme="dark"
      avatar={<Monogram />}
      currentRole={currentRole}
      previousRoles={previousRoles}
      about={about}
      projects={projects}
      skills={skills}
      socials={[
        { label: "GitHub", href: "https://github.com/rsanghvi21" },
        { label: "LinkedIn", href: "https://www.linkedin.com/in/rahul-sanghvi-" },
      ]}
      onThemeChange={syncPageTheme}
    />
  )
}
