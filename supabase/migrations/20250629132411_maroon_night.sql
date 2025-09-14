/*
  # Thiết lập bảng xác thực người dùng

  1. Bảng mới
    - `user_profiles`
      - `id` (uuid, khóa chính, tham chiếu đến auth.users)
      - `email` (text, duy nhất)
      - `full_name` (text)
      - `avatar_url` (text, tùy chọn)
      - `created_at` (timestamp)
      - `updated_at` (timestamp)

  2. Bảo mật
    - Bật RLS cho bảng `user_profiles`
    - Thêm chính sách cho người dùng đã xác thực có thể đọc và cập nhật dữ liệu của họ
*/

CREATE TABLE IF NOT EXISTS user_profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email text UNIQUE NOT NULL,
  full_name text,
  avatar_url text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE user_profiles ENABLE ROW LEVEL SECURITY;

-- Chính sách cho phép người dùng đọc hồ sơ của chính họ
CREATE POLICY "Users can read own profile"
  ON user_profiles
  FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

-- Chính sách cho phép người dùng cập nhật hồ sơ của chính họ
CREATE POLICY "Users can update own profile"
  ON user_profiles
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

-- Chính sách cho phép người dùng chèn hồ sơ của chính họ
CREATE POLICY "Users can insert own profile"
  ON user_profiles
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

-- Trigger để tự động tạo hồ sơ người dùng khi đăng ký
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger AS $$
BEGIN
  INSERT INTO public.user_profiles (id, email, full_name)
  VALUES (new.id, new.email, new.raw_user_meta_data->>'full_name');
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger sẽ chạy khi có người dùng mới đăng ký
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();