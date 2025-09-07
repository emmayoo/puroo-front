import { createContext, useContext, useEffect, useState } from 'react'

interface SidebarContextType {
	isOpen: boolean
	toggleSidebar: () => void
	setSidebarOpen: (open: boolean) => void
	isMobile: boolean
}

const SidebarContext = createContext<SidebarContextType | undefined>(undefined)

export function SidebarProvider({ children }: { children: React.ReactNode }) {
	const [isOpen, setIsOpen] = useState(true)
	const [isMobile, setIsMobile] = useState(false)

	// 화면 크기 감지
	useEffect(() => {
		const checkScreenSize = () => {
			const mobile = window.innerWidth < 768 // md breakpoint
			setIsMobile(mobile)
			// 모바일에서는 기본적으로 닫힌 상태
			if (mobile) {
				setIsOpen(false)
			}
		}

		checkScreenSize()
		window.addEventListener('resize', checkScreenSize)
		return () => window.removeEventListener('resize', checkScreenSize)
	}, [])

	const toggleSidebar = () => {
		setIsOpen(!isOpen)
	}

	const setSidebarOpen = (open: boolean) => {
		setIsOpen(open)
	}

	return (
		<SidebarContext.Provider value={{ isOpen, toggleSidebar, setSidebarOpen, isMobile }}>
			{children}
		</SidebarContext.Provider>
	)
}

export function useSidebar() {
	const context = useContext(SidebarContext)
	if (context === undefined) {
		throw new Error('useSidebar must be used within a SidebarProvider')
	}
	return context
}
