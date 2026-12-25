
import PixelSphere from "./PixelSphere";
import SkillCard from "./SkillCard";

const Achievements = () => {
  return (
    <section
      id="achievements"
      className="
        relative min-h-screen
        overflow-hidden
        bg-black
        mt-16 sm:mt-24 md:mt-40
        px-4 py-16 sm:px-6 sm:py-24
        md:px-12 lg:px-16
        max-w-full
      "
    >
      {/* Heading */}
      <div>
        <p
          className="
            mb-4 text-xs sm:text-sm
            uppercase
            tracking-[0.3em] sm:tracking-[0.45em]
            text-white/40
            hover:text-white
          "
        >
          Achievements
        </p>

        <div className="overflow-hidden flex justify-between">
          <div>
            <h1
              className="
                achievement-heading
                max-w-full
                text-3xl sm:text-5xl md:text-7xl lg:text-8xl
                font-black
                leading-[0.95] md:leading-[0.9]
                text-white
                border-b-4 border-white/10
                pb-3
              "
            >
              What I Achieved So Far
            </h1>
          </div>
        </div>
      </div>

      {/* Glow */}
      <div
        className="
          pointer-events-none
          absolute left-1/2 top-1/2
          h-[280px] w-[280px] sm:h-[450px] sm:w-[450px]
          -translate-x-1/2 -translate-y-1/2
          rounded-full
          bg-cyan-500/10
          blur-[140px]
        "
      />

      {/* Main Layout */}
      <div
        className="
          relative z-10
          mx-auto mt-12 md:mt-20
          grid max-w-7xl
          items-center gap-6 lg:gap-8
          lg:grid-cols-[0.9fr_minmax(280px,380px)_0.9fr]
          xl:grid-cols-[0.9fr_420px_0.9fr]
        "
      >
        {/* LEFT SIDE */}
        <div className="flex flex-col gap-4 sm:gap-5 leftie">
          <div className="min-h-[180px]">
            <SkillCard
              title="Top-5 In DSA Competition"
              icon="/images/leetcode.png"
              image="/images/DSA.png"
            />
          </div>

          <div className="min-h-[180px]">
            <SkillCard
              title="Gold Medalist in National Level Taekwondo"
              icon="/images/tkdlogo.webp"
              image="/images/winner.jpeg"
            />
          </div>

          <div className="min-h-[180px]">
            <SkillCard
              title="Top 5 In Institute in Current Year"
              icon="/images/leetcode.png"
              image="/images/dsa.jpeg"
            />
          </div>
        </div>

        {/* CENTER SPHERE */}
        <div className="flex items-center justify-center w-full max-w-[240px] sm:max-w-[320px] lg:max-w-[380px] xl:max-w-[420px] aspect-square mx-auto my-2 lg:my-0">
          <div
            className="
              relative
              flex items-center justify-center
              w-full h-full
              rounded-full
              border border-white/10
              bg-white/[0.02]
              shadow-[0_0_100px_rgba(0,255,255,0.08)]
              overflow-hidden
            "
          >
            <PixelSphere width={420} height={420} />
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="flex flex-col gap-4 sm:gap-5 rightie">
          <div className="min-h-[180px]">
            <SkillCard
              title="Top 20 In College Level Competitive Coding"
              icon="/images/th.png"
              image="/images/three-bg.jpg"
            />
          </div>

          <div className="min-h-[180px]">
            <SkillCard
              title="9.5 CGPA Overall in Current Year"
              icon="/images/debate.JPG"
              image="/images/debate.JPG"
            />
          </div>

          <div className="min-h-[180px]">
            <SkillCard
              title="Top 5 in HackerRank Competition"
              icon="/images/hr.png"
              image="/images/hackrank.png"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Achievements;