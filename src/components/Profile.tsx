import { motion } from 'framer-motion'
import { useState } from 'react'
import { 
  User, 
  Mail, 
  MapPin, 
  Calendar,
  Settings,
  LogOut,
  Edit,
  Save,
  X
} from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { Button } from './ui/button'
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar'

interface ProfileProps {
  onLogout: () => void
}

export const Profile = ({ onLogout }: ProfileProps) => {
  const [isEditing, setIsEditing] = useState(false)
  const [profile, setProfile] = useState({
    name: 'Sarah Johnson',
    email: 'sarah.johnson@example.com',
    location: 'Punjab, India',
    joinDate: 'March 2024',
    farmSize: '150 hectares',
    cropTypes: 'Rice, Wheat, Sugarcane'
  })

  const [editProfile, setEditProfile] = useState(profile)

  const handleSave = () => {
    setProfile(editProfile)
    setIsEditing(false)
  }

  const handleCancel = () => {
    setEditProfile(profile)
    setIsEditing(false)
  }

  const handleLogout = () => {
    console.log('Logging out...')
    onLogout()
  }

  const stats = [
    { label: 'Days Active', value: '127' },
    { label: 'Recommendations Followed', value: '8' },
    { label: 'Community Rank', value: '#23' },
    { label: 'Impact Score', value: '892' }
  ]

  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Profile</h1>
        <p className="text-gray-600">Manage your account and track your journey</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Info */}
        <motion.div
          className="lg:col-span-2"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Profile Information</CardTitle>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setIsEditing(!isEditing)}
                  disabled={isEditing}
                >
                  <Edit className="w-4 h-4 mr-2" />
                  Edit
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center space-x-6">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <Avatar className="w-20 h-20">
                    <AvatarImage src="https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2" />
                    <AvatarFallback className="text-xl bg-gradient-to-br from-green-400 to-blue-500 text-white">
                      SJ
                    </AvatarFallback>
                  </Avatar>
                </motion.div>
                <div className="flex-1">
                  {isEditing ? (
                    <input
                      type="text"
                      value={editProfile.name}
                      onChange={(e) => setEditProfile(prev => ({ ...prev, name: e.target.value }))}
                      className="text-2xl font-bold bg-transparent border-b border-gray-300 focus:border-green-500 outline-none w-full"
                    />
                  ) : (
                    <h2 className="text-2xl font-bold text-gray-900">{profile.name}</h2>
                  )}
                  <p className="text-gray-600">Sustainable Farming Advocate</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <Mail className="w-5 h-5 text-gray-400" />
                    <div>
                      <p className="text-sm text-gray-500">Email</p>
                      {isEditing ? (
                        <input
                          type="email"
                          value={editProfile.email}
                          onChange={(e) => setEditProfile(prev => ({ ...prev, email: e.target.value }))}
                          className="bg-transparent border-b border-gray-300 focus:border-green-500 outline-none"
                        />
                      ) : (
                        <p className="font-medium">{profile.email}</p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center space-x-3">
                    <MapPin className="w-5 h-5 text-gray-400" />
                    <div>
                      <p className="text-sm text-gray-500">Location</p>
                      {isEditing ? (
                        <input
                          type="text"
                          value={editProfile.location}
                          onChange={(e) => setEditProfile(prev => ({ ...prev, location: e.target.value }))}
                          className="bg-transparent border-b border-gray-300 focus:border-green-500 outline-none"
                        />
                      ) : (
                        <p className="font-medium">{profile.location}</p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center space-x-3">
                    <Calendar className="w-5 h-5 text-gray-400" />
                    <div>
                      <p className="text-sm text-gray-500">Member Since</p>
                      <p className="font-medium">{profile.joinDate}</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <p className="text-sm text-gray-500">Farm Size</p>
                    {isEditing ? (
                      <input
                        type="text"
                        value={editProfile.farmSize}
                        onChange={(e) => setEditProfile(prev => ({ ...prev, farmSize: e.target.value }))}
                        className="bg-transparent border-b border-gray-300 focus:border-green-500 outline-none"
                      />
                    ) : (
                      <p className="font-medium">{profile.farmSize}</p>
                    )}
                  </div>

                  <div>
                    <p className="text-sm text-gray-500">Crop Types</p>
                    {isEditing ? (
                      <input
                        type="text"
                        value={editProfile.cropTypes}
                        onChange={(e) => setEditProfile(prev => ({ ...prev, cropTypes: e.target.value }))}
                        className="bg-transparent border-b border-gray-300 focus:border-green-500 outline-none w-full"
                      />
                    ) : (
                      <p className="font-medium">{profile.cropTypes}</p>
                    )}
                  </div>
                </div>
              </div>

              {isEditing && (
                <motion.div
                  className="flex gap-3"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <Button onClick={handleSave} className="flex-1">
                    <Save className="w-4 h-4 mr-2" />
                    Save Changes
                  </Button>
                  <Button variant="outline" onClick={handleCancel}>
                    <X className="w-4 h-4 mr-2" />
                    Cancel
                  </Button>
                </motion.div>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* Stats and Actions */}
        <motion.div
          className="space-y-6"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Your Stats</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {stats.map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    className="flex justify-between items-center p-3 rounded-lg bg-gradient-to-r from-gray-50 to-gray-100"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                    whileHover={{ scale: 1.02 }}
                  >
                    <span className="text-sm text-gray-600">{stat.label}</span>
                    <span className="font-bold text-gray-900">{stat.value}</span>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Account Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Button variant="outline" className="w-full justify-start" size="sm">
                  <Settings className="w-4 h-4 mr-3" />
                  Settings
                </Button>
              </motion.div>
              
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Button 
                  variant="outline" 
                  className="w-full justify-start text-red-600 border-red-200 hover:bg-red-50" 
                  size="sm"
                  onClick={handleLogout}
                >
                  <LogOut className="w-4 h-4 mr-3" />
                  Logout
                </Button>
              </motion.div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}