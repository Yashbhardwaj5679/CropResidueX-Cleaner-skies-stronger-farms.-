import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { LandingPage } from './components/LandingPage'
import { Dashboard } from './components/Dashboard'
import { Impact } from './components/Impact'
import { Recommendations } from './components/Recommendations'
import { Profile } from './components/Profile'
import { Navigation } from './components/Navigation'
import { Footer } from './components/Footer'

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [currentPage, setCurrentPage] = useState('dashboard')

  const handleLogin = () => {
    setIsAuthenticated(true)
  }

  const handleLogout = () => {
    setIsAuthenticated(false)
    setCurrentPage('dashboard')
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard />
      case 'impact':
        return <Impact />
      case 'recommendations':
        return <Recommendations />
      case 'profile':
        return <Profile onLogout={handleLogout} />
      default:
        return <Dashboard />
    }
  }

  if (!isAuthenticated) {
    return <LandingPage onLogin={handleLogin} />
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Navigation currentPage={currentPage} onPageChange={setCurrentPage} />
      
      <main className="lg:ml-64 min-h-screen">
        <div className="p-6 lg:p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPage}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              {renderPage()}
            </motion.div>
          </AnimatePresence>
        </div>
        <Footer />
      </main>
    </div>
  )
}

export default App