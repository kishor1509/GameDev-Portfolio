export default function GameDevPortfolio() {
  const projects = [
    {
      title: "Prison Simulation",
      category: "FULL PRISON EXPERIENCE",
      desc: "A deeply immersive prison simulator featuring sentencing, gang systems, prison routines, NPC relationships, economy systems, combat, open-world freedom, and dynamic AI behavior.",
    },
    {
      title: "Thunder",
      category: "RETRO FUTURISTIC PUZZLE ADVENTURE",
      desc: "A cinematic puzzle escape adventure blending retro futuristic aesthetics with atmospheric storytelling and immersive gameplay mechanics.",
    },
    {
      title: "Survival City",
      category: "OPEN WORLD ACTION",
      desc: "A GTA-inspired city recreation with gun combat, vehicle systems, NPC interactions, police mechanics, and open-world gameplay freedom.",
    },
    {
      title: "Run Against AI",
      category: "AI DRIVEN ENDLESS RUNNER",
      desc: "An endless runner where artificial intelligence dynamically creates obstacle layouts in real time based on player behavior and skill adaptation.",
    },
    {
      title: "Medival Hero",
      category: "RPG VILLAGE EXPERIENCE",
      desc: "Protect a medieval village through quests, combat, exploration, and meaningful interactions while fighting dangerous creatures.",
    },
    {
      title: "Crime City",
      category: "SUPERHERO OPEN WORLD",
      desc: "A superhero action game inspired by Spider-Man gameplay featuring city traversal, combat systems, and cinematic action experiences.",
    },
  ];

  const skills = [
    "Unity Engine",
    "Game Programming",
    "Photon Server",
    "Playfab",
    "Perforce",
    "Gameplay Systems",
    "AI Systems",
    "Multiplayer",
    "Game Design",
  ];

  return (
    <>
      <style>{`
        @keyframes float {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-12px); }
          100% { transform: translateY(0px); }
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(40px);
          }
          to {
            opacity: 1;
            transform: translateY(0px);
          }
        }

        @keyframes shine {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(100%);
          }
        }
      `}</style>
    <div className="min-h-screen bg-[#0A0A0A] text-[#F5F5F5] overflow-hidden selection:bg-[#D4AF37] selection:text-black">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#D4AF3715,transparent_35%),linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:80px_80px]"></div>

      <div className="relative z-10">
        <nav className="flex justify-between items-center px-8 lg:px-16 py-8 border-b border-[#D4AF37]/10 backdrop-blur-xl sticky top-0 bg-[#0A0A0A]/80 z-50">
          <div>
            <h1 className="text-2xl md:text-3xl font-black tracking-tight">
              KISHOR<span className="text-[#D4AF37]">.</span>
            </h1>
            <p className="text-xs tracking-[0.4em] text-[#888] mt-1 uppercase">
              Unity Developer
            </p>
          </div>

          <div className="hidden md:flex gap-10 uppercase text-sm tracking-[0.25em] text-[#999] font-medium">
            <a href="#about" className="hover:text-[#D4AF37] transition duration-300">About</a>
            <a href="#projects" className="hover:text-[#D4AF37] transition duration-300">Projects</a>
            <a href="#skills" className="hover:text-[#D4AF37] transition duration-300">Skills</a>
            <a href="#contact" className="hover:text-[#D4AF37] transition duration-300">Contact</a>
          </div>
        </nav>

        <section className="min-h-screen flex items-center px-8 lg:px-16 py-20">
          <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-[1.2fr_0.8fr] gap-16 items-center relative">
            <div>
              <p className="uppercase tracking-[0.5em] text-[#D4AF37] text-sm mb-8 font-semibold">
                Senior Unity Game Developer
              </p>

              <h1 className="text-6xl md:text-8xl font-black leading-[0.9] tracking-tight mb-10 uppercase animate-[fadeIn_1s_ease]">
                Building
                <span className="block text-[#D4AF37]">Playable</span>
                Worlds
              </h1>

              <p className="text-xl text-[#A1A1A1] leading-relaxed max-w-2xl mb-12 font-light">
                Unity developer with 4 years of experience building cinematic gameplay systems, open-world mechanics, multiplayer architecture, AI-driven experiences, and production-ready game systems. Previously worked at Onami Games.
              </p>

              <div className="flex flex-wrap gap-5">
                <a
                  href="#projects"
                  className="px-8 py-4 bg-[#D4AF37] text-black font-black uppercase tracking-[0.2em] text-sm rounded-none hover:scale-105 transition duration-300"
                >
                  Explore Work
                </a>

                <a
                  href="#contact"
                  className="px-8 py-4 border border-[#F5F5F5]/20 text-[#F5F5F5] font-black uppercase tracking-[0.2em] text-sm hover:border-[#D4AF37] hover:text-[#D4AF37] transition duration-300"
                >
                  Contact
                </a>
              </div>
            </div>

            <div className="relative animate-[float_6s_ease-in-out_infinite]">
              <div className="border border-[#D4AF37]/30 p-10 bg-gradient-to-b from-[#121212] to-[#0A0A0A] shadow-[0_0_60px_rgba(212,175,55,0.08)] backdrop-blur-xl">
                <div className="flex justify-between items-start mb-12">
                  <div>
                    <p className="text-[#777] uppercase tracking-[0.3em] text-xs mb-3">
                      Experience
                    </p>
                    <h2 className="text-5xl font-black text-[#D4AF37]">
                      4+
                    </h2>
                    <p className="text-[#999] uppercase tracking-[0.2em] text-sm mt-2">
                      Years in Unity
                    </p>
                  </div>

                  <div className="text-right">
                    <p className="text-[#777] uppercase tracking-[0.3em] text-xs mb-3">
                      Studio
                    </p>
                    <h3 className="text-2xl font-bold">
                      Onami Games
                    </h3>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="border border-white/10 p-6 hover:border-[#D4AF37]/30 transition duration-300">
                    <p className="text-[#777] text-xs uppercase tracking-[0.3em] mb-2">
                      Expertise
                    </p>
                    <h4 className="text-2xl font-bold">
                      Gameplay Programming
                    </h4>
                  </div>

                  <div className="border border-white/10 p-6 hover:border-[#D4AF37]/30 transition duration-300">
                    <p className="text-[#777] text-xs uppercase tracking-[0.3em] mb-2">
                      Specialization
                    </p>
                    <h4 className="text-2xl font-bold">
                      AI + Open World Systems
                    </h4>
                  </div>

                  <div className="border border-white/10 p-6 hover:border-[#D4AF37]/30 transition duration-300">
                    <p className="text-[#777] text-xs uppercase tracking-[0.3em] mb-2">
                      Technologies
                    </p>
                    <h4 className="text-2xl font-bold">
                      Photon • Playfab • Perforce
                    </h4>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="px-8 lg:px-16 py-28 border-t border-white/5">
          <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16">
            <div>
              <p className="text-[#D4AF37] uppercase tracking-[0.4em] text-sm mb-5 font-semibold">
                About
              </p>

              <h2 className="text-5xl md:text-7xl font-black uppercase leading-none tracking-tight">
                Professional Unity Development
              </h2>
            </div>

            <div className="space-y-8 text-[#A5A5A5] text-xl leading-relaxed font-light">
              <p>
                I specialize in creating immersive gameplay experiences with a strong focus on gameplay programming, multiplayer systems, AI-driven mechanics, and open-world gameplay architecture.
              </p>

              <p>
                My development process focuses on scalability, responsive gameplay feel, cinematic presentation, and systems that create meaningful player interactions.
              </p>

              <p>
                From prison simulations to adaptive AI gameplay systems, I build projects designed to feel ambitious, polished, and memorable.
              </p>
            </div>
          </div>
        </section>

        <section id="projects" className="px-8 lg:px-16 py-28 border-t border-white/5">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col lg:flex-row justify-between gap-10 mb-20">
              <div>
                <p className="text-[#D4AF37] uppercase tracking-[0.4em] text-sm mb-5 font-semibold">
                  Selected Projects
                </p>

                <h2 className="text-5xl md:text-7xl font-black uppercase leading-none tracking-tight">
                  Top Works
                </h2>
              </div>

              <p className="max-w-xl text-[#9A9A9A] text-lg leading-relaxed font-light">
                A collection of gameplay-focused Unity projects showcasing immersive systems, AI mechanics, cinematic gameplay, multiplayer architecture, and open-world experiences.
              </p>
            </div>

            <div className="space-y-8">
              {projects.map((project, index) => (
                <div
                  key={index}
                  className="group border border-white/10 hover:border-[#D4AF37]/50 p-8 lg:p-12 bg-gradient-to-br from-[#111111] to-[#0B0B0B] hover:-translate-y-2 hover:shadow-[0_0_50px_rgba(212,175,55,0.12)] transition duration-500"
                >
                  <div className="grid lg:grid-cols-[120px_1fr] gap-10 items-start">
                    <div>
                      <span className="text-6xl font-black text-[#D4AF37]/30 group-hover:text-[#D4AF37] transition duration-300">
                        0{index + 1}
                      </span>
                    </div>

                    <div>
                      <p className="text-[#D4AF37] text-xs uppercase tracking-[0.35em] mb-4 font-semibold">
                        {project.category}
                      </p>

                      <h3 className="text-4xl md:text-5xl font-black uppercase mb-6 tracking-tight group-hover:translate-x-2 transition duration-300">
                        {project.title}
                      </h3>

                      <p className="text-[#9A9A9A] text-lg leading-relaxed max-w-4xl font-light">
                        {project.desc}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="skills" className="px-8 lg:px-16 py-28 border-t border-white/5">
          <div className="max-w-7xl mx-auto">
            <div className="mb-16">
              <p className="text-[#D4AF37] uppercase tracking-[0.4em] text-sm mb-5 font-semibold">
                Expertise
              </p>

              <h2 className="text-5xl md:text-7xl font-black uppercase leading-none tracking-tight">
                Core Skills
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/10 border border-white/10 shadow-[0_0_40px_rgba(212,175,55,0.05)]">
              {skills.map((skill, index) => (
                <div
                  key={index}
                  className="bg-[#101010] p-8 hover:bg-[#161616] hover:text-[#D4AF37] hover:scale-[1.02] transition duration-300"
                >
                  <h3 className="text-2xl font-bold uppercase tracking-tight">
                    {skill}
                  </h3>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="px-8 lg:px-16 py-28 border-t border-white/5">
          <div className="max-w-5xl mx-auto text-center">
            <p className="text-[#D4AF37] uppercase tracking-[0.4em] text-sm mb-5 font-semibold">
              Contact
            </p>

            <h2 className="text-5xl md:text-8xl font-black uppercase leading-none tracking-tight mb-10">
              Let’s Build
              <span className="block text-[#D4AF37]">Something Great</span>
            </h2>

            <p className="text-[#9A9A9A] text-xl leading-relaxed max-w-3xl mx-auto mb-14 font-light">
              Available for freelance projects, gameplay programming roles, multiplayer systems development, and professional Unity game production.
            </p>

            <div className="grid md:grid-cols-4 gap-px bg-white/10 border border-white/10 shadow-[0_0_40px_rgba(212,175,55,0.06)]">
              <a href="mailto:your@email.com" className="bg-[#101010] p-8 hover:bg-[#161616] hover:text-[#D4AF37] hover:scale-[1.02] transition duration-300">
                <p className="text-xs uppercase tracking-[0.3em] text-[#777] mb-3">Email</p>
                <h3 className="text-xl font-bold">Mail</h3>
              </a>

              <a href="https://linkedin.com/in/yourprofile" className="bg-[#101010] p-8 hover:bg-[#161616] hover:text-[#D4AF37] hover:scale-[1.02] transition duration-300">
                <p className="text-xs uppercase tracking-[0.3em] text-[#777] mb-3">LinkedIn</p>
                <h3 className="text-xl font-bold">Profile</h3>
              </a>

              <a href="https://discord.gg/yourdiscord" className="bg-[#101010] p-8 hover:bg-[#161616] hover:text-[#D4AF37] hover:scale-[1.02] transition duration-300">
                <p className="text-xs uppercase tracking-[0.3em] text-[#777] mb-3">Discord</p>
                <h3 className="text-xl font-bold">Community</h3>
              </a>

              <a href="https://fiverr.com/yourprofile" className="bg-[#101010] p-8 hover:bg-[#161616] hover:text-[#D4AF37] hover:scale-[1.02] transition duration-300">
                <p className="text-xs uppercase tracking-[0.3em] text-[#777] mb-3">Fiverr</p>
                <h3 className="text-xl font-bold">Freelance</h3>
              </a>
            </div>
          </div>
        </section>

        <footer className="px-8 py-10 border-t border-white/5 text-center text-[#666] text-sm uppercase tracking-[0.3em] relative overflow-hidden">
          <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent,rgba(212,175,55,0.06),transparent)] animate-[shine_6s_linear_infinite]"></div><span className="relative z-10">Kishor G • Senior Unity Game Developer</span>
        </footer>
      </div>
    </div>
    </>
  );
}
