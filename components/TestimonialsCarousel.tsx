'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { useTranslation } from '@/hooks/useTranslation'

interface Testimonial {
  id: number
  name: string
  role: string
  image?: string
  initials: string
  text: string
  gradient: string
}

export function TestimonialsCarousel() {
  const { t, locale } = useTranslation()
  const [currentIndex, setCurrentIndex] = useState(0)

  const testimonials: Testimonial[] = [
    {
      id: 1,
      name: 'Juan Martínez',
      role: 'Estudiante',
      initials: 'JM',
      image: '/images/students/juan-martinez.jpg', // Ruta para foto real
      text: locale === 'es' 
        ? 'Excelente plataforma. Los cursos son muy completos y el contenido es de alta calidad.'
        : 'Excellent platform. The courses are very complete and the content is of high quality.',
      gradient: 'from-purple-500 to-pink-500',
    },
    {
      id: 2,
      name: 'María Castillo',
      role: 'Estudiante',
      initials: 'MC',
      image: '/images/students/maria-castillo.jpg',
      text: locale === 'es'
        ? 'He aprendido mucho y mejorado mis habilidades profesionalmente. Muy recomendado.'
        : 'I have learned a lot and improved my professional skills. Highly recommended.',
      gradient: 'from-blue-500 to-cyan-500',
    },
    {
      id: 3,
      name: 'Carlos Rodríguez',
      role: 'Estudiante',
      initials: 'CR',
      image: '/images/students/carlos-rodriguez.jpg',
      text: locale === 'es'
        ? 'La flexibilidad de estudiar a mi ritmo ha sido clave para mi éxito. Genial experiencia.'
        : 'The flexibility of studying at my own pace has been key to my success. Great experience.',
      gradient: 'from-green-500 to-emerald-500',
    },
    {
      id: 4,
      name: 'Ana García',
      role: 'Estudiante',
      initials: 'AG',
      image: '/images/students/ana-garcia.jpg',
      text: locale === 'es'
        ? 'Los instructores son expertos en sus campos. He obtenido conocimientos invaluables.'
        : 'The instructors are experts in their fields. I have gained invaluable knowledge.',
      gradient: 'from-orange-500 to-red-500',
    },
    {
      id: 5,
      name: 'Luis Fernández',
      role: 'Estudiante',
      initials: 'LF',
      image: '/images/students/luis-fernandez.jpg',
      text: locale === 'es'
        ? 'La plataforma es intuitiva y fácil de usar. Definitivamente la recomiendo.'
        : 'The platform is intuitive and easy to use. I definitely recommend it.',
      gradient: 'from-indigo-500 to-purple-500',
    },
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    }, 5000) // Cambia cada 5 segundos

    return () => clearInterval(interval)
  }, [testimonials.length])

  const goToSlide = (index: number) => {
    setCurrentIndex(index)
  }

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <div className="relative mt-16 sm:mt-24 mb-16 sm:mb-24 overflow-hidden">
      <div className="text-center mb-12">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
          {t('home.testimonials.title')}
        </h2>
        <div className="w-24 h-1 bg-gradient-to-r from-purple-600 to-pink-600 mx-auto rounded-full"></div>
      </div>

      {/* Carrusel Container */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Carrusel Wrapper */}
        <div className="relative overflow-hidden rounded-2xl">
          <div 
            className="flex transition-transform duration-700 ease-in-out"
            style={{ transform: `translateX(-${currentIndex * 100}%)` }}
          >
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.id}
                className="min-w-full px-4 sm:px-6"
              >
                <div className="bg-gradient-to-br from-white to-gray-50 rounded-3xl shadow-2xl p-8 sm:p-12 lg:p-16 border border-gray-100">
                  <div className="max-w-4xl mx-auto">
                    <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
                      {/* Avatar/Foto */}
                      <div className="flex-shrink-0">
                        {testimonial.image ? (
                          <div className="relative w-32 h-32 sm:w-40 sm:h-40 rounded-full overflow-hidden ring-4 ring-white shadow-xl">
                            <Image
                              src={testimonial.image}
                              alt={testimonial.name}
                              fill
                              className="object-cover"
                              onError={(e) => {
                                // Si la imagen no existe, mostrar iniciales
                                e.currentTarget.style.display = 'none'
                              }}
                            />
                            {/* Fallback con iniciales si no hay imagen */}
                            <div className={`absolute inset-0 bg-gradient-to-br ${testimonial.gradient} flex items-center justify-center text-white text-4xl font-bold`}>
                              {testimonial.initials}
                            </div>
                          </div>
                        ) : (
                          <div className={`w-32 h-32 sm:w-40 sm:h-40 rounded-full bg-gradient-to-br ${testimonial.gradient} flex items-center justify-center text-white text-4xl sm:text-5xl font-bold shadow-xl ring-4 ring-white`}>
                            {testimonial.initials}
                          </div>
                        )}
                      </div>

                      {/* Contenido */}
                      <div className="flex-1 text-center md:text-left">
                        <div className="flex justify-center md:justify-start mb-4">
                          {[...Array(5)].map((_, i) => (
                            <svg key={i} className="w-5 h-5 sm:w-6 sm:h-6 fill-yellow-400" viewBox="0 0 20 20">
                              <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                            </svg>
                          ))}
                        </div>
                        <blockquote className="text-lg sm:text-xl lg:text-2xl text-gray-700 font-medium mb-6 leading-relaxed italic">
                          "{testimonial.text}"
                        </blockquote>
                        <div>
                          <h4 className="font-bold text-gray-900 text-xl sm:text-2xl mb-1">
                            {testimonial.name}
                          </h4>
                          <p className="text-gray-500 text-base sm:text-lg">
                            {testimonial.role}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Navegación */}
        <div className="flex items-center justify-center mt-8 space-x-4">
          {/* Botón Anterior */}
          <button
            onClick={prevSlide}
            className="p-3 rounded-full bg-white shadow-lg hover:shadow-xl transition-all hover:scale-110 border border-gray-200"
            aria-label="Testimonio anterior"
          >
            <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          {/* Indicadores */}
          <div className="flex space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`h-3 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? 'w-8 bg-gradient-to-r from-purple-600 to-pink-600'
                    : 'w-3 bg-gray-300 hover:bg-gray-400'
                }`}
                aria-label={`Ir al testimonio ${index + 1}`}
              />
            ))}
          </div>

          {/* Botón Siguiente */}
          <button
            onClick={nextSlide}
            className="p-3 rounded-full bg-white shadow-lg hover:shadow-xl transition-all hover:scale-110 border border-gray-200"
            aria-label="Siguiente testimonio"
          >
            <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>

      {/* Indicador de progreso automático */}
      <div className="mt-6 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-1 bg-gray-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-purple-600 to-pink-600 rounded-full transition-all duration-5000 ease-linear"
            style={{
              width: `${((currentIndex + 1) / testimonials.length) * 100}%`,
              animation: 'progress 5s linear',
            }}
          />
        </div>
      </div>
    </div>
  )
}

