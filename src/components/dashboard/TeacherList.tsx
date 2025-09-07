import { useEffect, useState } from 'react'
import type { Profile } from '../../lib/schemas'
import { getTeachers } from '../../queries'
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
} from '../ui'

export default function TeacherList() {
	const [teachers, setTeachers] = useState<Profile[]>([])
	const [loading, setLoading] = useState(true)
	const [error, setError] = useState<string | null>(null)
	const [currentPage, setCurrentPage] = useState(1)
	const itemsPerPage = 5

	useEffect(() => {
		const fetchTeachers = async () => {
			try {
				setLoading(true)
				setError(null)
				const data = await getTeachers()
				setTeachers(data)
			} catch (err) {
				setError('선생님 목록을 불러오는데 실패했습니다.')
				console.error('선생님 목록 조회 오류:', err)
			} finally {
				setLoading(false)
			}
		}

		fetchTeachers()
	}, [])

	// 페이지네이션 계산
	const totalPages = Math.ceil(teachers.length / itemsPerPage)
	const startIndex = (currentPage - 1) * itemsPerPage
	const endIndex = startIndex + itemsPerPage
	const currentTeachers = teachers.slice(startIndex, endIndex)

	const handlePageChange = (page: number) => {
		setCurrentPage(page)
	}

	if (loading) {
		return (
			<Card>
				<CardHeader>
					<CardTitle>선생님 목록</CardTitle>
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
					<CardTitle>선생님 목록</CardTitle>
				</CardHeader>
				<CardContent>
					<div className="flex items-center justify-center py-8">
						<div className="text-destructive">{error}</div>
					</div>
				</CardContent>
			</Card>
		)
	}

	return (
		<Card>
			<CardHeader>
				<CardTitle className="flex items-center justify-between">
					선생님 목록
					<Badge variant="secondary">{teachers.length}명</Badge>
				</CardTitle>
			</CardHeader>
			<CardContent>
				{teachers.length === 0 ? (
					<div className="flex items-center justify-center py-8">
						<div className="text-muted-foreground">등록된 선생님이 없습니다.</div>
					</div>
				) : (
					<>
						<Table>
							<TableHeader>
								<TableRow>
									<TableHead>이름</TableHead>
									<TableHead>이메일</TableHead>
									<TableHead>사용자 ID</TableHead>
									<TableHead>역할</TableHead>
								</TableRow>
							</TableHeader>
							<TableBody>
								{currentTeachers.map((teacher) => (
									<TableRow key={teacher.id}>
										<TableCell>
											<div className="flex items-center space-x-3">
												<Avatar className="h-8 w-8">
													<div className="flex items-center justify-center w-full h-full bg-primary text-primary-foreground text-sm font-medium">
														{teacher.name?.charAt(0) || 'T'}
													</div>
												</Avatar>
												<span className="font-medium">{teacher.name || '이름 없음'}</span>
											</div>
										</TableCell>
										<TableCell>{teacher.email || '이메일 없음'}</TableCell>
										<TableCell className="font-mono text-sm">{teacher.user_id}</TableCell>
										<TableCell>
											<Badge variant="outline">선생님</Badge>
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
