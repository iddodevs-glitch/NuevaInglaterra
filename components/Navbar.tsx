import Link from 'next/link'
import Image from 'next/image'
import { createClient } from '@/lib/supabase/server'
import { LanguageSelector } from './LanguageSelector'
import { NavbarClient } from './NavbarClient'
import { NavbarCoursesButton } from './NavbarCoursesButton'
import { TopBar } from './TopBar'
import { MobileMenu } from './MobileMenu'

export async function Navbar() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  let isAdmin = false
  if (user) {
    const { data: profile } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', user.id)
      .single()
    isAdmin = profile?.role === 'admin'
  }

  return (
    <>
      <TopBar />
      <div 
        className="h-1 w-full"
        style={{
          background: 'linear-gradient(to bottom, #dc2626, #991b1b, #7f1d1d)'
        }}
      ></div>
      <nav className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
          <div className="flex justify-between items-center py-2">
            <div className="flex items-center">
              <Link href="/" className="flex items-center">
                <Image 
                  src="/images/logo.svg" 
                  alt="Nueva Inglaterra" 
                  width={80} 
                  height={80}
                  className="h-12 sm:h-16 md:h-20 w-auto"
                  priority
                />
              </Link>
            </div>
            {/* Menú Desktop */}
            <div className="hidden md:flex items-center space-x-2 sm:space-x-3 font-bold">
              <NavbarClient user={user} isAdmin={isAdmin} />
              <LanguageSelector />
              <NavbarCoursesButton />
            </div>
            
            {/* Menú Móvil */}
            <div className="flex md:hidden items-center space-x-2 font-bold">
              <NavbarCoursesButton />
              <MobileMenu user={user} isAdmin={isAdmin} />
            </div>
          </div>
        </div>
      </nav>
    </>
  )
}

