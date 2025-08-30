import { motion } from 'framer-motion'
import { useState } from 'react'
import { Leaf, TrendingUp, Shield, Users } from 'lucide-react'
import { AnimatedGradient, FloatingParticles } from './Background'
import { AuthModal } from './AuthModal'
import { Button } from './ui/button'

interface LandingPageProps {
  onLogin: () => void
}

export const LandingPage = ({ onLogin }: LandingPageProps) => {
  const [showAuth, setShowAuth] = useState(false)

  const features = [
    {
      icon: Leaf,
      title: "Residue Management",
      description: "Transform crop waste into valuable resources"
    },
    {
      icon: TrendingUp,
      title: "Impact Tracking",
      description: "Monitor air quality improvements in real-time"
    },
    {
      icon: Shield,
      title: "Soil Protection",
      description: "Enhance soil fertility with sustainable practices"
    },
    {
      icon: Users,
      title: "Community Network",
      description: "Connect with farmers and environmental advocates"
    }
  ]

  return (
    <div className="min-h-screen relative overflow-hidden">
      <AnimatedGradient />
      <FloatingParticles />
      
      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Header */}
        <motion.header
          className="p-6 flex justify-between items-center"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-lg flex items-center justify-center">
              <Leaf className="w-6 h-6 text-white" />
            </div>
            <span className="text-white text-xl font-bold">CropResidueX</span>
          </div>
          
          <Button
            onClick={() => setShowAuth(true)}
            className="bg-white/20 backdrop-blur-md text-white border border-white/30 hover:bg-white/30"
          >
            Login
          </Button>
        </motion.header>

        {/* Hero Section */}
        <div className="flex-1 flex items-center justify-center px-6">
          <div className="text-center max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
                <motion.span
                  className="inline-block"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                >
                  Cleaner
                </motion.span>{' '}
                <motion.span
                  className="inline-block bg-gradient-to-r from-yellow-300 to-orange-400 bg-clip-text text-transparent"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.6 }}
                >
                  Skies
                </motion.span>
                <br />
                <motion.span
                  className="inline-block"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.8 }}
                >
                  Stronger
                </motion.span>{' '}
                <motion.span
                  className="inline-block bg-gradient-to-r from-green-300 to-emerald-400 bg-clip-text text-transparent"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 1.0 }}
                >
                  Farms
                </motion.span>
              </h1>
            </motion.div>

            <motion.p
              className="text-xl md:text-2xl text-white/90 mb-8 leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.2 }}
            >
              Transform crop residue burning into sustainable farming practices.
              <br />
              Monitor impact, reduce pollution, enhance soil health.
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.4 }}
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  onClick={() => setShowAuth(true)}
                  className="bg-white text-gray-900 hover:bg-gray-100 px-8 py-3 text-lg font-semibold shadow-lg"
                  size="lg"
                >
                  Get Started
                </Button>
              </motion.div>
              
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  onClick={() => setShowAuth(true)}
                  variant="outline"
                  className="border-white/30 text-white hover:bg-white/10 backdrop-blur-md px-8 py-3 text-lg font-semibold"
                  size="lg"
                >
                  Explore Demo
                </Button>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Features Section */}
        <motion.div
          className="px-6 pb-12"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.6 }}
        >
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {features.map((feature, index) => {
                const Icon = feature.icon
                return (
                  <motion.div
                    key={feature.title}
                    className="bg-white/10 backdrop-blur-md rounded-xl p-6 text-center"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 1.8 + index * 0.1 }}
                    whileHover={{ 
                      scale: 1.05,
                      boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1)"
                    }}
                  >
                    <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center mx-auto mb-4">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-white font-semibold mb-2">{feature.title}</h3>
                    <p className="text-white/80 text-sm">{feature.description}</p>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </motion.div>
      </div>

      <AuthModal 
        isOpen={showAuth}
        onClose={() => setShowAuth(false)}
        onLogin={onLogin}
      />
    </div>
  )
}