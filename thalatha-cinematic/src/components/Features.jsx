import { motion } from 'framer-motion'

const features = [
  ['Video Requests', 'https://player.vimeo.com/external/434045526.sd.mp4?s=ace34360495f578c0e3bf927fd46bbf56b00eba0&profile_id=164&oauth2_token_id=57447761'],
  ['Smart Location', 'https://player.vimeo.com/external/409035122.sd.mp4?s=95e434f6560f4e85fcd771c1f289f4f1d6cd05de&profile_id=164&oauth2_token_id=57447761'],
  ['Instant Quotes', 'https://player.vimeo.com/external/440811221.sd.mp4?s=11b14e7e9f0f62ce2ca6dca5dffe5ff68f3c5150&profile_id=164&oauth2_token_id=57447761'],
  ['Verified Providers', 'https://player.vimeo.com/external/368763446.sd.mp4?s=0f5a9f7adf41e95f69456f76089f83df4f4f4939&profile_id=164&oauth2_token_id=57447761'],
  ['Direct Communication', 'https://player.vimeo.com/external/439818804.sd.mp4?s=25f33dd547d8f3f532bf2ef56ec930f1e6b9f899&profile_id=164&oauth2_token_id=57447761'],
  ['Global Reach', 'https://player.vimeo.com/external/384343620.sd.mp4?s=a8fe95d8965fca3c70d5af3ec0cb8899dbc29803&profile_id=164&oauth2_token_id=57447761'],
]

const Features = () => (
  <section className="section-shell bg-[#0b0e14]">
    <div className="section-panel">
      <h2 className="mb-10 text-center text-4xl font-semibold md:text-5xl">Director&apos;s Cut</h2>
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {features.map(([title, video]) => (
          <motion.article
            key={title}
            whileHover={{ rotateX: 5, rotateY: -5, scale: 1.02 }}
            transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
            className="group overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] backdrop-blur-sm"
          >
            <div className="h-52 overflow-hidden">
              <video
                className="cinematic-video"
                autoPlay
                muted
                loop
                playsInline
                preload="none"
                loading="lazy"
                src={video}
              />
            </div>
            <div className="p-5">
              <h3 className="mb-3 text-2xl font-semibold transition-transform duration-300 ease-cinematic group-hover:-skew-x-6">
                {title}
              </h3>
              <button className="inline-flex items-center gap-2 text-sm font-semibold text-brand-gold">
                <span className="group-hover:hidden">Learn More</span>
                <span className="hidden group-hover:inline">Play ▶</span>
              </button>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  </section>
)

export default Features
