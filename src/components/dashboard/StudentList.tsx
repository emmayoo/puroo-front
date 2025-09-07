import { useEffect, useState } from 'react'
import type { Profile } from '../../lib/schemas'
import { getStudents } from '../../queries'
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

export default function StudentList() {
	const [students, setStudents] = useState<Profile[]>([])
	const [loading, setLoading] = useState(true)
	const [error, setError] = useState<string | null>(null)
	const [currentPage, setCurrentPage] = useState(1)
	const itemsPerPage = 5

	useEffect(() => {
		const fetchStudents = async () => {
			try {
				setLoading(true)
				setError(null)
				const data = await getStudents()
				setStudents(data)
			} catch (err) {
				setError('학생 목록을 불러오는데 실패했습니다.')
				console.error('학생 목록 조회 오류:', err)
			} finally {
				setLoading(false)
			}
		}

		fetchStudents()
	}, [])

	// 페이지네이션 계산
	const totalPages = Math.ceil(students.length / itemsPerPage)
	const startIndex = (currentPage - 1) * itemsPerPage
	const endIndex = startIndex + itemsPerPage
	const currentStudents = students.slice(startIndex, endIndex)

	const handlePageChange = (page: number) => {
		setCurrentPage(page)
	}

	if (loading) {
		return (
			<Card>
				<CardHeader>
					<CardTitle>학생 목록</CardTitle>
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
					<CardTitle>학생 목록</CardTitle>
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
					학생 목록
					<Badge variant="secondary">{students.length}명</Badge>
				</CardTitle>
			</CardHeader>
			<CardContent>
				{students.length === 0 ? (
					<div className="flex items-center justify-center py-8">
						<div className="text-muted-foreground">등록된 학생이 없습니다.</div>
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
								{currentStudents.map((student) => (
									<TableRow key={student.id}>
										<TableCell>
											<div className="flex items-center space-x-3">
												<Avatar className="h-8 w-8">
													<div className="flex items-center justify-center w-full h-full bg-secondary text-secondary-foreground text-sm font-medium">
														{student.name?.charAt(0) || 'S'}
													</div>
												</Avatar>
												<span className="font-medium">{student.name || '이름 없음'}</span>
											</div>
										</TableCell>
										<TableCell>{student.email || '이메일 없음'}</TableCell>
										<TableCell className="font-mono text-sm">{student.user_id}</TableCell>
										<TableCell>
											<Badge variant="outline">학생</Badge>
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
