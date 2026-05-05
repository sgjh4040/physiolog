import type { Gender, InsuranceType, PatientStatus } from '@/features/patients/domain/types'

export const GENDER_OPTIONS: { value: Gender; label: string }[] = [
  { value: 'male', label: '남성' },
  { value: 'female', label: '여성' },
  { value: 'other', label: '기타' },
]

export const GENDER_LABEL: Record<Gender, string> = Object.fromEntries(
  GENDER_OPTIONS.map((o) => [o.value, o.label]),
) as Record<Gender, string>

export const INSURANCE_OPTIONS: { value: InsuranceType; label: string }[] = [
  { value: 'health', label: '건강보험' },
  { value: 'industrial', label: '산재' },
  { value: 'auto', label: '자동차' },
  { value: 'private', label: '실비' },
  { value: 'self', label: '자비' },
]

export const INSURANCE_LABEL: Record<InsuranceType, string> = Object.fromEntries(
  INSURANCE_OPTIONS.map((o) => [o.value, o.label]),
) as Record<InsuranceType, string>

export const PATIENT_STATUS_OPTIONS: { value: PatientStatus; label: string }[] = [
  { value: 'active', label: '활성' },
  { value: 'discharged', label: '종결' },
  { value: 'on-hold', label: '보류' },
]

export const PATIENT_STATUS_LABEL: Record<PatientStatus, string> = Object.fromEntries(
  PATIENT_STATUS_OPTIONS.map((o) => [o.value, o.label]),
) as Record<PatientStatus, string>
