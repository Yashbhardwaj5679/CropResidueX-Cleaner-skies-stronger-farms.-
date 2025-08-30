import { motion } from 'framer-motion'

export const FloatingParticles = () => {
  const particles = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    scale: Math.random() * 0.5 + 0.5,
    duration: Math.random() * 20 + 10,
  }))

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute w-2 h-2 bg-green-300/30 rounded-full"
          initial={{
            x: `${particle.x}vw`,
            y: `${particle.y}vh`,
            scale: particle.scale,
          }}
          animate={{
            y: [`${particle.y}vh`, `${particle.y - 100}vh`],
            x: [
              `${particle.x}vw`,
              `${particle.x + 10}vw`,
              `${particle.x - 5}vw`,
              `${particle.x + 15}vw`,
            ],
            opacity: [0, 0.6, 0.3, 0],
          }}
          transition={{
            duration: particle.duration,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}
    </div>
  )
}

export const AnimatedGradient = () => {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-emerald-400 via-teal-500 to-blue-600"
        animate={{
          background: [
            "linear-gradient(45deg, #10b981, #06b6d4, #3b82f6)",
            "linear-gradient(45deg, #059669, #0891b2, #2563eb)",
            "linear-gradient(45deg, #047857, #0e7490, #1d4ed8)",
            "linear-gradient(45deg, #10b981, #06b6d4, #3b82f6)",
          ],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "linear",
        }}
      />
      <div className="absolute inset-0 bg-black/20" />
    </div>
  )
}