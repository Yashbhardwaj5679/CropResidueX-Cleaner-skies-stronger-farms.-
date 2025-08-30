import { motion, useInView } from 'framer-motion'
import { useRef, useEffect, useState } from 'react'
import { TrendingUp, Award, Target, Zap } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { animateCountUp } from '../lib/utils'

export const Impact = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })
  
  const [residueAvoided, setResidueAvoided] = useState(0)
  const [aqiImprovement, setAqiImprovement] = useState(0)
  const [soilGain, setSoilGain] = useState(0)
  const [co2Reduced, setCo2Reduced] = useState(0)

  useEffect(() => {
    if (isInView) {
      setTimeout(() => {
        animateCountUp(0, 2350, 2000, setResidueAvoided)
      }, 200)
      setTimeout(() => {
        animateCountUp(0, 28, 2000, setAqiImprovement)
      }, 400)
      setTimeout(() => {
        animateCountUp(0, 1200, 2000, setSoilGain)
      }, 600)
      setTimeout(() => {
        animateCountUp(0, 4700, 2000, setCo2Reduced)
      }, 800)
    }
  }, [isInView])

  const impactStats = [
    {
      icon: Leaf,
      title: 'Residue Avoided',
      value: residueAvoided,
      unit: 'tons',
      description: 'Crop waste prevented from burning',
      gradient: 'from-green-400 to-emerald-600',
      bgGradient: 'from-green-50 to-emerald-50'
    },
    {
      icon: TrendingUp,
      title: 'AQI Improvement',
      value: aqiImprovement,
      unit: '%',
      description: 'Air quality index enhancement',
      gradient: 'from-blue-400 to-cyan-600',
      bgGradient: 'from-blue-50 to-cyan-50'
    },
    {
      icon: Target,
      title: 'Soil NPK Gain',
      value: soilGain,
      unit: 'units',
      description: 'Soil fertility enhancement',
      gradient: 'from-amber-400 to-orange-600',
      bgGradient: 'from-amber-50 to-orange-50'
    },
    {
      icon: Zap,
      title: 'CO₂ Reduced',
      value: co2Reduced,
      unit: 'kg',
      description: 'Carbon emissions prevented',
      gradient: 'from-purple-400 to-pink-600',
      bgGradient: 'from-purple-50 to-pink-50'
    }
  ]

  const achievements = [
    {
      icon: Award,
      title: 'Air Quality Champion',
      description: 'Improved AQI by 28% in your region'
    },
    {
      icon: Leaf,
      title: 'Sustainability Leader',
      description: 'Prevented 2,350 tons of residue burning'
    },
    {
      icon: Target,
      title: 'Soil Health Expert',
      description: 'Enhanced soil fertility across 500 hectares'
    }
  ]

  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Environmental Impact</h1>
        <p className="text-gray-600">Track the positive changes you're making</p>
      </motion.div>

      {/* Impact Stats */}
      <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {impactStats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 50, rotateY: -15 }}
              animate={{ opacity: 1, y: 0, rotateY: 0 }}
              transition={{ 
                duration: 0.8, 
                delay: index * 0.2,
                type: "spring",
                stiffness: 100
              }}
              whileHover={{ 
                scale: 1.05, 
                rotateY: 10,
                z: 20,
                transition: { duration: 0.2 }
              }}
              style={{ transformStyle: 'preserve-3d' }}
            >
              <Card className={`relative overflow-hidden bg-gradient-to-br ${stat.bgGradient} border-0 shadow-lg hover:shadow-xl transition-shadow`}>
                <div className="absolute top-0 right-0 w-20 h-20 opacity-10">
                  <div className={`w-full h-full bg-gradient-to-br ${stat.gradient} rounded-full transform translate-x-6 -translate-y-6`} />
                </div>
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div className={`p-3 rounded-lg bg-gradient-to-br ${stat.gradient} shadow-lg`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-gray-500 uppercase tracking-wide font-medium">
                        {stat.title}
                      </p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex items-baseline space-x-2">
                      <motion.span
                        className="text-3xl font-bold text-gray-900"
                        key={stat.value}
                      >
                        {stat.value.toLocaleString()}
                      </motion.span>
                      <span className="text-lg text-gray-600 font-medium">{stat.unit}</span>
                    </div>
                    <p className="text-sm text-gray-600">{stat.description}</p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )
        })}
      </div>

      {/* Formula Explanation */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.8 }}
      >
        <Card className="bg-gradient-to-r from-green-50 to-blue-50 border-green-200">
          <CardHeader>
            <CardTitle className="text-xl text-gray-900">Impact Calculation</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="bg-white/60 backdrop-blur-sm rounded-lg p-6">
              <h3 className="font-semibold mb-4 text-gray-800">Air Quality Index Improvement Formula:</h3>
              <div className="text-lg font-mono bg-white/80 p-4 rounded-lg border-l-4 border-green-500">
                <div className="text-center">
                  <span className="text-gray-700">AQI Improvement (%) = </span>
                  <span className="text-green-600">
                    (Residue Avoided / Baseline Burning) × 100
                  </span>
                </div>
                <div className="text-center mt-3 text-sm text-gray-600">
                  <span>({residueAvoided.toLocaleString()} tons / 8,200 tons) × 100 = </span>
                  <span className="font-bold text-green-600">{aqiImprovement}%</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Achievements */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.0 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>Your Achievements</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {achievements.map((achievement, index) => {
                const Icon = achievement.icon
                return (
                  <motion.div
                    key={achievement.title}
                    className="flex items-start space-x-4 p-4 rounded-lg bg-gradient-to-br from-gray-50 to-gray-100 hover:from-green-50 hover:to-blue-50 transition-all duration-300"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 1.2 + index * 0.1 }}
                    whileHover={{ scale: 1.02 }}
                  >
                    <div className="p-2 bg-gradient-to-br from-green-400 to-blue-500 rounded-lg">
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">{achievement.title}</h4>
                      <p className="text-sm text-gray-600">{achievement.description}</p>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}