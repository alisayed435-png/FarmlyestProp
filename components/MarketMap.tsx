'use client'

import { useEffect, useRef, useState } from 'react'
import 'leaflet/dist/leaflet.css'

interface MarketMapProps {
  lat: number
  lng: number
  name: string
}

function MarketMap({ lat, lng, name }: MarketMapProps) {
  const mapRef = useRef<HTMLDivElement>(null)
  const mapInstanceRef = useRef<L.Map | null>(null)
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
  }, [])

  useEffect(() => {
    if (!isClient || !mapRef.current || mapInstanceRef.current) return

    // Dynamically import leaflet on client side only
    const initMap = async () => {
      const L = (await import('leaflet')).default

      if (!mapRef.current || mapInstanceRef.current) return

      // Fix for default marker icons in Next.js
      delete (L.Icon.Default.prototype as { _getIconUrl?: unknown })._getIconUrl
      L.Icon.Default.mergeOptions({
        iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
        iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
        shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
      })

      const map = L.map(mapRef.current).setView([lat, lng], 15)

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      }).addTo(map)

      L.marker([lat, lng])
        .addTo(map)
        .bindPopup(name)
        .openPopup()

      mapInstanceRef.current = map
    }

    initMap()

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove()
        mapInstanceRef.current = null
      }
    }
  }, [isClient, lat, lng, name])

  if (!isClient) {
    return (
      <div 
        className="h-64 w-full rounded-xl bg-muted animate-pulse flex items-center justify-center"
        aria-label={`Map showing location of ${name}`}
      >
        <span className="text-muted-foreground">Loading map...</span>
      </div>
    )
  }

  return (
    <div 
      ref={mapRef} 
      className="h-64 w-full rounded-xl overflow-hidden"
      aria-label={`Map showing location of ${name}`}
    />
  )
}

export default MarketMap
export { MarketMap }