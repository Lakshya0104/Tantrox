'use client'
import { motion } from 'framer-motion'

const collegeGives = [
  'Data Structures (2019 textbook)',
  'Operating Systems theory',
  'Software Engineering SDLC diagrams',
  'DBMS normalization forms',
  'Compiler design automata',
  'Computer Networks OSI model',
]

const worldExpects = [
  'Ship production code',
  'Git, CI/CD, Docker',
  'Build things from scratch',
  'Debug under pressure',
  'Communicate technically',
  "Learn what wasn't taught",
]

const listVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
}

const leftItem = {
  hidden: { opacity: 0, x: -16 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.5 } },
}

const rightItem = {
  hidden: { opacity: 0, x: 16 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.5 } },
}

export function ProblemSection() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-6 py-24 overflow-hidden">
      <div className="max-w-5xl w-full mx-auto">
        <motion.h2
          className="font-syne font-extrabold text-4xl md:text-6xl text-center mb-4"
          style={{ color: 'var(--zone-text)' }}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
        >
          You&apos;re expected to do
          <br />
          <span style={{ color: 'var(--zone-accent)' }}>two jobs at once.</span>
        </motion.h2>

        <motion.p
          className="font-grotesk text-center text-lg mb-16 max-w-xl mx-auto"
          style={{ color: 'var(--zone-text)', opacity: 0.7 }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.7 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          Study the curriculum to pass exams. Build real skills to get hired. Nobody teaches you how to do both. Nobody even acknowledges the conflict.
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative">
          <motion.div
            className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px"
            style={{ background: 'var(--zone-accent)', opacity: 0.3 }}
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          />

          <div>
            <motion.h3
              className="font-syne font-bold text-xl mb-6"
              style={{ color: 'var(--zone-text)', opacity: 0.6 }}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 0.6 }}
              viewport={{ once: true }}
            >
              What college gives you
            </motion.h3>
            <motion.ul
              className="space-y-3"
              variants={listVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
            >
              {collegeGives.map((item) => (
                <motion.li
                  key={item}
                  variants={leftItem}
                  className="font-mono text-sm flex items-center gap-3"
                  style={{ color: 'var(--zone-text)', opacity: 0.75 }}
                >
                  <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: 'var(--zone-accent)' }} />
                  {item}
                </motion.li>
              ))}
            </motion.ul>
          </div>

          <div>
            <motion.h3
              className="font-syne font-bold text-xl mb-6"
              style={{ color: 'var(--zone-accent)' }}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
            >
              What the world expects
            </motion.h3>
            <motion.ul
              className="space-y-3"
              variants={listVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
            >
              {worldExpects.map((item) => (
                <motion.li
                  key={item}
                  variants={rightItem}
                  className="font-mono text-sm flex items-center gap-3"
                  style={{ color: 'var(--zone-accent)' }}
                >
                  <span
                    className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                    style={{ background: 'var(--zone-accent)', boxShadow: '0 0 6px var(--zone-glow)' }}
                  />
                  {item}
                </motion.li>
              ))}
            </motion.ul>
          </div>
        </div>

        <motion.p
          className="font-grotesk text-center text-xl font-medium mt-16 max-w-2xl mx-auto"
          style={{ color: 'var(--zone-accent)' }}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          Tantrox is the bridge. The system that runs both jobs simultaneously — and tells you exactly what to do each month.
        </motion.p>
      </div>
    </section>
  )
}
