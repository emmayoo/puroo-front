import { Button } from '@/components/ui'
import { useAuth } from '@/contexts/AuthContext'
import { useSidebar } from '@/contexts/SidebarContext'
import { cn } from '@/lib/utils'
import { Link, useLocation } from 'wouter'

interface MenuItem {
	label: string
	href: string
	icon: string
	children?: MenuItem[]
}

interface MenuSection {
	title: string
	items: MenuItem[]
}

export default function Sidebar() {
	const { user } = useAuth()
	const { isOpen, isMobile, setSidebarOpen } = useSidebar()
	const [location] = useLocation()

	// 사용자 역할에 따른 메뉴 구성
	const getMenuByRole = (): MenuSection[] => {
		// 기본적으로 manager 역할로 설정 (실제로는 user.user_metadata.role 등에서 가져와야 함)
		const role = user?.user_metadata?.role || 'manager'

		switch (role) {
			case 'manager':
				return [
					{
						title: '대시보드',
						items: [{ label: '대시보드', href: '/', icon: '📊' }]
					},
					{
						title: '소속',
						items: [
							{ label: '반 관리', href: '/manage/classes', icon: '🏫' }
							// { label: '선생님 관리', href: '/manage/teachers', icon: '👩‍🏫' },
							// { label: '학생 관리', href: '/manage/students', icon: '👩‍🎓' },
						]
					}
				]

			case 'teacher':
				return [
					{
						title: '대시보드',
						items: [
							{ label: '홈', href: '/', icon: '🏠' },
							{ label: '오늘 일정', href: '/dashboard/today', icon: '📅' }
						]
					},
					{
						title: '숙제',
						items: [
							{ label: '내 반 관리', href: '/classes', icon: '🏫' },
							{ label: '숙제 관리', href: '/homework', icon: '📝' }
						]
					}
				]

			case 'student':
				return [
					{
						title: '대시보드',
						items: [
							{ label: '홈', href: '/', icon: '🏠' },
							{ label: '다가오는 일정', href: '/dashboard/schedule', icon: '📅' }
						]
					},
					{
						title: '학습',
						items: [{ label: '숙제', href: '/homework', icon: '📝' }]
					}
				]

			default:
				// B2C 학생 (일반 사용자)
				return []
		}
	}

	const menuSections = getMenuByRole()

	const isActive = (href: string) => {
		if (href === '/') {
			return location === '/'
		}
		return location.startsWith(href)
	}

	// 모바일에서 사이드바가 열려있을 때 배경 오버레이
	const handleOverlayClick = () => {
		if (isMobile) {
			setSidebarOpen(false)
		}
	}

	return (
		<>
			{/* 모바일 오버레이 */}
			{isMobile && isOpen && <div className="fixed inset-0 bg-black/50 z-40 md:hidden" onClick={handleOverlayClick} />}

			{/* 사이드바 */}
			<aside
				className={cn(
					'bg-background border-r transition-all duration-300',
					isMobile
						? `fixed h-screen bg-white top-0 left-0 z-50 w-64 ${isOpen ? 'translate-x-0' : '-translate-x-full'}`
						: `relative ${isOpen ? 'w-64' : 'w-16'}`
				)}
			>
				<div className="p-4">
					{/* 메뉴 섹션들 */}
					<nav className="space-y-6">
						{menuSections.map((section, sectionIndex) => (
							<div key={sectionIndex}>
								{isOpen && (
									<h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
										{section.title}
									</h3>
								)}
								<ul className="space-y-1">
									{section.items.map((item, itemIndex) => (
										<li key={itemIndex}>
											<Link href={item.href}>
												<Button
													variant={isActive(item.href) ? 'default' : 'ghost'}
													className={`w-full h-10 ${isOpen ? 'justify-start px-3' : 'justify-center px-2'} ${
														isActive(item.href)
															? 'bg-primary text-primary-foreground'
															: 'text-muted-foreground hover:text-foreground'
													}`}
													title={!isOpen ? item.label : undefined}
												>
													<span className={`text-base ${isOpen ? 'mr-3' : ''}`}>{item.icon}</span>
													{isOpen && <span className="text-sm">{item.label}</span>}
												</Button>
											</Link>
										</li>
									))}
								</ul>
							</div>
						))}
					</nav>
				</div>
			</aside>
		</>
	)
}
