import { motion } from 'framer-motion'
import { Github, Chrome, X } from 'lucide-react'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog'
import { Button } from './ui/button'

interface AuthModalProps {
  isOpen: boolean
  onClose: () => void
  onLogin: () => void
}

export const AuthModal = ({ isOpen, onClose, onLogin }: AuthModalProps) => {
  const handleAuth = (provider: string) => {
    console.log(`Authenticating with ${provider}`)
    onLogin()
    onClose()
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-center text-2xl font-bold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
            Welcome to CropResidueX
          </DialogTitle>
        </DialogHeader>
        
        <motion.div
          className="space-y-4 py-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <p className="text-center text-gray-600 mb-6">
            Join the movement for cleaner skies and stronger farms
          </p>
          
          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Button
              onClick={() => handleAuth('google')}
              className="w-full bg-white text-gray-700 border border-gray-300 hover:bg-gray-50 shadow-md"
              size="lg"
            >
              <Chrome className="w-5 h-5 mr-3" />
              Continue with Google
            </Button>
          </motion.div>
          
          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Button
              onClick={() => handleAuth('github')}
              className="w-full bg-gray-900 text-white hover:bg-gray-800 shadow-md"
              size="lg"
            >
              <Github className="w-5 h-5 mr-3" />
              Continue with GitHub
            </Button>
          </motion.div>
          
          <div className="text-center">
            <p className="text-xs text-gray-500">
              By continuing, you agree to our terms and privacy policy
            </p>
          </div>
        </motion.div>
      </DialogContent>
    </Dialog>
  )
}