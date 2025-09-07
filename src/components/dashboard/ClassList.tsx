import {
	Avatar,
	Badge,
	Card,
	CardContent,
	CardHeader,
	CardTitle,
	Pagination,
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow
} from '@/components/ui'
import { useClasses } from '@/hooks/useClasses'
import { useState } from 'react'

export default function ClassList() {
	const [currentPage, setCurrentPage] = useState(1)
	const itemsPerPage = 5

	const { data: classes = [], isLoading, error } = useClasses()

	// 페이지네이션 계산
	const totalPages = Math.ceil(classes.length / itemsPerPage)
	const startIndex = (currentPage - 1) * itemsPerPage
	const endIndex = startIndex + itemsPerPage
	const currentClasses = classes.slice(startIndex, endIndex)

	const handlePageChange = (page: number) => {
		setCurrentPage(page)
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
						<div className="text-destructive">{error.message}</div>
					</div>
				</CardContent>
			</Card>
		)
	}

	return (
		<Card>
			<CardHeader>
				<CardTitle className="flex items-center justify-between">
					반 목록
					<Badge variant="secondary">{classes.length}개</Badge>
				</CardTitle>
			</CardHeader>
			<CardContent>
				{classes.length === 0 ? (
					<div className="flex items-center justify-center py-8">
						<div className="text-muted-foreground">등록된 반이 없습니다.</div>
					</div>
				) : (
					<>
						<Table>
							<TableHeader>
								<TableRow>
									<TableHead>반 이름</TableHead>
									<TableHead>담당 선생님</TableHead>
									<TableHead>학생 수</TableHead>
									<TableHead>생성일</TableHead>
								</TableRow>
							</TableHeader>
							<TableBody>
								{currentClasses.map((classItem) => (
									<TableRow key={classItem.id}>
										<TableCell>
											<div className="font-medium">{classItem.name}</div>
										</TableCell>
										<TableCell>
											<div className="space-y-2">
												{classItem.teachers.length > 0 ? (
													classItem.teachers.map((teacher) => (
														<div key={teacher.id} className="flex items-center space-x-2">
															<Avatar className="h-6 w-6">
																<div className="flex items-center justify-center w-full h-full bg-primary text-primary-foreground text-xs font-medium">
																	{teacher.name?.charAt(0) || 'T'}
																</div>
															</Avatar>
															<span className="text-sm">{teacher.name || '이름 없음'}</span>
														</div>
													))
												) : (
													<span className="text-sm text-muted-foreground">담당 선생님 없음</span>
												)}
											</div>
										</TableCell>
										<TableCell>
											<div className="flex items-center space-x-2">
												<Badge variant="outline">{classItem.students.length}명</Badge>
												{classItem.students.length > 0 && (
													<div className="flex -space-x-1">
														{classItem.students.slice(0, 3).map((student) => (
															<Avatar key={student.id} className="h-6 w-6 border-2 border-background">
																<div className="flex items-center justify-center w-full h-full bg-secondary text-secondary-foreground text-xs font-medium">
																	{student.name?.charAt(0) || 'S'}
																</div>
															</Avatar>
														))}
														{classItem.students.length > 3 && (
															<div className="flex items-center justify-center h-6 w-6 rounded-full bg-muted text-xs font-medium border-2 border-background">
																+{classItem.students.length - 3}
															</div>
														)}
													</div>
												)}
											</div>
										</TableCell>
										<TableCell>
											<span className="text-sm text-muted-foreground">
												{new Date(classItem.created_at).toLocaleDateString('ko-KR')}
											</span>
										</TableCell>
									</TableRow>
								))}
							</TableBody>
						</Table>
						{totalPages > 1 && (
							<Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={handlePageChange} />
						)}
					</>
				)}
			</CardContent>
		</Card>
	)
}
