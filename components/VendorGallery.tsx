'use client'

import { useState } from 'react'
import Image from 'next/image'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface VendorGalleryProps {
  images: string[]
  vendorName: string
  maxImages: number
}

export function VendorGallery({ images, vendorName, maxImages }: VendorGalleryProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  
  // Limit images based on tier
  const displayImages = images.slice(0, maxImages)

  if (displayImages.length === 0) {
    return (
      <div className="h-64 sm:h-80 lg:h-96 rounded-2xl bg-muted flex items-center justify-center">
        <p className="text-muted-foreground">No images available</p>
      </div>
    )
  }

  if (displayImages.length === 1) {
    return (
      <div className="relative h-64 sm:h-80 lg:h-96 rounded-2xl overflow-hidden">
        <Image
          src={displayImages[0]}
          alt={`${vendorName} product image`}
          fill
          className="object-cover"
          priority
        />
      </div>
    )
  }

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? displayImages.length - 1 : prev - 1))
  }

  const goToNext = () => {
    setCurrentIndex((prev) => (prev === displayImages.length - 1 ? 0 : prev + 1))
  }

  return (
    <div className="space-y-4">
      {/* Main image */}
      <div className="relative h-64 sm:h-80 lg:h-96 rounded-2xl overflow-hidden group">
        <Image
          src={displayImages[currentIndex]}
          alt={`${vendorName} product image ${currentIndex + 1}`}
          fill
          className="object-cover transition-opacity"
          priority
        />
        
        {/* Navigation arrows */}
        <Button
          variant="secondary"
          size="icon"
          className="absolute left-3 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-white/80 hover:bg-white"
          onClick={goToPrevious}
          aria-label="Previous image"
        >
          <ChevronLeft className="h-5 w-5" />
        </Button>
        <Button
          variant="secondary"
          size="icon"
          className="absolute right-3 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-white/80 hover:bg-white"
          onClick={goToNext}
          aria-label="Next image"
        >
          <ChevronRight className="h-5 w-5" />
        </Button>

        {/* Image counter */}
        <div className="absolute bottom-3 right-3 bg-black/50 text-white text-sm px-2 py-1 rounded-lg">
          {currentIndex + 1} / {displayImages.length}
        </div>
      </div>

      {/* Thumbnails */}
      {displayImages.length > 1 && (
        <div className="flex gap-2 overflow-x-auto pb-2">
          {displayImages.map((image, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={cn(
                "relative h-16 w-16 flex-shrink-0 rounded-lg overflow-hidden border-2 transition-all",
                currentIndex === index
                  ? "border-farm-green ring-2 ring-farm-green ring-offset-2"
                  : "border-transparent hover:border-muted-foreground/50"
              )}
              aria-label={`View image ${index + 1}`}
            >
              <Image
                src={image}
                alt={`${vendorName} thumbnail ${index + 1}`}
                fill
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
