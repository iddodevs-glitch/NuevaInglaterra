'use client'

import Link from 'next/link'
import { useTranslation } from '@/hooks/useTranslation'
import { LogoutButton } from './LogoutButton'

interface NavbarClientProps {
  user: any
  isAdmin: boolean
}

export function NavbarClient({ user, isAdmin }: NavbarClientProps) {
  const { t } = useTranslation()

  return (
    <>
      <Link href="/quienes-somos" className="text-xs sm:text-sm md:text-base text-gray-700 hover:text-gray-900 hidden md:inline">
        {t('nav.about')}
      </Link>
      <Link href="/oferta-academica" className="text-xs sm:text-sm md:text-base text-gray-700 hover:text-gray-900 hidden md:inline">
        {t('nav.academic')}
      </Link>
      <Link href="/admisiones" className="text-xs sm:text-sm md:text-base text-gray-700 hover:text-gray-900 hidden md:inline">
        {t('nav.admissions')}
      </Link>
      <Link href="/comunidad" className="text-xs sm:text-sm md:text-base text-gray-700 hover:text-gray-900 hidden md:inline">
        {t('nav.community')}
      </Link>
      {user ? (
        <>
          <Link href="/dashboard" className="text-xs sm:text-sm md:text-base text-gray-700 hover:text-gray-900 hidden sm:inline">
            {t('nav.dashboard')}
          </Link>
          {isAdmin && (
            <Link href="/admin" className="text-xs sm:text-sm md:text-base text-gray-700 hover:text-gray-900 hidden sm:inline">
              {t('nav.admin')}
            </Link>
          )}
          <LogoutButton />
        </>
      ) : null}
    </>
  )
}

