import { useEffect, useRef } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

export const BurningHotspotMap = () => {
  const mapRef = useRef<HTMLDivElement>(null)
  const mapInstanceRef = useRef<L.Map | null>(null)

  const hotspots = [
    { lat: 28.7041, lng: 77.1025, intensity: 85, location: "Delhi NCR" },
    { lat: 30.7333, lng: 76.7794, intensity: 92, location: "Chandigarh" },
    { lat: 26.9124, lng: 75.7873, intensity: 78, location: "Jaipur" },
    { lat: 28.9845, lng: 77.7064, intensity: 88, location: "Meerut" },
    { lat: 29.9457, lng: 76.8178, intensity: 95, location: "Kurukshetra" },
  ]

  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return

    // Initialize map
    const map = L.map(mapRef.current).setView([28.7041, 77.1025], 7)
    mapInstanceRef.current = map

    // Add tile layer
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors'
    }).addTo(map)

    // Custom marker styles
    const createPulsingMarker = (intensity: number) => {
      const size = Math.max(20, intensity / 3)
      const color = intensity > 90 ? '#ef4444' : intensity > 80 ? '#f97316' : '#eab308'
      
      return L.divIcon({
        html: `
          <div class="relative">
            <div class="absolute inset-0 rounded-full animate-ping" style="background-color: ${color}; opacity: 0.4; width: ${size}px; height: ${size}px;"></div>
            <div class="relative rounded-full" style="background-color: ${color}; width: ${size}px; height: ${size}px;"></div>
          </div>
        `,
        className: 'custom-marker',
        iconSize: [size, size],
        iconAnchor: [size / 2, size / 2]
      })
    }

    // Add markers
    hotspots.forEach(hotspot => {
      const marker = L.marker([hotspot.lat, hotspot.lng], {
        icon: createPulsingMarker(hotspot.intensity)
      }).addTo(map)

      marker.bindPopup(`
        <div class="p-2">
          <h3 class="font-semibold">${hotspot.location}</h3>
          <p class="text-sm text-gray-600">Burning Intensity: ${hotspot.intensity}%</p>
        </div>
      `)
    })

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove()
        mapInstanceRef.current = null
      }
    }
  }, [])

  return (
    <div 
      ref={mapRef} 
      className="w-full h-96 rounded-lg overflow-hidden shadow-lg"
      style={{ background: '#f0f9ff' }}
    />
  )
}