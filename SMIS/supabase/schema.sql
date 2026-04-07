-- Supabase schema for multi-tenant School Management SaaS

-- Roles and permissions
CREATE TABLE roles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  key text NOT NULL UNIQUE,
  name text NOT NULL,
  description text,
  created_at timestamptz DEFAULT now()
);

INSERT INTO roles (key, name, description) VALUES
('super_admin', 'Super Admin', 'Platform owner with global access'),
('admin', 'School Admin', 'School administrator'),
('assistant_admin', 'Assistant Admin', 'Supports school administration'),
('head_teacher', 'Head Teacher / Principal', 'Academic leader'),
('teacher', 'Teacher', 'Classroom teacher'),
('student', 'Student', 'Learner'),
('parent', 'Parent', 'Parent or guardian'),
('driver', 'Driver', 'Transport driver'),
('board_member', 'Board Member / Shareholder', 'Governance role');

CREATE TABLE schools (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  code text NOT NULL UNIQUE,
  address text,
  phone text,
  email text,
  status text NOT NULL DEFAULT 'pending',
  metadata jsonb DEFAULT '{}',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE TABLE users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  auth_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  school_id uuid REFERENCES schools(id) ON DELETE CASCADE,
  full_name text NOT NULL,
  email text NOT NULL,
  phone text,
  avatar_url text,
  metadata jsonb DEFAULT '{}',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE TABLE user_roles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES users(id) ON DELETE CASCADE,
  role_id uuid REFERENCES roles(id) ON DELETE RESTRICT,
  assigned_by uuid REFERENCES users(id) ON DELETE SET NULL,
  created_at timestamptz DEFAULT now(),
  UNIQUE(user_id, role_id)
);

CREATE TABLE classes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id uuid REFERENCES schools(id) ON DELETE CASCADE,
  name text NOT NULL,
  section text,
  grade text,
  metadata jsonb DEFAULT '{}',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE TABLE subjects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id uuid REFERENCES schools(id) ON DELETE CASCADE,
  name text NOT NULL,
  code text NOT NULL,
  description text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE TABLE students (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES users(id) ON DELETE CASCADE,
  school_id uuid REFERENCES schools(id) ON DELETE CASCADE,
  class_id uuid REFERENCES classes(id) ON DELETE SET NULL,
  admission_number text UNIQUE,
  enrollment_year int,
  metadata jsonb DEFAULT '{}',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE TABLE parents (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES users(id) ON DELETE CASCADE,
  school_id uuid REFERENCES schools(id) ON DELETE CASCADE,
  child_id uuid REFERENCES students(id) ON DELETE CASCADE,
  relationship text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE TABLE payments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id uuid REFERENCES schools(id) ON DELETE CASCADE,
  student_id uuid REFERENCES students(id) ON DELETE CASCADE,
  term text,
  year int,
  fee_type text,
  amount numeric NOT NULL,
  paid_amount numeric DEFAULT 0,
  balance numeric GENERATED ALWAYS AS (amount - paid_amount) STORED,
  currency text DEFAULT 'KES',
  status text NOT NULL DEFAULT 'pending',
  payment_date timestamptz,
  payment_reference text,
  receipt_url text,
  metadata jsonb DEFAULT '{}',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE TABLE transport_routes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id uuid REFERENCES schools(id) ON DELETE CASCADE,
  name text NOT NULL,
  stops jsonb NOT NULL,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE TABLE buses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id uuid REFERENCES schools(id) ON DELETE CASCADE,
  plate_number text NOT NULL UNIQUE,
  capacity int NOT NULL DEFAULT 0,
  model text,
  driver_id uuid REFERENCES users(id) ON DELETE SET NULL,
  metadata jsonb DEFAULT '{}',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE TABLE bus_assignments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id uuid REFERENCES schools(id) ON DELETE CASCADE,
  bus_id uuid REFERENCES buses(id) ON DELETE CASCADE,
  route_id uuid REFERENCES transport_routes(id) ON DELETE CASCADE,
  student_id uuid REFERENCES students(id) ON DELETE CASCADE,
  assigned_at timestamptz DEFAULT now(),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE TABLE driver_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id uuid REFERENCES schools(id) ON DELETE CASCADE,
  driver_id uuid REFERENCES users(id) ON DELETE CASCADE,
  route_id uuid REFERENCES transport_routes(id) ON DELETE SET NULL,
  mileage numeric,
  issue text,
  status text DEFAULT 'active',
  log_date timestamptz DEFAULT now(),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE TABLE timetables (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id uuid REFERENCES schools(id) ON DELETE CASCADE,
  class_id uuid REFERENCES classes(id) ON DELETE CASCADE,
  subject_id uuid REFERENCES subjects(id) ON DELETE CASCADE,
  teacher_id uuid REFERENCES users(id) ON DELETE SET NULL,
  day_of_week text NOT NULL,
  start_time time NOT NULL,
  end_time time NOT NULL,
  room text,
  metadata jsonb DEFAULT '{}',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE TABLE messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id uuid REFERENCES schools(id) ON DELETE CASCADE,
  sender_id uuid REFERENCES users(id) ON DELETE SET NULL,
  target_role text,
  audience jsonb,
  subject text,
  body text,
  status text DEFAULT 'queued',
  sent_at timestamptz,
  provider_response jsonb,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE activity_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id uuid REFERENCES schools(id) ON DELETE CASCADE,
  user_id uuid REFERENCES users(id),
  action text NOT NULL,
  subject text,
  details jsonb DEFAULT '{}',
  created_at timestamptz DEFAULT now()
);

-- Indexes
CREATE INDEX idx_users_school ON users(school_id);
CREATE INDEX idx_students_school ON students(school_id);
CREATE INDEX idx_payments_school ON payments(school_id);
CREATE INDEX idx_buses_school ON buses(school_id);
CREATE INDEX idx_timetables_school ON timetables(school_id);

-- RLS Policies
ALTER TABLE schools ENABLE ROW LEVEL SECURITY;
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_roles ENABLE ROW LEVEL SECURITY;
ALTER TABLE classes ENABLE ROW LEVEL SECURITY;
ALTER TABLE students ENABLE ROW LEVEL SECURITY;
ALTER TABLE parents ENABLE ROW LEVEL SECURITY;
ALTER TABLE payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE transport_routes ENABLE ROW LEVEL SECURITY;
ALTER TABLE buses ENABLE ROW LEVEL SECURITY;
ALTER TABLE bus_assignments ENABLE ROW LEVEL SECURITY;
ALTER TABLE driver_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE timetables ENABLE ROW LEVEL SECURITY;
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE activity_logs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Super admin access" ON schools
  FOR SELECT USING (auth.role() = 'authenticated' AND exists (select 1 from auth.users where id = auth.uid() and role = 'super_admin'));

CREATE POLICY "School row access" ON users
  FOR SELECT USING (auth.role() = 'authenticated' AND school_id = current_setting('app.current_school_id')::uuid)
  WITH CHECK (school_id = current_setting('app.current_school_id')::uuid);

CREATE POLICY "School row access" ON classes
  FOR ALL USING (school_id = current_setting('app.current_school_id')::uuid)
  WITH CHECK (school_id = current_setting('app.current_school_id')::uuid);

CREATE POLICY "School row access" ON students
  FOR ALL USING (school_id = current_setting('app.current_school_id')::uuid)
  WITH CHECK (school_id = current_setting('app.current_school_id')::uuid);

CREATE POLICY "School row access" ON parents
  FOR ALL USING (school_id = current_setting('app.current_school_id')::uuid)
  WITH CHECK (school_id = current_setting('app.current_school_id')::uuid);

CREATE POLICY "School row access" ON payments
  FOR ALL USING (school_id = current_setting('app.current_school_id')::uuid)
  WITH CHECK (school_id = current_setting('app.current_school_id')::uuid);

CREATE POLICY "School row access" ON transport_routes
  FOR ALL USING (school_id = current_setting('app.current_school_id')::uuid)
  WITH CHECK (school_id = current_setting('app.current_school_id')::uuid);

CREATE POLICY "School row access" ON buses
  FOR ALL USING (school_id = current_setting('app.current_school_id')::uuid)
  WITH CHECK (school_id = current_setting('app.current_school_id')::uuid);

CREATE POLICY "School row access" ON bus_assignments
  FOR ALL USING (school_id = current_setting('app.current_school_id')::uuid)
  WITH CHECK (school_id = current_setting('app.current_school_id')::uuid);

CREATE POLICY "School row access" ON driver_logs
  FOR ALL USING (school_id = current_setting('app.current_school_id')::uuid)
  WITH CHECK (school_id = current_setting('app.current_school_id')::uuid);

CREATE POLICY "School row access" ON timetables
  FOR ALL USING (school_id = current_setting('app.current_school_id')::uuid)
  WITH CHECK (school_id = current_setting('app.current_school_id')::uuid);

CREATE POLICY "School row access" ON messages
  FOR ALL USING (school_id = current_setting('app.current_school_id')::uuid)
  WITH CHECK (school_id = current_setting('app.current_school_id')::uuid);

CREATE POLICY "School row access" ON activity_logs
  FOR ALL USING (school_id = current_setting('app.current_school_id')::uuid)
  WITH CHECK (school_id = current_setting('app.current_school_id')::uuid);

-- If you need global RLS for super admin, add trusted session claims or use service key for admin APIs.
