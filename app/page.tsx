import { createClient } from '@/lib/supabase/server'
import { Navbar } from '@/components/Navbar'
import { HomeClient } from '@/components/HomeClient'
import { Footer } from '@/components/Footer'

export default async function Home() {
  const supabase = await createClient()
  
  const { data: courses } = await supabase
    .from('courses')
    .select('*')
    .eq('published', true)
    .order('created_at', { ascending: false })
    .limit(6)

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-12 w-full">
        <HomeClient courses={courses || []} />
      </main>
      <Footer />
    </div>
  )
}

