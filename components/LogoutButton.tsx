'use client'

import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { useTranslation } from '@/hooks/useTranslation'

export function LogoutButton() {
  const router = useRouter()
  const supabase = createClient()
  const { t } = useTranslation()

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push('/')
    router.refresh()
  }

  return (
    <button
      onClick={handleLogout}
      className="btn btn-outline text-xs sm:text-sm md:text-base"
    >
      {t('nav.logout')}
    </button>
  )
}

