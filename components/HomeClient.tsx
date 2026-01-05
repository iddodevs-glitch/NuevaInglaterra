'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useTranslation } from '@/hooks/useTranslation'
import { Database } from '@/lib/supabase/types'
import { TestimonialsScroll } from './TestimonialsScroll'
import { ImageGallery } from './ImageGallery'

type Course = Database['public']['Tables']['courses']['Row']

interface HomeClientProps {
  courses: Course[]
}

export function HomeClient({ courses }: HomeClientProps) {
  const { t } = useTranslation()

  return (
    <>
      {/* Sección dividida: Matrículas Presenciales y Aula Virtual */}
      <div className="bg-gradient-to-br from-gray-100 via-purple-50 to-pink-50 rounded-3xl p-6 sm:p-8 lg:p-12 mb-8 sm:mb-12 shadow-lg">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
        {/* Matrículas Presenciales */}
        <div className="relative h-64 sm:h-80 md:h-96 rounded-lg overflow-hidden shadow-lg group">
          <div 
            className="absolute inset-0 bg-cover bg-center transition-transform duration-300 group-hover:scale-105"
            style={{ backgroundImage: 'url(/images/clase.jpg)' }}
          >
            <div className="absolute inset-0 bg-black bg-opacity-40 group-hover:bg-opacity-50 transition-opacity"></div>
          </div>
          <div className="relative h-full flex flex-col justify-center items-center text-center p-4 sm:p-6 md:p-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2 sm:mb-4">
              {t('home.presencial.title')}
            </h2>
            <p className="text-white mb-4 sm:mb-6 text-sm sm:text-base md:text-lg px-2">
              {t('home.presencial.description')}
            </p>
            <Link 
              href="/matriculas-presenciales" 
              className="bg-white text-blue-600 px-6 sm:px-8 py-2 sm:py-3 rounded-lg font-bold hover:bg-gray-100 transition-colors text-sm sm:text-base"
            >
              {t('home.presencial.button')}
            </Link>
          </div>
        </div>

        {/* Aula Virtual */}
        <div className="relative h-64 sm:h-80 md:h-96 rounded-lg overflow-hidden shadow-lg group">
          <div 
            className="absolute inset-0 bg-cover bg-center transition-transform duration-300 group-hover:scale-105"
            style={{ backgroundImage: 'url(/images/virtual.png)' }}
          >
            <div className="absolute inset-0 bg-black bg-opacity-40 group-hover:bg-opacity-50 transition-opacity"></div>
          </div>
          <div className="relative h-full flex flex-col justify-center items-center text-center p-4 sm:p-6 md:p-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2 sm:mb-4">
              {t('home.virtual.title')}
            </h2>
            <p className="text-white mb-4 sm:mb-6 text-sm sm:text-base md:text-lg px-2">
              {t('home.virtual.description')}
            </p>
            <Link 
              href="/login" 
              className="bg-white text-blue-600 px-6 sm:px-8 py-2 sm:py-3 rounded-lg font-bold hover:bg-gray-100 transition-colors text-sm sm:text-base"
            >
              {t('home.virtual.button')}
            </Link>
          </div>
        </div>
        </div>
      </div>

      {/* Banner */}
      <div className="mb-8 sm:mb-12 mt-8 sm:mt-12">
        <div className="relative w-full rounded-lg overflow-hidden shadow-lg">
          <Image
            src="/images/banner.jpg"
            alt="Banner"
            width={1200}
            height={400}
            className="w-full h-auto object-cover"
            priority
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mt-8 sm:mt-12">
        {courses.map((course) => (
          <Link
            key={course.id}
            href={`/courses/${course.slug}`}
            className="card card-hover"
          >
            <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2">
              {course.title}
            </h3>
            <p className="text-sm sm:text-base text-gray-600 line-clamp-3">
              {course.description}
            </p>
          </Link>
        ))}
      </div>

      {/* Sección de Video */}
      <div className="mt-8 sm:mt-12 mb-8 sm:mb-12">
        <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 sm:p-12 lg:p-16 shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
            <div className="order-2 lg:order-1">
              <div className="inline-block mb-4">
                <span className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-2 rounded-full text-sm font-bold">
                  {t('home.video.tag')}
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 leading-tight">
                {t('home.video.title')}
              </h2>
              <h3 className="text-xl sm:text-2xl bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent font-bold mb-6">
                {t('home.video.subtitle')}
              </h3>
              <p className="text-gray-600 text-base sm:text-lg leading-relaxed mb-6">
                {t('home.video.description')}
              </p>
              <div className="flex items-center space-x-4 text-sm text-gray-500">
                <div className="flex items-center">
                  <svg className="w-5 h-5 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  {t('home.video.certificate')}
                </div>
                <div className="flex items-center">
                  <svg className="w-5 h-5 text-blue-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" />
                  </svg>
                  {t('home.video.unlimited')}
                </div>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <div className="video-container rounded-xl shadow-2xl overflow-hidden">
                <iframe
                  src="https://www.youtube.com/embed/dQw4w9WgXcQ"
                  title="Video promocional"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Galería de Imágenes */}
      <ImageGallery />

      {/* Sección de Testimonios - Scroll Horizontal */}
      <TestimonialsScroll />
    </>
  )
}

