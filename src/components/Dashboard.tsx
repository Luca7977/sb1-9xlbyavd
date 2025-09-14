import { LogOut, User, Mail, Calendar } from 'lucide-react'
import { useAuth } from '../hooks/useAuth'

export function Dashboard() {
  const { user, profile, signOut } = useAuth()

  const handleSignOut = async () => {
    const { error } = await signOut()
    if (error) {
      console.error('Lỗi đăng xuất:', error.message)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <div className="card animate-fade-in">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
            <button
              onClick={handleSignOut}
              className="btn-secondary flex items-center gap-2"
            >
              <LogOut className="w-4 h-4" />
              Đăng xuất
            </button>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg p-6 text-white">
              <h2 className="text-xl font-semibold mb-4">Thông tin tài khoản</h2>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <User className="w-5 h-5" />
                  <span>{profile?.full_name || 'Chưa cập nhật'}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5" />
                  <span>{user?.email}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Calendar className="w-5 h-5" />
                  <span>
                    Tham gia: {new Date(user?.created_at || '').toLocaleDateString('vi-VN')}
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Hoạt động gần đây</h2>
              <div className="space-y-3">
                <div className="flex items-center justify-between py-2 border-b border-gray-100">
                  <span className="text-gray-600">Đăng nhập lần cuối</span>
                  <span className="text-sm text-gray-500">
                    {new Date(user?.last_sign_in_at || '').toLocaleString('vi-VN')}
                  </span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-gray-100">
                  <span className="text-gray-600">Trạng thái email</span>
                  <span className={`text-sm px-2 py-1 rounded-full ${
                    user?.email_confirmed_at 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {user?.email_confirmed_at ? 'Đã xác thực' : 'Chưa xác thực'}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 p-4 bg-blue-50 rounded-lg">
            <h3 className="font-semibold text-blue-900 mb-2">Chào mừng bạn!</h3>
            <p className="text-blue-700">
              Bạn đã đăng nhập thành công vào hệ thống. Đây là trang dashboard cơ bản 
              được bảo mật bằng Supabase Authentication và Row Level Security.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}