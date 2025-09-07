import { supabase } from '@/apis/supabaseClient'
import { useEffect, useState } from 'react'
import { useLocation } from 'wouter'

export default function AuthCallback() {
	const [, setLocation] = useLocation()
	const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading')
	const [errorMessage, setErrorMessage] = useState<string>('')

	useEffect(() => {
		const handleAuthCallback = async () => {
			try {
				// URL에서 인증 코드를 처리하고 세션을 생성
				const { data, error } = await supabase.auth.getSession()

				if (error) {
					console.error('Auth callback error:', error)
					setErrorMessage(error.message)
					setStatus('error')
					// 3초 후 로그인 페이지로 리다이렉트
					setTimeout(() => {
						setLocation('/auth/login?error=' + encodeURIComponent(error.message))
					}, 3000)
					return
				}

				if (data.session) {
					const { error: profileError } = await supabase.from('profile').upsert({
						id: data.session.user?.id,
						user_id: 'google_' + Date.now(),
						email: data.session.user?.email,
						name: data.session.user?.user_metadata.name,
						role: 'student'
					})

					if (profileError) {
						console.error('Profile insert error:', profileError)
						setStatus('error')
						setErrorMessage('프로필 저장에 실패했습니다.')
						setTimeout(() => {
							setLocation('/auth/login')
						}, 3000)
						return
					}

					setStatus('success')
					// 성공 시 홈으로 리다이렉트
					setTimeout(() => {
						setLocation('/')
					}, 1500)
				} else {
					setStatus('error')
					setErrorMessage('인증 세션을 찾을 수 없습니다.')
					setTimeout(() => {
						setLocation('/auth/login')
					}, 3000)
				}
			} catch (error) {
				console.error('Unexpected error:', error)
				setStatus('error')
				setErrorMessage('예상치 못한 오류가 발생했습니다.')
				setTimeout(() => {
					setLocation('/auth/login')
				}, 3000)
			}
		}

		handleAuthCallback()
	}, [setLocation])

	return (
		<div className="min-h-screen flex items-center justify-center">
			<div className="text-center">
				{status === 'loading' && (
					<>
						<div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600 mx-auto mb-4" />
						<p className="text-gray-600">로그인 처리 중...</p>
					</>
				)}

				{status === 'success' && (
					<>
						<div className="rounded-full h-32 w-32 bg-green-100 flex items-center justify-center mx-auto mb-4">
							<svg className="w-16 h-16 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
								<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
							</svg>
						</div>
						<p className="text-green-600 font-medium">로그인 성공!</p>
						<p className="text-gray-600 text-sm mt-2">홈으로 이동합니다</p>
					</>
				)}

				{status === 'error' && (
					<>
						<div className="rounded-full h-32 w-32 bg-red-100 flex items-center justify-center mx-auto mb-4">
							<svg className="w-16 h-16 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
								<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
							</svg>
						</div>
						<p className="text-red-600 font-medium">로그인 실패</p>
						<p className="text-gray-600 text-sm mt-2">{errorMessage}</p>
						<p className="text-gray-500 text-xs mt-1">로그인 페이지로 이동합니다...</p>
					</>
				)}
			</div>
		</div>
	)
}
