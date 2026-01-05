'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useTranslation } from '@/hooks/useTranslation'

export function Footer() {
  const { t } = useTranslation()

  return (
    <footer className="text-white border-t-4 border-blue-600 mt-8 sm:mt-12 w-full" style={{
      background: 'linear-gradient(to bottom, #dc2626, #991b1b, #7f1d1d)'
    }}>
      <div className="w-full px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Logo y descripción */}
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="flex items-center mb-4">
              <Image 
                src="/images/logo.svg" 
                alt="Nueva Inglaterra" 
                width={120} 
                height={120}
                className="h-16 w-auto"
              />
            </Link>
            <p className="text-red-100 text-sm">
              {t('footer.description')}
            </p>
          </div>

          {/* Enlaces rápidos */}
          <div>
            <h3 className="font-bold text-lg mb-4">{t('footer.quickLinks')}</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/courses" className="text-red-100 hover:text-white text-sm transition-colors">
                  {t('nav.courses')}
                </Link>
              </li>
              <li>
                <Link href="/login" className="text-red-100 hover:text-white text-sm transition-colors">
                  {t('auth.login')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contacto */}
          <div>
            <h3 className="font-bold text-lg mb-4">{t('footer.contact')}</h3>
            <ul className="space-y-2 text-sm text-red-100">
              <li>{t('footer.email')}: info@nuevainglaterra.com</li>
              <li>{t('footer.phone')}: +1 234 567 890</li>
            </ul>
          </div>
        </div>

        {/* Línea divisoria y copyright */}
        <div className="border-t border-red-700 pt-8 mt-8">
          <div className="flex flex-col sm:flex-row justify-between items-center">
            <p className="text-red-100 text-sm mb-4 sm:mb-0">
              © {new Date().getFullYear()} Nueva Inglaterra. {t('footer.copyright')}
            </p>
            <div className="flex space-x-6">
              <Link href="/privacy" className="text-red-100 hover:text-white text-sm transition-colors">
                {t('footer.privacy')}
              </Link>
              <Link href="/terms" className="text-red-100 hover:text-white text-sm transition-colors">
                {t('footer.terms')}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

