import { z } from 'zod'

export const loginSchema = z.object({
	id: z.string().min(2, '아이디는 최소 2자 이상이어야 합니다'),
	password: z.string().min(6, '비밀번호는 최소 6자 이상이어야 합니다')
})

export const signupSchema = z
	.object({
		id: z.string().min(2, '아이디는 최소 2자 이상이어야 합니다'),
		name: z.string().min(2, '이름은 최소 2자 이상이어야 합니다'),
		email: z.email('올바른 이메일 주소를 입력해주세요'),
		password: z.string().min(6, '비밀번호는 최소 6자 이상이어야 합니다'),
		confirmPassword: z.string()
	})
	.refine((data) => data.password === data.confirmPassword, {
		message: '비밀번호가 일치하지 않습니다',
		path: ['confirmPassword']
	})

export type LoginFormData = z.infer<typeof loginSchema>
export type SignupFormData = z.infer<typeof signupSchema>

// 데이터베이스 스키마 타입 정의
export type UserRole = 'manager' | 'teacher' | 'student' | 'admin'

export interface Profile {
	id: string
	user_id: string
	name: string | null
	email: string | null
	role: UserRole
	created_at: string
	updated_at: string
}

export interface Class {
	id: string
	name: string
	created_at: string
	updated_at: string
}

export interface ClassTeacher {
	class_id: string
	teacher_id: string
}

export interface ClassStudent {
	class_id: string
	student_id: string
}

// 확장된 타입들 (관계 데이터 포함)
export interface ClassWithTeachers extends Class {
	teachers: Profile[]
}

export interface ClassWithStudents extends Class {
	students: Profile[]
}

export interface ClassWithDetails extends Class {
	teachers: Profile[]
	students: Profile[]
}
