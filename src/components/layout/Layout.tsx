import Header from './Header'
import Sidebar from './Sidebar'

interface LayoutProps {
	children: React.ReactNode
}

export default function Layout({ children }: LayoutProps) {
	return (
		<div className="h-screen flex flex-col">
			{/* 상단 헤더 */}
			<Header />

			{/* 메인 컨텐츠 영역 */}
			<div className="flex flex-1 overflow-y-auto">
				{/* 사이드바 */}
				<Sidebar />

				{/* 페이지 컨텐츠 */}
				<main className="flex-1 p-6 transition-all duration-300 ml-0">
					<div className="max-w-7xl mx-auto">{children}</div>
				</main>
			</div>
		</div>
	)
}
