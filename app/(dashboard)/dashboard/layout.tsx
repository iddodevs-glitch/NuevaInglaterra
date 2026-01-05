import { requireAuth } from '@/lib/auth'
import { createClient } from '@/lib/supabase/server'
import { AdminNavbar } from '@/components/AdminNavbar'
import { Navbar } from '@/components/Navbar'

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const user = await requireAuth()
  const supabase = await createClient()
  
  // Verificar si el usuario es admin
  const { data: profile } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', user.id)
    .single()

  const isAdmin = profile?.role === 'admin'

  return (
    <div className="min-h-screen bg-gray-50">
      {isAdmin ? <AdminNavbar /> : <Navbar />}
      {children}
    </div>
  )
}
