import { cn } from '@/lib/utils'
import { Edit, Trash2, UserCheck, Users } from 'lucide-react'
import { toast } from 'sonner'
import { useClasses, useDeleteClass } from '../../hooks/useClasses'
import type { ClassWithDetails } from '../../lib/schemas'
import { Avatar } from '../ui/avatar'
import { Badge } from '../ui/badge'
import { Button } from '../ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table'
import { ClassModal } from './ClassModal'

interface ClassTableProps {
	onClassSelect: (classItem: ClassWithDetails) => void
	selectedClassId?: string
}

export function ClassTable({ onClassSelect, selectedClassId }: ClassTableProps) {
	const { data: classes = [], isLoading, error } = useClasses()
	const deleteClassMutation = useDeleteClass()

	const handleDelete = async (classId: string, className: string) => {
		if (!confirm(`"${className}" 반을 삭제하시겠습니까? 이 작업은 되돌릴 수 없습니다.`)) {
			return
		}

		try {
			await deleteClassMutation.mutateAsync(classId)
			toast.success('반이 성공적으로 삭제되었습니다.')
		} catch (error) {
			console.error('반 삭제 오류:', error)
			toast.error('반 삭제에 실패했습니다.')
		}
	}

	if (isLoading) {
		return (
			<Card>
				<CardHeader>
					<CardTitle>반 목록</CardTitle>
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
					<CardTitle>반 목록</CardTitle>
				</CardHeader>
				<CardContent>
					<div className="flex items-center justify-center py-8">
						<div className="text-destructive">반 목록을 불러오는데 실패했습니다.</div>
					</div>
				</CardContent>
			</Card>
		)
	}

	return (
		<Card>
			<CardHeader>
				<div className="flex items-center justify-between">
					<CardTitle className="flex items-center gap-2">
						<Users className="h-5 w-5" />반 목록
						<Badge variant="secondary">{classes.length}개</Badge>
					</CardTitle>
					<ClassModal mode="create" />
				</div>
			</CardHeader>
			<CardContent>
				{classes.length === 0 ? (
					<div className="flex flex-col items-center justify-center py-12 space-y-4">
						<Users className="h-12 w-12 text-muted-foreground" />
						<div className="text-center">
							<h3 className="text-lg font-medium">등록된 반이 없습니다</h3>
							<p className="text-muted-foreground">새로운 반을 추가해보세요.</p>
						</div>
						<ClassModal mode="create" />
					</div>
				) : (
					<Table>
						<TableHeader>
							<TableRow>
								<TableHead>반 이름</TableHead>
								<TableHead>담당 선생님</TableHead>
								<TableHead>학생 수</TableHead>
								<TableHead>생성일</TableHead>
								<TableHead className="w-[100px]">작업</TableHead>
							</TableRow>
						</TableHeader>
						<TableBody>
							{classes.map((classItem: ClassWithDetails) => (
								<TableRow
									key={classItem.id}
									className={cn(
										'cursor-pointer hover:bg-muted/50',
										selectedClassId === classItem.id && 'bg-purple-300'
									)}
									onClick={() => onClassSelect(classItem)}
								>
									<TableCell>
										<div className="font-medium">{classItem.name}</div>
									</TableCell>
									<TableCell>
										<div className="flex items-center space-x-2">
											{classItem.teachers.length > 0 ? (
												<>
													<Avatar className="h-6 w-6">
														<div className="flex items-center justify-center w-full h-full bg-primary text-primary-foreground text-xs font-medium">
															{classItem.teachers[0].name?.charAt(0) || 'T'}
														</div>
													</Avatar>
													<span className="text-sm">
														{classItem.teachers[0].name || '이름 없음'}
														{classItem.teachers.length > 1 && ` 외 ${classItem.teachers.length - 1}명`}
													</span>
												</>
											) : (
												<span className="text-sm text-muted-foreground">담당 선생님 없음</span>
											)}
										</div>
									</TableCell>
									<TableCell>
										<div className="flex items-center space-x-2">
											<UserCheck className="h-4 w-4 text-muted-foreground" />
											<span className="text-sm">{classItem.students.length}명</span>
										</div>
									</TableCell>
									<TableCell>
										<span className="text-sm text-muted-foreground">
											{new Date(classItem.created_at).toLocaleDateString('ko-KR')}
										</span>
									</TableCell>
									<TableCell>
										<div className="flex items-center space-x-1">
											<ClassModal
												mode="edit"
												classId={classItem.id}
												currentName={classItem.name}
												trigger={
													<Button variant="outline" size="sm">
														<Edit className="h-4 w-4" />
													</Button>
												}
											/>
											<Button
												variant="outline"
												size="sm"
												onClick={(e) => {
													e.stopPropagation()
													handleDelete(classItem.id, classItem.name)
												}}
												disabled={deleteClassMutation.isPending}
											>
												<Trash2 className="h-4 w-4" />
											</Button>
										</div>
									</TableCell>
								</TableRow>
							))}
						</TableBody>
					</Table>
				)}
			</CardContent>
		</Card>
	)
}
