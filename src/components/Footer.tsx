import { motion } from 'framer-motion'
import { Github, Twitter, Linkedin, ExternalLink } from 'lucide-react'

export const Footer = () => {
  const socialLinks = [
    { icon: Github, href: '#', label: 'GitHub Repository' },
    { icon: Twitter, href: '#', label: 'Follow us on Twitter' },
    { icon: Linkedin, href: '#', label: 'Connect on LinkedIn' }
  ]

  return (
    <motion.footer
      className="bg-gray-900 text-white py-8 mt-16"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">CropResidueX</h3>
            <p className="text-gray-400 mb-4">
              Empowering farmers to create cleaner skies and stronger farms through 
              sustainable crop residue management.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((link, index) => {
                const Icon = link.icon
                return (
                  <motion.a
                    key={link.label}
                    href={link.href}
                    className="p-2 bg-gray-800 rounded-lg hover:bg-gray-700 transition-colors"
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Icon className="w-5 h-5" />
                  </motion.a>
                )
              })}
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-white transition-colors">How It Works</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Success Stories</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Hackathon Credits</h4>
            <div className="space-y-2 text-gray-400">
              <p className="flex items-center gap-2">
                Built for Climate Tech Hackathon 2025
                <ExternalLink className="w-4 h-4" />
              </p>
              <p>Team: EcoInnovators</p>
              <p>Category: Environmental Impact</p>
            </div>
          </div>
        </div>

        <motion.div
          className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <p>&copy; 2025 CropResidueX. Built with ❤️ for a sustainable future.</p>
        </motion.div>
      </div>
    </motion.footer>
  )
}