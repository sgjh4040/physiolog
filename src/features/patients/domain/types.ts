export type Gender = 'male' | 'female' | 'other'

export type InsuranceType =
  | 'health'      // 건강보험
  | 'industrial'  // 산재
  | 'auto'        // 자동차
  | 'private'     // 실비
  | 'self'        // 자비

export type PatientStatus =
  | 'active'      // 활성
  | 'discharged'  // 종결
  | 'on-hold'     // 보류

export type Patient = {
  id: string
  name: string
  birthDate: string            // ISO yyyy-mm-dd
  gender: Gender
  phone: string
  address: string
  diagnosis: string
  surgeryHistory?: string
  insurance: InsuranceType
  notes?: string               // 특이사항/금기사항
  treatmentStartDate: string   // ISO yyyy-mm-dd
  therapist: string            // 담당 치료사 (텍스트)
  status: PatientStatus
  createdAt: string            // ISO datetime
  updatedAt: string            // ISO datetime
}

export type PatientInput = Omit<Patient, 'id' | 'createdAt' | 'updatedAt'>
