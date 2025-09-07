import { useEffect } from 'react'
import { navigate } from 'wouter/use-browser-location'

import { Layout } from '@/components/layout'
import { useAuth } from '@/contexts/AuthContext'

interface ProtectedRouteProps {
	children: React.ReactNode
	redirectTo?: string
}

export default function ProtectedRoute({ children, redirectTo = '/auth/login' }: ProtectedRouteProps) {
	const { user, loading } = useAuth()

	useEffect(() => {
		if (!loading && !user) {
			navigate(redirectTo)
		}
	}, [user, loading, redirectTo])

	if (loading) {
		return (
			<div className="min-h-screen flex items-center justify-center">
				<div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600" />
			</div>
		)
	}

	if (!user) {
		return null
	}

	return <Layout>{children}</Layout>
}
