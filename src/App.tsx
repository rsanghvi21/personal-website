import QuietPortfolio, { type QuietProject, type QuietRole } from "./components/quiet-portfolio"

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
      "Compresses LLM prompts before they reach the model. A fine-tuned BERT token classifier drops filler, which cuts prompts by 68% while keeping 99% accuracy on LongBench V2. Built with two teammates at NexHacks at Carnegie Mellon, where it placed 3rd in The Token Company sponsor track.",
    year: "2026",
    tags: ["PyTorch", "BERT", "LLMs"],
    hue: 205,
  },
  {
    name: "Donor impact platform",
    description:
      "Built in 24 hours by a team of four at JPMorganChase's Code for Good, for the Sturge-Weber Foundation. It shows donors where their money goes and drafts outreach messages from the foundation's approved stories, which staff review before anything is sent.",
    year: "2026",
    tags: ["React", "Supabase", "RAG"],
    hue: 170,
  },
  {
    name: "BuckeyeGrub",
    description:
      "Meal planner for Ohio State dining halls. It pulls the real menus and builds a day of meals that hits your calorie and protein targets.",
    year: "2026",
    tags: ["TypeScript", "Gemini"],
    href: "https://github.com/rsanghvi21/buckeyegrub",
    hue: 0,
  },
  {
    name: "LeadForge",
    description:
      "Six agents that find sales leads, research them, write outreach, and book meetings. Built at Hack OHI/O with LangGraph, FastAPI and React.",
    year: "2025",
    tags: ["LangGraph", "FastAPI", "AWS"],
    hue: 30,
  },
  {
    name: "Claude Translator",
    description:
      "Upload text or a PDF in any language and get back a bilingual PDF with the original and the English translation side by side.",
    year: "2025",
    tags: ["Next.js", "TypeScript"],
    href: "https://github.com/rsanghvi21/TranslationApp",
    hue: 25,
  },
  {
    name: "GradeFlow",
    description: "Grades student assignments against an uploaded rubric and writes feedback for each criterion.",
    year: "2025",
    tags: ["React", "OpenAI"],
    href: "https://github.com/rsanghvi21/GradeFlow.ai",
    hue: 260,
  },
  {
    name: "Autonomous robot",
    description:
      "Course robot for First-Year Engineering that runs a course on its own using sensors and encoders. I wrote the C++, helped with the CAD, and did the soldering.",
    year: "2025",
    tags: ["C++", "Hardware"],
    href: "https://github.com/rsanghvi21/F1Robot2025",
    hue: 140,
  },
]

const about = (
  <>
    <p>
      I'm a computer science and engineering student at Ohio State, specializing in AI with a minor in business. Most of what I
      build involves putting language models to work, and then setting up the infrastructure that keeps those tools running.
    </p>
    <p>
      This past summer at Smucker I wrote a PowerShell pipeline with Intune and Autopilot that took device rollouts from 40 a month
      to 200 across 17 sites. At Ohio State I help run the AWS setup behind the engineering robotics store, using Terraform, ECS,
      and RDS, and I teach C/C++ and MATLAB labs. Before that I built VR apps in Unity for the Meta Quest 3.
    </p>
    <p>
      I'm an AWS Certified Cloud Practitioner, and I've mentored FIRST robotics teams since 2024. Most days I'm writing Python,
      TypeScript, or C++.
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
      avatar={<Monogram />}
      currentRole={currentRole}
      previousRoles={previousRoles}
      about={about}
      projects={projects}
      essays={[]}
      socials={[
        { label: "GitHub", href: "https://github.com/rsanghvi21" },
        { label: "LinkedIn", href: "https://www.linkedin.com/in/rahul-sanghvi-" },
      ]}
      onThemeChange={syncPageTheme}
    />
  )
}
