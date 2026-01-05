'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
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

export function TestimonialsScroll() {
  const { t, locale } = useTranslation()
  const scrollRef = useRef<HTMLDivElement>(null)

  const testimonials: Testimonial[] = [
    {
      id: 1,
      name: 'Juan Martínez',
      role: t('home.testimonials.role'),
      initials: 'JM',
      image: '/images/students/juan-martinez.jpg',
      text: locale === 'es' 
        ? 'Excelente plataforma. Los cursos son muy completos y el contenido es de alta calidad.'
        : 'Excellent platform. The courses are very complete and the content is of high quality.',
      gradient: 'from-purple-500 to-pink-500',
    },
    {
      id: 2,
      name: 'María Castillo',
      role: t('home.testimonials.role'),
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
      role: t('home.testimonials.role'),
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
      role: t('home.testimonials.role'),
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
      role: t('home.testimonials.role'),
      initials: 'LF',
      image: '/images/students/luis-fernandez.jpg',
      text: locale === 'es'
        ? 'La plataforma es intuitiva y fácil de usar. Definitivamente la recomiendo.'
        : 'The platform is intuitive and easy to use. I definitely recommend it.',
      gradient: 'from-indigo-500 to-purple-500',
    },
  ]

  // Duplicar testimonios para efecto infinito
  const duplicatedTestimonials = [...testimonials, ...testimonials]

  useEffect(() => {
    const scrollContainer = scrollRef.current
    if (!scrollContainer) return

    let scrollPosition = 0
    let animationId: number | null = null
    const scrollSpeed = 0.5 // Velocidad de desplazamiento (píxeles por frame)

    const scroll = () => {
      if (!scrollContainer) {
        if (animationId) cancelAnimationFrame(animationId)
        return
      }
      
      scrollPosition += scrollSpeed
      const maxScroll = scrollContainer.scrollWidth / 2
      
      // Si llegamos al final, reiniciamos suavemente sin notar el salto
      if (scrollPosition >= maxScroll) {
        scrollPosition = scrollPosition - maxScroll
      }
      
      scrollContainer.scrollLeft = scrollPosition
      animationId = requestAnimationFrame(scroll)
    }

    // Esperar un poco para que el DOM se renderice completamente
    const timeoutId = setTimeout(() => {
      animationId = requestAnimationFrame(scroll)
    }, 100)

    return () => {
      clearTimeout(timeoutId)
      if (animationId) {
        cancelAnimationFrame(animationId)
      }
    }
  }, [])

  return (
    <div className="mt-16 sm:mt-24 mb-8 sm:mb-12">
      <div className="text-center mb-12">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
          {t('home.testimonials.title')}
        </h2>
        <div className="w-24 h-1 bg-gradient-to-r from-purple-600 to-pink-600 mx-auto rounded-full"></div>
      </div>

      {/* Contenedor de scroll horizontal */}
      <div className="overflow-hidden w-full">
        <div
          ref={scrollRef}
          className="flex gap-6 px-4 sm:px-6 lg:px-8"
          style={{
            overflowX: 'auto',
            overflowY: 'hidden',
            scrollBehavior: 'auto',
            WebkitOverflowScrolling: 'touch',
          }}
        >
          {duplicatedTestimonials.map((testimonial, index) => (
            <div
              key={`${testimonial.id}-${index}`}
              className="flex-shrink-0 w-80 bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300 border border-gray-100"
            >
              {/* Imagen/Avatar */}
              <div className="flex justify-center mb-4">
                {testimonial.image ? (
                  <div className="relative w-24 h-24 rounded-full overflow-hidden ring-4 ring-white shadow-xl">
                    <Image
                      src={testimonial.image}
                      alt={testimonial.name}
                      fill
                      className="object-cover"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none'
                      }}
                    />
                    <div className={`absolute inset-0 bg-gradient-to-br ${testimonial.gradient} flex items-center justify-center text-white text-2xl font-bold`}>
                      {testimonial.initials}
                    </div>
                  </div>
                ) : (
                  <div className={`w-24 h-24 rounded-full bg-gradient-to-br ${testimonial.gradient} flex items-center justify-center text-white text-2xl font-bold shadow-xl ring-4 ring-white`}>
                    {testimonial.initials}
                  </div>
                )}
              </div>

              {/* Estrellas */}
              <div className="flex justify-center mb-3">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 fill-yellow-400" viewBox="0 0 20 20">
                    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                  </svg>
                ))}
              </div>

              {/* Nombre/Título */}
              <h3 className="text-center font-bold text-gray-900 text-lg mb-2">
                {testimonial.name}
              </h3>

              {/* Rol */}
              <p className="text-center text-gray-500 text-sm mb-4">
                {testimonial.role}
              </p>

              {/* Texto del testimonio */}
              <p className="text-gray-700 text-center leading-relaxed italic">
                "{testimonial.text}"
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Botón Matrículas Abiertas */}
      <div className="text-center mt-6 sm:mt-8 mb-4 sm:mb-6">
        <Link
          href="/admisiones"
          className="inline-block px-8 sm:px-12 py-3 sm:py-4 rounded-lg font-bold text-white text-base sm:text-lg transition-all hover:opacity-90 shadow-lg hover:shadow-xl"
          style={{
            background: 'linear-gradient(to right, #a855f7, #ec4899, #f43f5e)',
          }}
        >
          {t('home.enrollments.open')}
        </Link>
      </div>
    </div>
  )
}

