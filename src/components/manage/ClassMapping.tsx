import {
	useAddStudentToClass,
	useAddTeacherToClass,
	useRemoveStudentFromClass,
	useRemoveTeacherFromClass,
	useStudents,
	useTeachers
} from '@/hooks/useClasses'
import {
	closestCenter,
	DndContext,
	type DragEndEvent,
	DragOverlay,
	type DragStartEvent,
	KeyboardSensor,
	PointerSensor,
	useSensor,
	useSensors
} from '@dnd-kit/core'
import {
	SortableContext,
	sortableKeyboardCoordinates,
	useSortable,
	verticalListSortingStrategy
} from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { GripVertical, UserCheck, Users } from 'lucide-react'
import { useState } from 'react'
import { toast } from 'sonner'
import type { ClassWithDetails, Profile } from '../../lib/schemas'
import { Avatar } from '../ui/avatar'
import { Badge } from '../ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'

interface DraggableItemProps {
	id: string
	profile: Profile
	type: 'teacher' | 'student'
	isInClass: boolean
	onToggle: (profileId: string, add: boolean) => void
}

function DraggableItem({ id, profile, type, isInClass, onToggle }: DraggableItemProps) {
	const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id })

	const style = {
		transform: CSS.Transform.toString(transform),
		transition,
		opacity: isDragging ? 0.5 : 1
	}

	return (
		<div
			ref={setNodeRef}
			style={style}
			className={`flex items-center space-x-3 p-3 border rounded-lg cursor-grab active:cursor-grabbing ${
				isInClass ? 'bg-primary/10 border-primary' : 'bg-background hover:bg-muted/50'
			}`}
			{...attributes}
			{...listeners}
		>
			<GripVertical className="h-4 w-4 text-muted-foreground" />
			<Avatar className="h-8 w-8">
				<div
					className={`flex items-center justify-center w-full h-full text-sm font-medium ${
						type === 'teacher' ? 'bg-primary text-primary-foreground' : 'bg-secondary text-secondary-foreground'
					}`}
				>
					{profile.name?.charAt(0) || (type === 'teacher' ? 'T' : 'S')}
				</div>
			</Avatar>
			<div className="flex-1 min-w-0">
				<div className="flex items-center space-x-2">
					<span className="font-medium truncate">{profile.name || '이름 없음'}</span>
					<Badge variant="outline" className="text-xs">
						{type === 'teacher' ? '선생님' : '학생'}
					</Badge>
				</div>
				<p className="text-sm text-muted-foreground truncate">{profile.email || '이메일 없음'}</p>
			</div>
		</div>
	)
}

interface ClassMappingProps {
	selectedClass: ClassWithDetails | null
}

export function ClassMapping({ selectedClass }: ClassMappingProps) {
	const { data: teachers = [], isLoading: teachersLoading, error: teachersError } = useTeachers(selectedClass?.id)
	const { data: students = [], isLoading: studentsLoading, error: studentsError } = useStudents(selectedClass?.id)
	const [activeId, setActiveId] = useState<string | null>(null)

	const addTeacherMutation = useAddTeacherToClass()
	const removeTeacherMutation = useRemoveTeacherFromClass()
	const addStudentMutation = useAddStudentToClass()
	const removeStudentMutation = useRemoveStudentFromClass()

	const sensors = useSensors(
		useSensor(PointerSensor),
		useSensor(KeyboardSensor, {
			coordinateGetter: sortableKeyboardCoordinates
		})
	)

	const handleDragStart = (event: DragStartEvent) => {
		setActiveId(event.active.id as string)
	}

	const handleDragEnd = (_event: DragEndEvent) => {
		setActiveId(null)
	}

	const handleToggleTeacher = async (teacherId: string, add: boolean) => {
		if (!selectedClass) return

		try {
			if (add) {
				await addTeacherMutation.mutateAsync({ classId: selectedClass.id, teacherId })
				toast.success('선생님이 반에 추가되었습니다.')
			} else {
				await removeTeacherMutation.mutateAsync({ classId: selectedClass.id, teacherId })
				toast.success('선생님이 반에서 제거되었습니다.')
			}
		} catch (error) {
			console.error('선생님 매핑 오류:', error)
			toast.error(add ? '선생님 추가에 실패했습니다.' : '선생님 제거에 실패했습니다.')
		}
	}

	const handleToggleStudent = async (studentId: string, add: boolean) => {
		if (!selectedClass) return

		try {
			if (add) {
				await addStudentMutation.mutateAsync({ classId: selectedClass.id, studentId })
				toast.success('학생이 반에 추가되었습니다.')
			} else {
				await removeStudentMutation.mutateAsync({ classId: selectedClass.id, studentId })
				toast.success('학생이 반에서 제거되었습니다.')
			}
		} catch (error) {
			console.error('학생 매핑 오류:', error)
			toast.error(add ? '학생 추가에 실패했습니다.' : '학생 제거에 실패했습니다.')
		}
	}

	if (!selectedClass) {
		return (
			<Card>
				<CardHeader>
					<CardTitle className="flex items-center gap-2">
						<Users className="h-5 w-5" />반 구성원 관리
					</CardTitle>
				</CardHeader>
				<CardContent>
					<div className="flex flex-col items-center justify-center py-12 space-y-4">
						<Users className="h-12 w-12 text-muted-foreground" />
						<div className="text-center">
							<h3 className="text-lg font-medium">반을 선택하세요</h3>
							<p className="text-muted-foreground">위의 반 목록에서 반을 클릭하여 구성원을 관리할 수 있습니다.</p>
						</div>
					</div>
				</CardContent>
			</Card>
		)
	}

	const isLoading = teachersLoading || studentsLoading
	const error = teachersError || studentsError

	if (isLoading) {
		return (
			<Card>
				<CardHeader>
					<CardTitle className="flex items-center gap-2">
						<Users className="h-5 w-5" />반 구성원 관리
					</CardTitle>
				</CardHeader>
				<CardContent>
					<div className="flex items-center justify-center py-8">
						<div className="text-muted-foreground">로딩 중...</div>
					</div>
				</CardContent>
			</Card>
		)
	}

	if (error) {
		return (
			<Card>
				<CardHeader>
					<CardTitle className="flex items-center gap-2">
						<Users className="h-5 w-5" />반 구성원 관리
					</CardTitle>
				</CardHeader>
				<CardContent>
					<div className="flex items-center justify-center py-8">
						<div className="text-destructive">데이터를 불러오는데 실패했습니다.</div>
					</div>
				</CardContent>
			</Card>
		)
	}

	return (
		<Card>
			<CardHeader>
				<CardTitle className="flex items-center gap-2">
					<Users className="h-5 w-5" />
					{selectedClass.name} 반 구성원 관리
				</CardTitle>
			</CardHeader>
			<CardContent>
				<DndContext
					sensors={sensors}
					collisionDetection={closestCenter}
					onDragStart={handleDragStart}
					onDragEnd={handleDragEnd}
				>
					<div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
						{/* 선생님 섹션 */}
						<div className="space-y-4">
							<div className="flex items-center gap-2">
								<UserCheck className="h-5 w-5 text-primary" />
								<h3 className="text-lg font-semibold">선생님</h3>
								<Badge variant="secondary">{teachers.length}명</Badge>
							</div>
							<SortableContext items={teachers.map((t: Profile) => t.id)} strategy={verticalListSortingStrategy}>
								<div className="space-y-2 max-h-96 overflow-y-auto">
									{teachers.map((teacher: Profile) => (
										<DraggableItem
											key={teacher.id}
											id={teacher.id}
											profile={teacher}
											type="teacher"
											isInClass={selectedClass.teachers.some((t) => t.id === teacher.id)}
											onToggle={handleToggleTeacher}
										/>
									))}
								</div>
							</SortableContext>
						</div>

						{/* 학생 섹션 */}
						<div className="space-y-4">
							<div className="flex items-center gap-2">
								<UserCheck className="h-5 w-5 text-secondary" />
								<h3 className="text-lg font-semibold">학생</h3>
								<Badge variant="secondary">{students.length}명</Badge>
							</div>
							<SortableContext items={students.map((s: Profile) => s.id)} strategy={verticalListSortingStrategy}>
								<div className="space-y-2 max-h-96 overflow-y-auto">
									{students.map((student: Profile) => (
										<DraggableItem
											key={student.id}
											id={student.id}
											profile={student}
											type="student"
											isInClass={selectedClass.students.some((s) => s.id === student.id)}
											onToggle={handleToggleStudent}
										/>
									))}
								</div>
							</SortableContext>
						</div>
					</div>

					<DragOverlay>
						{activeId ? <div className="opacity-50">{/* 드래그 중인 아이템의 미리보기 */}</div> : null}
					</DragOverlay>
				</DndContext>
			</CardContent>
		</Card>
	)
}
