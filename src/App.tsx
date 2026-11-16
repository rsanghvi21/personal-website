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
    href: "https://devpost.com/software/distill-fnk4as",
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
      I'm a computer science and engineering student at Ohio State, specializing in AI with a minor in business. I work across
      three areas: full-stack development, infrastructure, and AI engineering.
    </p>
    <p>
      Full stack: I maintain the robotics store web app that 400+ first-year engineering students order parts from, adding the
      features students and faculty ask for in Vue, TypeScript, and Node. At hackathons I've built React and FastAPI apps on
      PostgreSQL and Supabase.
    </p>
    <p>
      Infrastructure: I run that same app's AWS setup with Terraform and Docker, including ECS, RDS, Lambda, and CloudWatch. At
      Smucker I wrote a PowerShell pipeline on Intune and Autopilot that took device rollouts from 40 a month to 200 across 17
      sites, and I led the move to a new Zabbix monitoring instance. I'm an AWS Certified Cloud Practitioner.
    </p>
    <p>
      AI engineering: Distill fine-tunes BERT to cut LLM prompts by 68%, LeadForge coordinates six LangGraph agents, and BuckeyeGrub
      plans meals with Gemini. At DXFactor I connected Whisper and GPT to a voice chatbot inside a Quest 3 VR app.
    </p>
    <p>I also teach C/C++ and MATLAB labs and mentor FIRST robotics teams.</p>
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
      socials={[
        { label: "GitHub", href: "https://github.com/rsanghvi21" },
        { label: "LinkedIn", href: "https://www.linkedin.com/in/rahul-sanghvi-" },
      ]}
      onThemeChange={syncPageTheme}
    />
  )
}
