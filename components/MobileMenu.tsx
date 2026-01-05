'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useTranslation } from '@/hooks/useTranslation'
import { LogoutButton } from './LogoutButton'
import { LanguageSelectorMobile } from './LanguageSelectorMobile'

interface MobileMenuProps {
  user: any
  isAdmin: boolean
  onLinkClick?: () => void
}

export function MobileMenu({ user, isAdmin, onLinkClick }: MobileMenuProps) {
  const [isOpen, setIsOpen] = useState(false)
  const { t } = useTranslation()

  const toggleMenu = () => {
    setIsOpen(!isOpen)
  }

  const closeMenu = () => {
    setIsOpen(false)
    if (onLinkClick) onLinkClick()
  }

  return (
    <div className="md:hidden">
      {/* Botón Hamburguesa */}
      <button
        onClick={toggleMenu}
        className="p-2 rounded-md text-gray-700 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
        aria-label="Toggle menu"
      >
        {isOpen ? (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        )}
      </button>

      {/* Overlay y Menú */}
      {isOpen && (
        <>
          {/* Overlay oscuro */}
          <div
            className="fixed inset-0 bg-black bg-opacity-50 z-40"
            onClick={closeMenu}
          />
          
          {/* Menú lateral */}
          <div className="fixed top-0 right-0 h-full w-64 bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out">
            <div className="flex flex-col h-full">
              {/* Header del menú móvil */}
              <div className="flex items-center justify-between p-4 border-b border-gray-200">
                <span className="font-bold text-gray-900">Menú</span>
                <button
                  onClick={closeMenu}
                  className="p-2 rounded-md text-gray-700 hover:bg-gray-100"
                  aria-label="Close menu"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* Opciones del menú */}
              <nav className="flex-1 overflow-y-auto py-4">
                <div className="flex flex-col">
                  <Link
                    href="/quienes-somos"
                    onClick={closeMenu}
                    className="px-4 py-3 text-gray-700 hover:bg-gray-100 font-medium transition-colors"
                  >
                    {t('nav.about')}
                  </Link>
                  <Link
                    href="/oferta-academica"
                    onClick={closeMenu}
                    className="px-4 py-3 text-gray-700 hover:bg-gray-100 font-medium transition-colors"
                  >
                    {t('nav.academic')}
                  </Link>
                  <Link
                    href="/admisiones"
                    onClick={closeMenu}
                    className="px-4 py-3 text-gray-700 hover:bg-gray-100 font-medium transition-colors"
                  >
                    {t('nav.admissions')}
                  </Link>
                  <Link
                    href="/comunidad"
                    onClick={closeMenu}
                    className="px-4 py-3 text-gray-700 hover:bg-gray-100 font-medium transition-colors"
                  >
                    {t('nav.community')}
                  </Link>
                  
                  {/* Selector de idioma */}
                  <div className="px-4 py-2">
                    <LanguageSelectorMobile />
                  </div>
                  {user ? (
                    <>
                      <Link
                        href="/dashboard"
                        onClick={closeMenu}
                        className="px-4 py-3 text-gray-700 hover:bg-gray-100 font-medium transition-colors"
                      >
                        {t('nav.dashboard')}
                      </Link>
                      {isAdmin && (
                        <Link
                          href="/admin"
                          onClick={closeMenu}
                          className="px-4 py-3 text-gray-700 hover:bg-gray-100 font-medium transition-colors"
                        >
                          {t('nav.admin')}
                        </Link>
                      )}
                      <div className="px-4 py-3">
                        <LogoutButton />
                      </div>
                    </>
                  ) : null}
                </div>
              </nav>
            </div>
          </div>
        </>
      )}
    </div>
  )
}

