'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useTranslation } from '@/hooks/useTranslation'
import { LogoutButton } from './LogoutButton'

export function AdminNavbar() {
  const { t } = useTranslation()

  return (
    <nav className="bg-white border-b border-gray-200 shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/admin" className="flex items-center">
            <Image 
              src="/images/logo.svg" 
              alt="Nueva Inglaterra" 
              width={80} 
              height={80}
              className="h-10 w-auto"
              priority
            />
          </Link>

          {/* Menú de navegación */}
          <div className="flex items-center space-x-1 sm:space-x-2 md:space-x-4">
            <Link
              href="/admin/administradores/crear"
              className="px-3 sm:px-4 py-2 text-sm sm:text-base text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-md font-medium transition-colors"
            >
              {t('admin.nav.createAdmin')}
            </Link>
            <Link
              href="/admin/profesores/crear"
              className="px-3 sm:px-4 py-2 text-sm sm:text-base text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-md font-medium transition-colors"
            >
              {t('admin.nav.createTeacher')}
            </Link>
            <Link
              href="/admin/alumnos/crear"
              className="px-3 sm:px-4 py-2 text-sm sm:text-base text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-md font-medium transition-colors"
            >
              {t('admin.nav.createStudent')}
            </Link>
            <Link
              href="/admin/configuracion"
              className="p-2 text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors"
              title={t('admin.nav.settings')}
            >
              <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </Link>
            <div className="ml-2 pl-2 border-l border-gray-300">
              <LogoutButton />
            </div>
          </div>
        </div>
      </div>
    </nav>
  )
}

