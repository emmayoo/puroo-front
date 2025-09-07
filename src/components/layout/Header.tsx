import {
	Avatar,
	AvatarFallback,
	AvatarImage,
	Badge,
	Button,
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuSeparator,
	DropdownMenuTrigger
} from '@/components/ui'
import { useAuth } from '@/contexts/AuthContext'
import { useSidebar } from '@/contexts/SidebarContext'
import { MenuIcon } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link } from 'wouter'

export default function Header() {
	const { user, userDb, signOut } = useAuth()
	const { toggleSidebar } = useSidebar()

	const [badgeCount, setBadgeCount] = useState(0)

	const handleLogout = async () => {
		await signOut()
	}

	const getUserRole = () => {
		if (userDb?.role === 'manager') {
			return '매니저'
		}
		if (userDb?.role === 'teacher') {
			return '선생님'
		}
		if (userDb?.role === 'student') {
			return '학생'
		}
		return '일반 사용자'
	}

	const getUserName = () => {
		if (user?.user_metadata?.name) {
			return user.user_metadata.name
		}
		if (user?.email) {
			return user.email.split('@')[0]
		}
		return '사용자'
	}

	// 사용자 이니셜 생성
	const getUserInitials = () => {
		const name = getUserName()
		return name.slice(0, 2).toUpperCase()
	}

	useEffect(() => {
		setBadgeCount(0)
	}, [])

	return (
		<header className="sticky flex justify-center top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
			<div className="container flex h-16 items-center justify-between px-4">
				{/* 좌측: 햄버거 메뉴 + 로고 */}
				<div className="flex items-center space-x-4">
					<Button variant="ghost" size="icon" onClick={toggleSidebar}>
						<MenuIcon className="w-5 h-5" />
					</Button>
					<Link href="/" className="flex items-center space-x-2">
						<h1 className="text-2xl font-bold text-primary">Puroo</h1>
					</Link>
				</div>

				{/* 우측 메뉴 */}
				<div className="flex items-center space-x-4">
					{user ? (
						<>
							{/* 알림 */}
							<Button variant="ghost" size="icon" className="relative">
								🔔
								{badgeCount > 0 && (
									<Badge
										variant="destructive"
										className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs"
									>
										{badgeCount}
									</Badge>
								)}
							</Button>

							{/* 프로필 드롭다운 */}
							<DropdownMenu>
								<DropdownMenuTrigger asChild>
									<Button className="relative h-10 w-10 bg-gray-200 rounded-full">
										<Avatar className="h-10 w-10 ">
											<AvatarImage src={user.user_metadata?.avatar_url} alt={getUserName()} />
											<AvatarFallback className="bg-primary text-primary-foreground">
												{getUserInitials()}
											</AvatarFallback>
										</Avatar>
									</Button>
								</DropdownMenuTrigger>
								<DropdownMenuContent className="w-56" align="end" forceMount>
									<DropdownMenuLabel className="font-normal">
										<div className="flex flex-col space-y-1">
											<p className="text-sm font-medium leading-none">
												{getUserName()} ({getUserRole()})
											</p>
											<p className="text-xs leading-none text-muted-foreground">{user.email}</p>
										</div>
									</DropdownMenuLabel>
									<DropdownMenuSeparator />
									<DropdownMenuItem asChild></DropdownMenuItem>
									<DropdownMenuItem asChild>
										<Link href="/my/profile" className="flex items-center">
											내 정보
										</Link>
									</DropdownMenuItem>
									<DropdownMenuSeparator />
									<DropdownMenuItem onClick={handleLogout} className="text-red-600">
										로그아웃
									</DropdownMenuItem>
								</DropdownMenuContent>
							</DropdownMenu>
						</>
					) : (
						<>
							<Link href="/auth/login">
								<Button variant="outline">로그인</Button>
							</Link>
							<Link href="/auth/signup">
								<Button>회원가입</Button>
							</Link>
						</>
					)}
				</div>
			</div>
		</header>
	)
}
