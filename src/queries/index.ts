/* eslint-disable @typescript-eslint/no-explicit-any */
import { supabase } from '../apis'
import type { ClassWithDetails, Profile } from '../lib/schemas'

// 선생님 목록 조회
export async function getTeachers(classId?: string): Promise<Profile[]> {
	const { data, error } = await supabase
		.from('class_teacher')
		.select(
			`
			profile:teacher_id (
				id,
				user_id,
				name,
				email,
				role,
				created_at,
				updated_at
			)
		`
		)
		.eq('class_id', classId)
		.eq('profile.role', 'teacher')

	if (error) {
		console.error('선생님 목록 조회 오류:', error)
		throw error
	}

	const teachers: Profile[] = data?.flatMap((row: any) => row.profile) ?? []

	return teachers
}

// 학생 목록 조회
export async function getStudents(classId?: string): Promise<Profile[]> {
	const { data, error } = await supabase
		.from('class_student')
		.select(
			`
			profile:student_id (
				id,
				user_id,
				name,
				email,
				role,
				created_at,
				updated_at
			)
		`
		)
		.eq('class_id', classId)
		.eq('profile.role', 'student')

	if (error) {
		console.error('선생님 목록 조회 오류:', error)
		throw error
	}

	const students: Profile[] = data?.flatMap((row: any) => row.profile) ?? []

	return students
}

// 반 목록 조회 (선생님과 학생 정보 포함)
export async function getClasses(): Promise<ClassWithDetails[]> {
	const { data, error } = await supabase
		.from('class')
		.select(
			`
			*,
			class_teacher(
				teacher_id,
				profile:teacher_id(*)
			),
			class_student(
				student_id,
				profile:student_id(*)
			)
		`
		)
		.order('name', { ascending: true })

	if (error) {
		console.error('반 목록 조회 오류:', error)
		throw error
	}

	// 데이터 구조 변환
	const transformedData = (data || []).map((classItem: any) => ({
		...classItem,
		teachers: classItem.class_teacher?.map((ct: any) => ct.profile) || [],
		students: classItem.class_student?.map((cs: any) => cs.profile) || []
	}))

	return transformedData
}

// 특정 반의 상세 정보 조회
export async function getClassById(classId: string): Promise<ClassWithDetails | null> {
	const { data, error } = await supabase
		.from('class')
		.select(
			`
			*,
			class_teacher!inner(
				teacher_id,
				profile:teacher_id(*)
			),
			class_student!inner(
				student_id,
				profile:student_id(*)
			)
		`
		)
		.eq('id', classId)
		.single()

	if (error) {
		console.error('반 상세 조회 오류:', error)
		throw error
	}

	if (!data) return null

	// 데이터 구조 변환
	return {
		...data,
		teachers: data.class_teacher?.map((ct: any) => ct.profile) || [],
		students: data.class_student?.map((cs: any) => cs.profile) || []
	}
}

// 반 생성
export async function createClass(name: string): Promise<any> {
	const { data, error } = await supabase.from('class').insert([{ name }]).select().single()

	if (error) {
		console.error('반 생성 오류:', error)
		throw error
	}

	return data
}

// 반 수정
export async function updateClass(classId: string, name: string): Promise<any> {
	const { data, error } = await supabase.from('class').update({ name }).eq('id', classId).select().single()

	if (error) {
		console.error('반 수정 오류:', error)
		throw error
	}

	return data
}

// 반 삭제
export async function deleteClass(classId: string): Promise<void> {
	const { error } = await supabase.from('class').delete().eq('id', classId)

	if (error) {
		console.error('반 삭제 오류:', error)
		throw error
	}
}

// 반에 선생님 추가
export async function addTeacherToClass(classId: string, teacherId: string): Promise<void> {
	const { error } = await supabase.from('class_teacher').insert([{ class_id: classId, teacher_id: teacherId }])

	if (error) {
		console.error('선생님 추가 오류:', error)
		throw error
	}
}

// 반에서 선생님 제거
export async function removeTeacherFromClass(classId: string, teacherId: string): Promise<void> {
	const { error } = await supabase.from('class_teacher').delete().eq('class_id', classId).eq('teacher_id', teacherId)

	if (error) {
		console.error('선생님 제거 오류:', error)
		throw error
	}
}

// 반에 학생 추가
export async function addStudentToClass(classId: string, studentId: string): Promise<void> {
	const { error } = await supabase.from('class_student').insert([{ class_id: classId, student_id: studentId }])

	if (error) {
		console.error('학생 추가 오류:', error)
		throw error
	}
}

// 반에서 학생 제거
export async function removeStudentFromClass(classId: string, studentId: string): Promise<void> {
	const { error } = await supabase.from('class_student').delete().eq('class_id', classId).eq('student_id', studentId)

	if (error) {
		console.error('학생 제거 오류:', error)
		throw error
	}
}
