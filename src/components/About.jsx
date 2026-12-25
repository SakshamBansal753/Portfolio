import { skillCategories } from '../../constants'
import HeroCube from './HeroCube'



const About = () => {

  return (
    <section
      id="about"
      className="
        relative overflow-hidden
        bg-black px-5 py-16 sm:px-6 sm:py-24 md:px-12 lg:px-20 lg:py-28
        max-w-full mx-0
      "
    >

      {/* Glow */}
      <div
        className="
          pointer-events-none
          absolute left-1/2 top-40
          h-[280px] w-[280px] sm:h-[500px] sm:w-[500px]
          -translate-x-1/2
          rounded-full
          bg-cyan-500/10
          blur-[140px]
        "
      />

      {/* Grid */}
      <div
        className="
          pointer-events-none
          absolute inset-0 opacity-[0.04]
          [background-image:linear-gradient(to_right,#ffffff22_1px,transparent_1px),linear-gradient(to_bottom,#ffffff22_1px,transparent_1px)]
          [background-size:60px_60px]
        "
      />

      <div className="relative z-10 setid">

        {/* Heading */}
        <p className="mb-4 text-xs sm:text-sm uppercase tracking-[0.3em] sm:tracking-[0.45em] text-white/40 hover:text-white-100">
          About Me
        </p>

        <div className="overflow-hidden flex justify-between">
          <div>
            <h1
              className="
                about-heading
                max-w-6xl
                text-3xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl
                font-black leading-[0.95] md:leading-[0.9]
                text-white
              "
            >
              Building scalable <br />
              products with code & creativity
            </h1>
          </div>
          <div className='hidden lg:block relative right-12 herocube'>
            <HeroCube/>
          </div>

        </div>

        {/* Main Layout */}
        <div
          className="
            mt-10 sm:mt-16 lg:mt-20
            grid gap-10 lg:gap-14
            lg:grid-cols-[1.2fr_0.8fr]
          "
        >

          {/* Left */}
          <div>

            <p
              className="
                about-para
                max-w-4xl
                text-base leading-relaxed
                text-white/60
                md:text-lg
              "
            >
             I’m a passionate Full Stack Developer, AI Engineer, and Neuroscience enthusiast pursuing a B.Tech in Artificial Intelligence and Data Science. I am driven by curiosity and a desire to build scalable applications, intelligent systems, and innovative technologies that solve real-world problems
              that solve real-world problems.

              <br /><br />
I specialize in creating immersive frontend experiences, robust backend architectures, and performance-driven digital products. From designing fluid interfaces with React, GSAP, and Framer Motion to engineering scalable APIs, distributed systems, and AI-powered workflows using FastAPI, PostgreSQL, and modern AI frameworks, I enjoy transforming complex ideas into elegant digital experiences.
              <br /><br />
              My interests extend beyond conventional software engineering into Agentic AI, Large Language Models, Generative AI, autonomous systems, and intelligent architectures. I am fascinated by how machines can reason, interact with their environments, and perform meaningful tasks through carefully engineered systems.
              <br /><br />
             Beyond artificial intelligence, I have a deep interest in Computational Neuroscience, Neural Engineering, and human cognition. My work explores electrophysiological signals, EEG, EMG, multimodal physiological data, digital signal processing, and deep learning to better understand the relationship between the human brain and computational systems. Through hands-on experimentation, neurotechnology development, and research in physiological stress recognition, I aim to explore how artificial intelligence can help interpret and extend human cognitive capabilities.
             <br/><br/>
             Having solved 1,100+ problems on LeetCode, I continuously strengthen my understanding of algorithms, system design, and software architecture, while challenging myself to approach complex problems with both analytical thinking and creativity.

My goal is to bridge the worlds of software engineering, artificial intelligence, and neuroscience to create impactful experiences that feel cinematic, intelligent, futuristic, and meaningful — building technology that not only understands the world, but brings us closer to understanding ourselves.
            </p>

          </div>

          {/* Right Card */}
          <div className="relative">

            <div
              className="
                about-card
                group
                relative overflow-hidden
                rounded-[24px] sm:rounded-[32px]
                border border-white/10
                bg-white/5
                p-5 sm:p-8
                backdrop-blur-2xl
                transition-all duration-500
                hover:-translate-y-2
                hover:border-cyan-400/30
              "
            >

              {/* Glow */}
              <div
                className="
                  absolute inset-0
                  bg-gradient-to-br
                  from-cyan-400/10
                  via-transparent
                  to-transparent
                  opacity-0
                  transition-opacity duration-500
                  group-hover:opacity-100
                "
              />

              <div className="relative z-10">

                <p className="text-xs sm:text-sm uppercase tracking-[0.28em] sm:tracking-[0.35em] text-white/40">
                  Tech Stack
                </p>

                <div className="mt-6 sm:mt-8 flex flex-wrap gap-2 sm:gap-3">

                  {[
                    'React',
                    'Node.js',
                    'MongoDB',
                    'GSAP',
                    'Tailwind',
                    'Python',
                    'Next.js',
                    'AI/ML',
                    "Docker",
                    "Firebase",
                    "Clerk",
                    "Three.js",
                    "DeepLearning",
                   "Agentic AI",
                    "N8N",
                    "Langchain",
                    "RAG",
                    "BCI",
                    "EEG",
                    "EMG",
                    "Generative AI",
                    "Unity",
                    "AR/VR",
                    "Hardware",
                    "ESP32",
                  ].map((tech) => (

                    <div
                      key={tech}
                      className="
                        rounded-full
                        border border-white/10
                        bg-white/5
                        px-3 py-1.5 sm:px-4 sm:py-2
                        text-xs sm:text-sm text-white/80
                        backdrop-blur-xl
                      "
                    >
                      {tech}
                    </div>

                  ))}

                </div>

                {/* Stats */}
                <div className="mt-8 sm:mt-12 grid grid-cols-2 gap-4 sm:gap-6">

                  <div>
                    <h2 className="text-3xl sm:text-5xl font-black text-white">
                      600+
                    </h2>

                    <p className="mt-2 text-xs sm:text-sm text-white/50">
                      LeetCode Problems
                    </p>
                  </div>

                  <div>
                    <h2 className="text-3xl sm:text-5xl font-black text-white">
                      10+
                    </h2>

                    <p className="mt-2 text-xs sm:text-sm text-white/50">
                      Projects Built
                    </p>
                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>

        {/* Marquee */}
        <div
          className="
            relative mt-14 sm:mt-24
            overflow-hidden
            border-y border-white/[0.05]
            bg-white/[0.012]
            py-3 sm:py-[18px]
          "
        >

          <div className="marquee-track flex w-max items-center gap-5 sm:gap-7">

            {[...skillCategories, ...skillCategories].map((s, i) => (

              <span
                key={i}
                className="
                  flex items-center gap-5 sm:gap-7
                  whitespace-nowrap
                  text-xs sm:text-[15px]
                  tracking-wide
                  text-white/25
                "
              >
                {s}

                <span className="text-xs text-white/10">
                  ✦
                </span>

              </span>

            ))}

          </div>

        </div>

      </div>

    </section>
  )
}

export default About
