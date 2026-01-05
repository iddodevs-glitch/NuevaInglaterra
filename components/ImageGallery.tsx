'use client'

import Image from 'next/image'
import { useTranslation } from '@/hooks/useTranslation'

interface GalleryImage {
  id: number
  src: string
  alt: string
}

export function ImageGallery() {
  const { t } = useTranslation()
  
  // Imágenes de la galería
  const images: GalleryImage[] = [
    {
      id: 1,
      src: '/images/gallery/img1.jpg',
      alt: 'Actividad educativa',
    },
    {
      id: 2,
      src: '/images/gallery/img2.jpg',
      alt: 'Actividad educativa',
    },
    {
      id: 3,
      src: '/images/gallery/img3.jpg',
      alt: 'Actividad educativa',
    },
    {
      id: 4,
      src: '/images/gallery/img4.jpg',
      alt: 'Actividad educativa',
    },
    {
      id: 5,
      src: '/images/gallery/img5.jpg',
      alt: 'Actividad educativa',
    },
    {
      id: 6,
      src: '/images/gallery/img6.jpg',
      alt: 'Actividad educativa',
    },
  ]

  return (
    <div className="mt-16 sm:mt-24 mb-16 sm:mb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Título */}
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            {t('home.gallery.title')}
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-600 to-pink-600 mx-auto rounded-full"></div>
        </div>
        
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-6">
          {images.map((image) => (
            <div
              key={image.id}
              className="relative aspect-square rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 group"
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-300"
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 33vw"
                onError={(e) => {
                  // Si la imagen no existe, mostrar un placeholder
                  const target = e.currentTarget
                  target.style.display = 'none'
                  const parent = target.parentElement
                  if (parent) {
                    parent.style.backgroundColor = '#e5e7eb'
                    parent.innerHTML = `
                      <div class="flex items-center justify-center h-full text-gray-400">
                        <svg class="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                      </div>
                    `
                  }
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

