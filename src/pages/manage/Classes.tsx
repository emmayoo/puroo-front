import { Users } from 'lucide-react'
import { useState } from 'react'
import { ClassMapping } from '../../components/manage/ClassMapping'
import { ClassTable } from '../../components/manage/ClassTable'
import type { ClassWithDetails } from '../../lib/schemas'

export default function Classes() {
	const [selectedClass, setSelectedClass] = useState<ClassWithDetails | null>(null)

	const handleClassSelect = (classItem: ClassWithDetails) => {
		setSelectedClass(classItem)
	}

	return (
		<div className="space-y-8">
			<div className="flex items-center justify-between">
				<div>
					<h1 className="text-3xl font-bold tracking-tight">반 관리</h1>
					<p className="text-muted-foreground">반을 추가, 수정, 삭제하고 선생님과 학생을 배정하세요.</p>
				</div>
			</div>

			{/* 반 목록 테이블 */}
			<ClassTable onClassSelect={handleClassSelect} selectedClassId={selectedClass?.id} />

			{selectedClass ? (
				<ClassMapping selectedClass={selectedClass} />
			) : (
				<div className="flex flex-col items-center justify-center py-12 space-y-4">
					<Users className="h-12 w-12 text-muted-foreground" />
					<div className="text-center">
						<h3 className="text-lg font-medium">반을 선택하세요</h3>
					</div>
				</div>
			)}
		</div>
	)
}
