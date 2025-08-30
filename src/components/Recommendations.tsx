import { motion } from 'framer-motion'
import { useState } from 'react'
import { 
  Recycle, 
  Leaf, 
  Droplets, 
  Wind, 
  Sun, 
  Users,
  ChevronRight,
  ExternalLink
} from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { Button } from './ui/button'

interface RecommendationCard {
  id: string
  title: string
  description: string
  icon: typeof Recycle
  impact: string
  difficulty: 'Easy' | 'Medium' | 'Hard'
  details: string
  benefits: string[]
  gradient: string
}

const recommendations: RecommendationCard[] = [
  {
    id: '1',
    title: 'Crop Residue Composting',
    description: 'Convert agricultural waste into nutrient-rich compost',
    icon: Recycle,
    impact: 'High',
    difficulty: 'Medium',
    details: 'Set up composting systems to transform crop residue into organic fertilizer, reducing burning while creating valuable soil amendments.',
    benefits: ['Reduces air pollution', 'Improves soil health', 'Creates additional income'],
    gradient: 'from-green-400 to-emerald-600'
  },
  {
    id: '2',
    title: 'Mulching Practices',
    description: 'Use crop residue as natural mulch for soil conservation',
    icon: Leaf,
    impact: 'High',
    difficulty: 'Easy',
    details: 'Apply crop residue directly to fields as mulch, retaining soil moisture and suppressing weeds naturally.',
    benefits: ['Conserves water', 'Prevents soil erosion', 'Natural weed control'],
    gradient: 'from-emerald-400 to-teal-600'
  },
  {
    id: '3',
    title: 'Biogas Production',
    description: 'Generate renewable energy from agricultural waste',
    icon: Wind,
    impact: 'Medium',
    difficulty: 'Hard',
    details: 'Install biogas digesters to convert crop residue into clean cooking fuel and electricity for rural communities.',
    benefits: ['Clean energy source', 'Reduces fossil fuel dependency', 'Creates sustainable income'],
    gradient: 'from-blue-400 to-cyan-600'
  },
  {
    id: '4',
    title: 'Integrated Farming',
    description: 'Combine crop and livestock systems sustainably',
    icon: Sun,
    impact: 'High',
    difficulty: 'Medium',
    details: 'Use crop residue as livestock feed and incorporate animal waste into soil management for circular farming.',
    benefits: ['Maximizes resource use', 'Increases farm productivity', 'Enhances biodiversity'],
    gradient: 'from-amber-400 to-orange-600'
  },
  {
    id: '5',
    title: 'Community Cooperatives',
    description: 'Form farmer groups for shared residue management',
    icon: Users,
    impact: 'Medium',
    difficulty: 'Easy',
    details: 'Organize local farmer cooperatives to collectively manage crop residue and share sustainable farming knowledge.',
    benefits: ['Shared resources', 'Knowledge exchange', 'Stronger community bonds'],
    gradient: 'from-purple-400 to-pink-600'
  },
  {
    id: '6',
    title: 'Precision Agriculture',
    description: 'Use technology for optimal residue management',
    icon: Droplets,
    impact: 'High',
    difficulty: 'Hard',
    details: 'Implement IoT sensors and data analytics to optimize residue decomposition and soil health monitoring.',
    benefits: ['Data-driven decisions', 'Optimized resource use', 'Improved yields'],
    gradient: 'from-indigo-400 to-purple-600'
  }
]

export const Recommendations = () => {
  const [flippedCards, setFlippedCards] = useState<Set<string>>(new Set())

  const toggleCard = (cardId: string) => {
    setFlippedCards(prev => {
      const newSet = new Set(prev)
      if (newSet.has(cardId)) {
        newSet.delete(cardId)
      } else {
        newSet.add(cardId)
      }
      return newSet
    })
  }

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy': return 'bg-green-100 text-green-800'
      case 'Medium': return 'bg-yellow-100 text-yellow-800'
      case 'Hard': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Recommendations</h1>
        <p className="text-gray-600">Sustainable practices to maximize your environmental impact</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {recommendations.map((rec, index) => {
          const Icon = rec.icon
          const isFlipped = flippedCards.has(rec.id)
          
          return (
            <motion.div
              key={rec.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="h-80 perspective-1000"
            >
              <motion.div
                className="relative w-full h-full preserve-3d cursor-pointer"
                animate={{ rotateY: isFlipped ? 180 : 0 }}
                transition={{ duration: 0.6, type: "spring", stiffness: 100 }}
                onClick={() => toggleCard(rec.id)}
                whileHover={{ scale: 1.02 }}
              >
                {/* Front of card */}
                <Card className="absolute inset-0 backface-hidden bg-white shadow-lg hover:shadow-xl transition-shadow">
                  <CardHeader>
                    <div className="flex items-center justify-between mb-4">
                      <div className={`p-3 rounded-lg bg-gradient-to-br ${rec.gradient} shadow-lg`}>
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <div className="flex gap-2">
                        <span className="px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded-full">
                          {rec.impact} Impact
                        </span>
                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${getDifficultyColor(rec.difficulty)}`}>
                          {rec.difficulty}
                        </span>
                      </div>
                    </div>
                    <CardTitle className="text-lg">{rec.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 mb-4">{rec.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-500">Click to learn more</span>
                      <ChevronRight className="w-5 h-5 text-gray-400" />
                    </div>
                  </CardContent>
                </Card>

                {/* Back of card */}
                <Card className="absolute inset-0 backface-hidden rotate-y-180 bg-gradient-to-br from-gray-50 to-white shadow-lg">
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Icon className="w-5 h-5" />
                      {rec.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-sm text-gray-700">{rec.details}</p>
                    
                    <div>
                      <h4 className="font-semibold text-sm mb-2">Key Benefits:</h4>
                      <ul className="space-y-1">
                        {rec.benefits.map((benefit, idx) => (
                          <li key={idx} className="text-xs text-gray-600 flex items-center gap-2">
                            <div className="w-1.5 h-1.5 bg-green-500 rounded-full" />
                            {benefit}
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <Button 
                      size="sm" 
                      className="w-full mt-4"
                      onClick={(e) => {
                        e.stopPropagation()
                        console.log(`Learn more about ${rec.title}`)
                      }}
                    >
                      Learn More <ExternalLink className="w-4 h-4 ml-2" />
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            </motion.div>
          )
        })}
      </div>

      {/* Call to Action */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
      >
        <Card className="bg-gradient-to-r from-green-500 to-blue-600 text-white border-0">
          <CardContent className="p-8 text-center">
            <h3 className="text-2xl font-bold mb-4">Ready to Make a Difference?</h3>
            <p className="text-lg mb-6 text-white/90">
              Implement these recommendations and track your environmental impact
            </p>
            <Button 
              className="bg-white text-gray-900 hover:bg-gray-100 px-8 py-3 text-lg font-semibold"
              size="lg"
            >
              Start Implementation
            </Button>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}