import { motion } from 'framer-motion'

const categories = [
  ['Plumbing', 'https://player.vimeo.com/external/451627893.sd.mp4?s=4abdea04ebb42fa722f95dd0d7cf507510f49ac0&profile_id=164&oauth2_token_id=57447761'],
  ['Electrical', 'https://player.vimeo.com/external/385901507.sd.mp4?s=afc44624f5fd2fce57c65922fb435307214063e7&profile_id=164&oauth2_token_id=57447761'],
  ['Painting', 'https://player.vimeo.com/external/458126221.sd.mp4?s=6c6f3f3f97a0c2ce137624ffd74dbec7102ec13f&profile_id=164&oauth2_token_id=57447761'],
  ['Cleaning', 'https://player.vimeo.com/external/370467553.sd.mp4?s=9e8f2d3439f0435e45f4a34caf5b6d9339709619&profile_id=164&oauth2_token_id=57447761'],
  ['Carpentry', 'https://player.vimeo.com/external/393089738.sd.mp4?s=6b56ecde9493f66faf2f3f9f7d4b9d5de74be16d&profile_id=164&oauth2_token_id=57447761'],
  ['Gardening', 'https://player.vimeo.com/external/450245778.sd.mp4?s=ea1d4eb41e2056cc28b2aa96b3f7f79a38557c91&profile_id=164&oauth2_token_id=57447761'],
  ['AC Repair', 'https://player.vimeo.com/external/540709631.sd.mp4?s=0d0ab44286c0f95d2bb7736ec0f3c95f689f0ff3&profile_id=164&oauth2_token_id=57447761'],
  ['Car Wash', 'https://player.vimeo.com/external/362576362.sd.mp4?s=79ebf2f4f868f6f83043597f0f1b8c1fbc0bdbf6&profile_id=164&oauth2_token_id=57447761'],
  ['Appliance', 'https://player.vimeo.com/external/479595672.sd.mp4?s=d6a6f61168e4cc6fd4675bf17e4c95ab64fc24f8&profile_id=164&oauth2_token_id=57447761'],
  ['Locksmith', 'https://player.vimeo.com/external/530453266.sd.mp4?s=e34f76be4b1f10144031bcb3c89f8f6e1cfbf526&profile_id=164&oauth2_token_id=57447761'],
  ['TV Mounting', 'https://player.vimeo.com/external/551373232.sd.mp4?s=31f0366ce69f331fc7e8532efa9f7f09416ca8e7&profile_id=164&oauth2_token_id=57447761'],
  ['More...', 'https://player.vimeo.com/external/386018568.sd.mp4?s=3ac8e0c3f96d93870e3ebf6bf402fefb0f3cff95&profile_id=164&oauth2_token_id=57447761'],
]

const Categories = () => (
  <section className="section-shell bg-[#090b10]">
    <div className="section-panel">
      <h2 className="mb-10 text-center text-4xl font-semibold md:text-5xl">The Selection Scene</h2>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {categories.map(([name, src]) => (
          <motion.article
            whileHover={{ scale: 1.03 }}
            transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
            key={name}
            className="group relative overflow-hidden rounded-2xl border border-white/10"
          >
            <video
              className="cinematic-video h-48"
              autoPlay
              muted
              loop
              playsInline
              preload="none"
              loading="lazy"
              src={src}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
            <p className="absolute bottom-3 left-3 text-lg font-semibold tracking-wide transition-all duration-300 ease-cinematic group-hover:scale-110 group-hover:tracking-[0.2em]">
              {name}
            </p>
          </motion.article>
        ))}
      </div>
    </div>
  </section>
)

export default Categories
