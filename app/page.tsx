export default function Home() {
  return (
    <main className="bg-gradient-to-br from-black via-slate-900 to-indigo-950 text-white">

      {/* NAVBAR */}
      <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50
        bg-white/10 backdrop-blur-xl px-6 py-3 rounded-full border border-white/10">
        <ul className="flex gap-6 text-sm text-gray-200">
          <li><a href="#about">About</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#certifications">Certifications</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      {/* HERO */}
      <section className="flex flex-col items-center justify-center text-center px-6 pt-24 pb-20">


        <h1 className="text-4xl md:text-6xl font-bold leading-tight">
          Hi, I’m <span className="text-violet-400">Harsha Dodda</span> 👋
        </h1>

        <p className="mt-4 max-w-2xl text-gray-300">
          A Computer Science student passionate about building scalable web
          applications 🌐 and intelligent software solutions 🤖.
        </p>

        <a
          href="#projects"
          className="mt-8 px-6 py-3 rounded-xl border border-violet-500 hover:bg-violet-600 transition"
        >
          Show my work →
        </a>
      </section>

      {/* ABOUT */}
      <section
        id="about"
        className="max-w-6xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-12 items-center"
      >
        <div>
          <h2 className="text-3xl font-semibold mb-6">About Me 👨‍💻</h2>
          <p className="text-gray-300 leading-relaxed">
            I’m pursuing B.Tech in Computer Science and Engineering.
            I enjoy learning new technologies, exploring AI concepts,
            and applying my knowledge through hands-on projects.
          </p>
        </div>

        {/* PERSON WORKING ON COMPUTER IMAGE */}
        <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6">
          <img
            src="https://images.unsplash.com/photo-1519389950473-47ba0277781c"
            alt="Person working on computer"
            className="rounded-2xl"
          />
        </div>
      </section>

      {/* SKILLS */}
      <section className="max-w-6xl mx-auto px-6 py-24">
        <h2 className="text-3xl font-semibold mb-8">My Tech Stack 🧠</h2>
        <div className="flex flex-wrap gap-3">
          {[
            "Java ",
            "Python ",
            "JavaScript ",
            "HTML & CSS ",
            "Flask ",
            "TensorFlow ",
            "OpenCV ",
            "MySQL ",
            "MongoDB ",
            "Git ",
          ].map(skill => (
            <span
              key={skill}
              className="px-4 py-2 bg-white/10 rounded-full hover:bg-violet-500/30 transition"
            >
              {skill}
            </span>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="max-w-6xl mx-auto px-6 py-24">
        <h2 className="text-3xl font-semibold mb-10">
          Projects 🚀
        </h2>

        <div className="grid md:grid-cols-2 gap-10">
          {/* BRAIN CT IMAGE PROJECT */}
          <ProjectCard
            image="/images/brain-ct.png"
            title="Multi-Modal Medical Diagnosis"
            desc="Deep learning system combining brain CT images, clinical notes, and lab data to improve disease diagnosis accuracy."
            tech="Python • TensorFlow • OpenCV"
          />

          <ProjectCard
            image="https://images.unsplash.com/photo-1555066931-4365d14bab8c"
            title="Expense Tracker Web App"
            desc="Web application for tracking expenses with interactive charts and secure storage."
            tech="Flask • SQLite • JavaScript"
          />

          <ProjectCard
            image="https://images.unsplash.com/photo-1517694712202-14dd9538aa97"
            title="Responsive Portfolio Website"
            desc="Personal portfolio website optimized for mobile and performance."
            tech="HTML • CSS • JavaScript"
          />

          <ProjectCard
            image="https://images.unsplash.com/photo-1605379399642-870262d3d051"
            title="Smart Library Management System"
            desc="System to manage book inventory, issue/return flow, and fine calculation."
            tech="Java"
          />
        </div>
      </section>

      {/* CERTIFICATIONS */}
      <section id="certifications" className="max-w-6xl mx-auto px-6 py-24">
        <h2 className="text-3xl font-semibold mb-10">
          Certifications 🎓
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          <CertCard title="Networking Essentials" org="Cisco Networking Academy" />
          <CertCard title="Azure Fundamentals" org="Microsoft" />
          <CertCard title="DSA in Python" org="Udemy" />
          <CertCard title="Blockchain Basics" org="POSTECH" />
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="text-center py-28">
        <h2 className="text-4xl font-bold">
          Ready to build something amazing? ✨
        </h2>
        <p className="mt-4 text-gray-400">
          Let’s connect and discuss ideas or opportunities.
        </p>

        <a
          href="mailto:doddaharsha543543@gmail.com?subject=Let’s%20Connect"
          className="inline-block mt-10 px-8 py-4 rounded-xl bg-violet-600 hover:bg-violet-700 transition"
        >
          Let’s get in touch ✉️
        </a>
      </section>

      <footer className="text-center text-gray-500 pb-6">
        © 2025 Harsha Vardhan Dodda
      </footer>
    </main>
  );
}

/* COMPONENTS */

function ProjectCard({
  image,
  title,
  desc,
  tech,
}: {
  image: string;
  title: string;
  desc: string;
  tech: string;
}) {
  return (
    <div className="bg-white/5 backdrop-blur-xl rounded-2xl overflow-hidden hover:scale-[1.02] transition">
      <img src={image} alt={title} className="w-full h-48 object-cover" />
      <div className="p-6">
        <h3 className="text-xl font-semibold">{title}</h3>
        <p className="mt-3 text-gray-300">{desc}</p>
        <p className="mt-4 text-sm text-violet-400">{tech}</p>
      </div>
    </div>
  );
}

function CertCard({ title, org }: { title: string; org: string }) {
  return (
    <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6">
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="text-gray-400 mt-2">{org}</p>
    </div>
  );
}
