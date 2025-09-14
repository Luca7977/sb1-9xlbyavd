import { useState } from 'react'
import { AuthForm } from './components/AuthForm'
import { Dashboard } from './components/Dashboard'
import { useAuth } from './hooks/useAuth'

function App() {
  const [authMode, setAuthMode] = useState<'signin' | 'signup'>('signin')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)
  
  const { user, loading: authLoading, signIn, signUp } = useAuth()

  const handleAuth = async (data: any) => {
    setLoading(true)
    setError(null)
    setSuccess(null)

    try {
      if (authMode === 'signup') {
        const { error } = await signUp(data.email, data.password, data.fullName)
        if (error) throw error
        setSuccess('Tài khoản đã được tạo thành công! Vui lòng kiểm tra email để xác thực.')
      } else {
        const { error } = await signIn(data.email, data.password)
        if (error) throw error
      }
    } catch (error: any) {
      setError(error.message || 'Đã xảy ra lỗi')
    } finally {
      setLoading(false)
    }
  }

  const toggleAuthMode = () => {
    setAuthMode(authMode === 'signin' ? 'signup' : 'signin')
    setError(null)
    setSuccess(null)
  }

  if (authLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Đang tải...</p>
        </div>
      </div>
    )
  }

  if (user) {
    return <Dashboard />
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {error && (
          <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg animate-slide-up">
            <p className="text-red-700 text-sm">{error}</p>
          </div>
        )}
        
        {success && (
          <div className="mb-4 p-4 bg-green-50 border border-green-200 rounded-lg animate-slide-up">
            <p className="text-green-700 text-sm">{success}</p>
          </div>
        )}

        <AuthForm
          mode={authMode}
          onSubmit={handleAuth}
          loading={loading}
          onToggleMode={toggleAuthMode}
        />
      </div>
    </div>
  )
}

export default App