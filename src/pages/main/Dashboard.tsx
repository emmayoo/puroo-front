import ClassList from '../../components/dashboard/ClassList'
import StudentList from '../../components/dashboard/StudentList'
import TeacherList from '../../components/dashboard/TeacherList'

export default function Dashboard() {
	return (
		<div className="space-y-8">
			<div className="flex items-center justify-between">
				<div>
					<h1 className="text-3xl font-bold tracking-tight">대시보드</h1>
					<p className="text-muted-foreground">선생님, 학생, 반 정보를 한눈에 확인하세요.</p>
				</div>
			</div>

			{/* 반 목록 - 가장 중요한 정보이므로 상단에 배치 */}
			<ClassList />

			{/* 선생님과 학생 목록을 나란히 배치 */}
			<div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
				<TeacherList />
				<StudentList />
			</div>
		</div>
	)
}
