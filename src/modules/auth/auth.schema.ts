import { z } from 'zod'

const email = z
  .string({ required_error: 'Email wajib diisi' })
  .trim()
  .toLowerCase()
  .max(150, 'Email maksimal 150 karakter')
  .email('Format email tidak valid')

const password = z
  .string({ required_error: 'Password wajib diisi' })
  .min(8, 'Password minimal 8 karakter')
  .max(72, 'Password maksimal 72 karakter')
  .regex(/[A-Za-z]/, 'Password minimal mengandung 1 huruf')
  .regex(/[0-9]/, 'Password minimal mengandung 1 angka')

const phoneNumber = z
  .string()
  .trim()
  .regex(/^[0-9+]{8,20}$/, 'Nomor telepon hanya boleh angka dan tanda plus, 8-20 karakter')
  .optional()

// Data identitas yang diminta saat mendaftar. Penyewa wajib mengisinya,
// pemilik boleh melewatinya karena hanya perlu nama, kontak, dan KTP.
const gender = z.enum(['pria', 'wanita'], {
  errorMap: () => ({ message: 'Jenis kelamin hanya boleh pria atau wanita' }),
})
const occupation = z.enum(['mahasiswa', 'karyawan', 'wirausaha'], {
  errorMap: () => ({ message: 'Pekerjaan hanya boleh mahasiswa, karyawan, atau wirausaha' }),
})
const emergencyName = z.string().trim().min(2, 'Nama kontak darurat minimal 2 karakter')
const emergencyRelation = z.string().trim().min(2, 'Hubungan minimal 2 karakter')

export const registerSchema = z
  .object({
    full_name: z
      .string({ required_error: 'Nama lengkap wajib diisi' })
      .trim()
      .min(2, 'Nama lengkap minimal 2 karakter')
      .max(100, 'Nama lengkap maksimal 100 karakter'),
    email,
    password,
    phone_number: phoneNumber,
    role: z.enum(['tenant', 'owner'], {
      errorMap: () => ({ message: 'Role hanya boleh tenant atau owner' }),
    }),
    gender: gender.optional(),
    occupation: occupation.optional(),
    emergency_contact_name: emergencyName.optional(),
    emergency_contact_relation: emergencyRelation.optional(),
    emergency_contact_phone: phoneNumber,
  })
  // Penyewa mengisi data lengkap; pemilik hanya identitas dasar.
  .superRefine((data, ctx) => {
    if (data.role !== 'tenant') return
    const wajibPenyewa = [
      ['gender', data.gender, 'Jenis kelamin wajib diisi'],
      ['occupation', data.occupation, 'Pekerjaan wajib diisi'],
      ['emergency_contact_name', data.emergency_contact_name, 'Nama kontak darurat wajib diisi'],
      ['emergency_contact_relation', data.emergency_contact_relation, 'Hubungan wajib diisi'],
      ['emergency_contact_phone', data.emergency_contact_phone, 'Nomor kontak darurat wajib diisi'],
    ] as const
    for (const [field, value, message] of wajibPenyewa) {
      if (!value) ctx.addIssue({ code: 'custom', path: [field], message })
    }
  })

export const loginSchema = z.object({
  email,
  password: z.string({ required_error: 'Password wajib diisi' }).min(1, 'Password wajib diisi'),
})

export const updateProfileSchema = z.object({
  full_name: z
    .string({ required_error: 'Nama lengkap wajib diisi' })
    .trim()
    .min(2, 'Nama lengkap minimal 2 karakter')
    .max(100, 'Nama lengkap maksimal 100 karakter'),
  phone_number: z
    .union([phoneNumber, z.literal(''), z.null()])
    .optional()
    .transform((value) => (value === '' || value === null ? undefined : value)),
})
