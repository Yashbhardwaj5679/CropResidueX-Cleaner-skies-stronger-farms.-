import { motion } from 'framer-motion'
import { TrendingUp, Leaf, Wind, Droplets } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts'
import { BurningHotspotMap } from './BurningHotspotMap'

const airQualityData = [
  { month: 'Jan', aqi: 180, improved: 145 },
  { month: 'Feb', aqi: 175, improved: 140 },
  { month: 'Mar', aqi: 165, improved: 130 },
  { month: 'Apr', aqi: 190, improved: 135 },
  { month: 'May', aqi: 200, improved: 140 },
  { month: 'Jun', aqi: 185, improved: 125 },
]

const residueData = [
  { category: 'Rice Straw', avoided: 850, baseline: 2800 },
  { category: 'Wheat Stubble', avoided: 750, baseline: 2600 },
  { category: 'Corn Stalks', avoided: 500, baseline: 1800 },
  { category: 'Sugarcane', avoided: 250, baseline: 1000 },
]

export const Dashboard = () => {
  const stats = [
    {
      title: 'Residue Avoided',
      value: '2,350',
      unit: 'tons',
      icon: Leaf,
      color: 'from-green-400 to-emerald-500',
      change: '+12%'
    },
    {
      title: 'AQI Improvement',
      value: '28',
      unit: '%',
      icon: Wind,
      color: 'from-blue-400 to-cyan-500',
      change: '+5%'
    },
    {
      title: 'Soil NPK Gain',
      value: '1,200',
      unit: 'units',
      icon: Droplets,
      color: 'from-amber-400 to-orange-500',
      change: '+8%'
    },
    {
      title: 'CO₂ Reduced',
      value: '4,700',
      unit: 'kg',
      icon: TrendingUp,
      color: 'from-purple-400 to-pink-500',
      change: '+15%'
    }
  ]

  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard</h1>
        <p className="text-gray-600">Monitor your environmental impact in real-time</p>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ 
                scale: 1.02,
                rotateY: 5,
                z: 10
              }}
              style={{ transformStyle: 'preserve-3d' }}
            >
              <Card className="relative overflow-hidden">
                <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-10`} />
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-sm font-medium text-gray-600">
                      {stat.title}
                    </CardTitle>
                    <div className={`p-2 rounded-lg bg-gradient-to-br ${stat.color}`}>
                      <Icon className="w-4 h-4 text-white" />
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex items-baseline space-x-2">
                    <motion.span
                      className="text-2xl font-bold text-gray-900"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", delay: index * 0.1 + 0.3 }}
                    >
                      {stat.value}
                    </motion.span>
                    <span className="text-sm text-gray-500">{stat.unit}</span>
                  </div>
                  <p className="text-xs text-green-600 font-medium mt-1">
                    {stat.change} from last month
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          )
        })}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Air Quality Improvement</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={airQualityData}>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Line 
                    type="monotone" 
                    dataKey="aqi" 
                    stroke="#ef4444" 
                    strokeWidth={2}
                    name="Baseline AQI"
                  />
                  <Line 
                    type="monotone" 
                    dataKey="improved" 
                    stroke="#10b981" 
                    strokeWidth={2}
                    name="Improved AQI"
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Residue Management by Crop</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={residueData}>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                  <XAxis dataKey="category" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="baseline" fill="#ef4444" name="Baseline Burning" />
                  <Bar dataKey="avoided" fill="#10b981" name="Residue Avoided" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Map */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.8 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>Burning Hotspots Map</CardTitle>
          </CardHeader>
          <CardContent>
            <BurningHotspotMap />
          </CardContent>
        </Card>
      </motion.div>

      <AuthModal 
        isOpen={showAuth}
        onClose={() => setShowAuth(false)}
        onLogin={onLogin}
      />
    </div>
  )
}