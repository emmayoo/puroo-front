import { supabase } from '@/apis/supabaseClient'
import type { Session, User } from '@supabase/supabase-js'
import { createContext, useContext, useEffect, useState } from 'react'

type UserDb = {
	id: string
	user_id: string
	email: string
	name: string
	role: string
	created_at: string
	updated_at: string
}

interface AuthContextType {
	user: User | null
	userDb: UserDb | null
	session: Session | null
	loading: boolean
	signUp: (email: string, password: string, metadata?: { name?: string; id?: string }) => Promise<{ error: any }>
	signIn: (email: string, password: string) => Promise<{ error: any }>
	signOut: () => Promise<void>
	signInWithGoogle: () => Promise<{ error: any }>
	signInWithKakao: () => Promise<{ error: any }>
	// JWT 토큰 관련 헬퍼 함수들
	getJWTToken: () => string | null
	getRefreshToken: () => string | null
	isAuthenticated: () => boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
	const [user, setUser] = useState<User | null>(null)
	const [userDb, setUserDb] = useState<UserDb | null>(null)
	const [session, setSession] = useState<Session | null>(null)
	const [loading, setLoading] = useState(true)

	useEffect(() => {
		// 초기 세션 가져오기
		supabase.auth.getSession().then(({ data: { session } }) => {
			setSession(session)
			setUser(session?.user ?? null)
			setLoading(false)
			if (session?.user?.id) {
				supabase
					.from('profile')
					.select('*')
					.eq('id', session?.user?.id)
					.single()
					.then(({ data, error }) => {
						if (error) {
							console.error('User DB error:', error)
						}
						setUserDb(data ?? null)
					})
			}
		})

		// 인증 상태 변화 감지
		const {
			data: { subscription }
		} = supabase.auth.onAuthStateChange((_event, session) => {
			setSession(session)
			setUser(session?.user ?? null)
			setLoading(false)
		})

		return () => subscription.unsubscribe()
	}, [])

	const signUp = async (email: string, password: string, metadata?: { name?: string; id?: string }) => {
		const { data, error } = await supabase.auth.signUp({
			email,
			password,
			options: {
				data: metadata
			}
		})

		if (error) {
			console.error('Signup error:', error)
			return { error }
		}

		if (!data.user?.id) return { error: 'User ID not returned from Auth' }

		const { error: profileError } = await supabase.from('profile').upsert({
			id: data.user.id,
			user_id: metadata?.id,
			email,
			name: metadata?.name,
			role: 'manager'
		})

		if (profileError) {
			console.error('Profile insert error:', profileError)
			return { error: profileError }
		}

		return { error: profileError }
	}

	const signIn = async (id: string, password: string) => {
		const { data: user, error: emailError } = await supabase.from('profile').select('*').eq('user_id', id).single()
		if (emailError) {
			return { error: emailError }
		}

		if (!user?.email) {
			return { error: 'Email not found' }
		}

		setUserDb(user ?? null)

		const { error } = await supabase.auth.signInWithPassword({
			email: user.email,
			password
		})

		return { error }
	}

	const signOut = async () => {
		await supabase.auth.signOut()
		localStorage.removeItem('isAuthenticated')
		window.location.href = '/auth/login'
	}

	const signInWithGoogle = async () => {
		const { error } = await supabase.auth.signInWithOAuth({
			provider: 'google',
			options: {
				redirectTo: `${window.location.origin}/auth/callback`
			}
		})
		return { error }
	}

	const signInWithKakao = async () => {
		const { error } = await supabase.auth.signInWithOAuth({
			provider: 'kakao',
			options: {
				redirectTo: `${window.location.origin}/auth/callback`
			}
		})
		return { error }
	}

	// JWT 토큰 관련 헬퍼 함수들
	const getJWTToken = () => {
		return session?.access_token || null
	}

	const getRefreshToken = () => {
		return session?.refresh_token || null
	}

	const isAuthenticated = () => {
		return !!session && !!user
	}

	const value = {
		user,
		userDb,
		session,
		loading,
		signUp,
		signIn,
		signOut,
		signInWithGoogle,
		signInWithKakao,
		getJWTToken,
		getRefreshToken,
		isAuthenticated
	}

	return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
	const context = useContext(AuthContext)
	if (context === undefined) {
		throw new Error('useAuth must be used within an AuthProvider')
	}
	return context
}
