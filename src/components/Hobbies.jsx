
import RoundTableCarousel from './RoundTabelCarousel'
import HeroCube from './HeroCube'

const Hobbies = () => {
  return (
    <section id='hobbies' className="relative min-h-screen overflow-hidden bg-black mt-16 sm:mt-24 md:mt-40 px-4 py-16 sm:px-6 sm:py-24 md:px-12 lg:px-16 max-w-full">
      <div>
        <div>
          <p className="mb-4 text-xs sm:text-sm uppercase tracking-[0.3em] sm:tracking-[0.45em] text-white/40 hover:text-white-100">
            Go Beyond
          </p>

          <div className="overflow-hidden flex justify-between">
            <div>
              <h1
                className="
                  hobbyheading
                  max-w-full
                  text-3xl sm:text-5xl md:text-7xl lg:text-8xl
                  font-black leading-[0.95] md:leading-[0.9]
                  text-white
                  border-b-4 border-white/10
                  pb-3
                "
              >
                What I Do For Fun
              </h1>
            </div>
            <div className="hidden lg:block">
              <HeroCube />
            </div>
          </div>
        </div>
      </div>
      <div>
        <RoundTableCarousel />
      </div>
    </section>
  )
}

export default Hobbies