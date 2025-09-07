import {
	addStudentToClass,
	addTeacherToClass,
	createClass,
	deleteClass,
	getClassById,
	getClasses,
	getStudents,
	getTeachers,
	removeStudentFromClass,
	removeTeacherFromClass,
	updateClass
} from '@/queries'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'

// 쿼리 키 정의
export const queryKeys = {
	teachers: ['teachers'] as const,
	students: ['students'] as const,
	classes: ['classes'] as const,
	class: (id: string) => ['class', id] as const
}

// 선생님 목록 쿼리
export function useTeachers(classId?: string) {
	return useQuery({
		queryKey: [...queryKeys.teachers, classId],
		queryFn: () => getTeachers(classId),
		staleTime: 5 * 60 * 1000, // 5분
		gcTime: 10 * 60 * 1000 // 10분
	})
}

// 학생 목록 쿼리
export function useStudents(classId?: string) {
	return useQuery({
		queryKey: [...queryKeys.students, classId],
		queryFn: () => getStudents(classId),
		staleTime: 5 * 60 * 1000,
		gcTime: 10 * 60 * 1000
	})
}

// 반 목록 쿼리
export function useClasses() {
	return useQuery({
		queryKey: queryKeys.classes,
		queryFn: getClasses,
		staleTime: 2 * 60 * 1000, // 2분
		gcTime: 5 * 60 * 1000 // 5분
	})
}

// 특정 반 상세 쿼리
export function useClass(classId: string) {
	return useQuery({
		queryKey: queryKeys.class(classId),
		queryFn: () => getClassById(classId),
		enabled: !!classId,
		staleTime: 2 * 60 * 1000,
		gcTime: 5 * 60 * 1000
	})
}

// 반 생성 뮤테이션
export function useCreateClass() {
	const queryClient = useQueryClient()

	return useMutation({
		mutationFn: createClass,
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: queryKeys.classes })
		}
	})
}

// 반 수정 뮤테이션
export function useUpdateClass() {
	const queryClient = useQueryClient()

	return useMutation({
		mutationFn: ({ classId, name }: { classId: string; name: string }) => updateClass(classId, name),
		onSuccess: (_, { classId }) => {
			queryClient.invalidateQueries({ queryKey: queryKeys.classes })
			queryClient.invalidateQueries({ queryKey: queryKeys.class(classId) })
		}
	})
}

// 반 삭제 뮤테이션
export function useDeleteClass() {
	const queryClient = useQueryClient()

	return useMutation({
		mutationFn: deleteClass,
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: queryKeys.classes })
		}
	})
}

// 선생님 추가 뮤테이션
export function useAddTeacherToClass() {
	const queryClient = useQueryClient()

	return useMutation({
		mutationFn: ({ classId, teacherId }: { classId: string; teacherId: string }) =>
			addTeacherToClass(classId, teacherId),
		onSuccess: (_, { classId }) => {
			queryClient.invalidateQueries({ queryKey: queryKeys.classes })
			queryClient.invalidateQueries({ queryKey: queryKeys.class(classId) })
		}
	})
}

// 선생님 제거 뮤테이션
export function useRemoveTeacherFromClass() {
	const queryClient = useQueryClient()

	return useMutation({
		mutationFn: ({ classId, teacherId }: { classId: string; teacherId: string }) =>
			removeTeacherFromClass(classId, teacherId),
		onSuccess: (_, { classId }) => {
			queryClient.invalidateQueries({ queryKey: queryKeys.classes })
			queryClient.invalidateQueries({ queryKey: queryKeys.class(classId) })
		}
	})
}

// 학생 추가 뮤테이션
export function useAddStudentToClass() {
	const queryClient = useQueryClient()

	return useMutation({
		mutationFn: ({ classId, studentId }: { classId: string; studentId: string }) =>
			addStudentToClass(classId, studentId),
		onSuccess: (_, { classId }) => {
			queryClient.invalidateQueries({ queryKey: queryKeys.classes })
			queryClient.invalidateQueries({ queryKey: queryKeys.class(classId) })
		}
	})
}

// 학생 제거 뮤테이션
export function useRemoveStudentFromClass() {
	const queryClient = useQueryClient()

	return useMutation({
		mutationFn: ({ classId, studentId }: { classId: string; studentId: string }) =>
			removeStudentFromClass(classId, studentId),
		onSuccess: (_, { classId }) => {
			queryClient.invalidateQueries({ queryKey: queryKeys.classes })
			queryClient.invalidateQueries({ queryKey: queryKeys.class(classId) })
		}
	})
}
