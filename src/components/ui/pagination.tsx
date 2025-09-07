import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from './button'

interface PaginationProps {
	currentPage: number
	totalPages: number
	onPageChange: (page: number) => void
}

export function Pagination({ currentPage, totalPages, onPageChange }: PaginationProps) {
	const canGoPrevious = currentPage > 1
	const canGoNext = currentPage < totalPages

	return (
		<div className="flex items-center justify-between px-2">
			<div className="flex-1 text-sm text-muted-foreground">
				페이지 {currentPage} / {totalPages}
			</div>
			<div className="flex items-center space-x-2">
				<Button variant="outline" size="sm" onClick={() => onPageChange(currentPage - 1)} disabled={!canGoPrevious}>
					<ChevronLeft className="h-4 w-4" />
					이전
				</Button>
				<Button variant="outline" size="sm" onClick={() => onPageChange(currentPage + 1)} disabled={!canGoNext}>
					다음
					<ChevronRight className="h-4 w-4" />
				</Button>
			</div>
		</div>
	)
}
