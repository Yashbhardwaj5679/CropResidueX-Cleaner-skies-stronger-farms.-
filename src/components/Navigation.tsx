import { motion } from 'framer-motion'
import { useState } from 'react'
import { 
  Home, 
  BarChart3, 
  Lightbulb, 
  User, 
  Menu, 
  X,
  Leaf
} from 'lucide-react'
import { cn } from '../lib/utils'

interface NavigationProps {
  currentPage: string
  onPageChange: (page: string) => void
}

export const Navigation = ({ currentPage, onPageChange }: NavigationProps) => {
  const [isOpen, setIsOpen] = useState(false)

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'impact', label: 'Impact', icon: BarChart3 },
    { id: 'recommendations', label: 'Recommendations', icon: Lightbulb },
    { id: 'profile', label: 'Profile', icon: User },
  ]

  return (
    <>
      {/* Mobile Menu Button */}
      <motion.button
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-white/90 backdrop-blur-md rounded-lg shadow-lg"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </motion.button>

      {/* Sidebar */}
      <motion.div
        className={cn(
          "fixed left-0 top-0 h-full w-64 bg-white/90 backdrop-blur-md shadow-xl z-40 lg:translate-x-0",
          isOpen ? "translate-x-0" : "-translate-x-full"
        )}
        initial={{ x: -256 }}
        animate={{ x: isOpen || window.innerWidth >= 1024 ? 0 : -256 }}
        transition={{ type: "spring", damping: 25 }}
      >
        <div className="p-6">
          <motion.div
            className="flex items-center gap-3 mb-8"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-blue-500 rounded-lg flex items-center justify-center">
              <Leaf className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
                CropResidueX
              </h1>
              <p className="text-xs text-gray-500">Cleaner Skies, Stronger Farms</p>
            </div>
          </motion.div>

          <nav className="space-y-2">
            {navItems.map((item, index) => {
              const Icon = item.icon
              return (
                <motion.button
                  key={item.id}
                  className={cn(
                    "w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200",
                    currentPage === item.id
                      ? "bg-gradient-to-r from-green-500 to-blue-500 text-white shadow-lg"
                      : "text-gray-700 hover:bg-gray-100 hover:shadow-md"
                  )}
                  onClick={() => {
                    onPageChange(item.id)
                    setIsOpen(false)
                  }}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 + 0.2 }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                </motion.button>
              )
            })}
          </nav>
        </div>
      </motion.div>

      {/* Overlay for mobile */}
      {isOpen && (
        <motion.div
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  )
}