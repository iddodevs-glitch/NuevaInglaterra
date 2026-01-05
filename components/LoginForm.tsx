'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'
import { useTranslation } from '@/hooks/useTranslation'

export function LoginForm() {
  const router = useRouter()
  const supabase = createClient()
  const { t } = useTranslation()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [usePassword, setUsePassword] = useState(true) // Por defecto usar contraseña

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setMessage('')

    try {
      if (usePassword) {
        // Login con email y contraseña
        const { data, error } = await supabase.auth.signInWithPassword({
          email,
          password,
        })

        if (error) {
          setMessage(error.message)
        } else if (data.user) {
          // Obtener el perfil del usuario para determinar el rol
          const { data: profile } = await supabase
            .from('profiles')
            .select('role')
            .eq('id', data.user.id)
            .single()

          // Redirigir según el rol
          if (profile?.role === 'admin') {
            router.push('/admin')
            router.refresh()
          } else {
            router.push('/dashboard')
            router.refresh()
          }
        }
      } else {
        // Login con magic link (OTP)
        const { error } = await supabase.auth.signInWithOtp({
          email,
          options: {
            emailRedirectTo: `${window.location.origin}/auth/callback?next=/dashboard`,
          },
        })

        if (error) {
          setMessage(error.message)
        } else {
          setMessage(t('auth.checkEmail'))
        }
      }
    } catch (error: any) {
      setMessage(error.message || 'An error occurred')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
          {t('auth.email')}
        </label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="input"
          placeholder="you@example.com"
        />
      </div>

      {usePassword && (
        <div>
          <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
            {t('auth.password')}
          </label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="input"
            placeholder="••••••••"
          />
        </div>
      )}

      <div className="flex items-center justify-between">
        <label className="flex items-center">
          <input
            type="checkbox"
            checked={usePassword}
            onChange={(e) => setUsePassword(e.target.checked)}
            className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
          />
          <span className="ml-2 text-sm text-gray-600">
            {usePassword ? t('auth.loginWithPassword') : t('auth.loginWithMagicLink')}
          </span>
        </label>
      </div>

      {message && (
        <div className={`p-3 rounded-lg ${message.includes('Check') || message.includes('Revisa') ? 'bg-green-50 text-green-800' : 'bg-red-50 text-red-800'}`}>
          {message}
        </div>
      )}

      <button
        type="submit"
        disabled={loading}
        className="btn btn-primary w-full"
      >
        {loading ? t('auth.sending') : (usePassword ? t('auth.login') : t('auth.sendMagicLink'))}
      </button>

      <p className="text-center text-sm text-gray-600">
        {t('auth.noAccount')}{' '}
        <Link href="/signup" className="text-blue-600 hover:text-blue-700">
          {t('auth.signup')}
        </Link>
      </p>
    </form>
  )
}
