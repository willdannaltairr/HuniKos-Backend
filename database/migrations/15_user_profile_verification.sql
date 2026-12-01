-- Up Migration
-- Identitas dan verifikasi tambahan pada profil pengguna.
-- Semua kolom nullable karena akun lama belum mengisinya; form registrasi
-- yang baru mewajibkannya untuk penyewa.

ALTER TABLE users
  ADD COLUMN gender VARCHAR(10) CHECK (gender IN ('pria', 'wanita')),
  ADD COLUMN emergency_contact_name VARCHAR(100),
  ADD COLUMN emergency_contact_relation VARCHAR(50),
  ADD COLUMN emergency_contact_phone VARCHAR(20),
  ADD COLUMN occupation VARCHAR(20) CHECK (occupation IN ('mahasiswa', 'karyawan', 'wirausaha')),
  ADD COLUMN ktp_url TEXT,
  ADD COLUMN ktp_storage_key TEXT,
  ADD COLUMN ktp_selfie_url TEXT,
  ADD COLUMN ktp_selfie_storage_key TEXT;

-- Down Migration
ALTER TABLE users
  DROP COLUMN IF EXISTS ktp_selfie_storage_key,
  DROP COLUMN IF EXISTS ktp_selfie_url,
  DROP COLUMN IF EXISTS ktp_storage_key,
  DROP COLUMN IF EXISTS ktp_url,
  DROP COLUMN IF EXISTS occupation,
  DROP COLUMN IF EXISTS emergency_contact_phone,
  DROP COLUMN IF EXISTS emergency_contact_relation,
  DROP COLUMN IF EXISTS emergency_contact_name,
  DROP COLUMN IF EXISTS gender;
