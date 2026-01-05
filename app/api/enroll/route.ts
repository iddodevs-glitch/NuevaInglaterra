import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'

export async function POST(request: NextRequest) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  const formData = await request.formData()
  const courseId = formData.get('course_id') as string

  if (!courseId) {
    return NextResponse.json({ error: 'Course ID required' }, { status: 400 })
  }

  // Check if already enrolled
  const { data: existing } = await supabase
    .from('enrollments')
    .select('*')
    .eq('user_id', user.id)
    .eq('course_id', courseId)
    .single()

  if (existing) {
    // Update to active if cancelled
    if (existing.status === 'cancelled') {
      await supabase
        .from('enrollments')
        .update({ status: 'active' })
        .eq('id', existing.id)
    }
    // Get course slug for redirect
  const { data: course } = await supabase
    .from('courses')
    .select('slug')
    .eq('id', courseId)
    .single()

  redirect(`/dashboard`)
  }

  // Create enrollment
  const { error } = await supabase
    .from('enrollments')
    .insert({
      user_id: user.id,
      course_id: courseId,
      status: 'active',
    })

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  redirect(`/dashboard`)
}

