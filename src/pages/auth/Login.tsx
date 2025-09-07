import { createFormHook, createFormHookContexts } from '@tanstack/react-form'
import { useEffect, useState } from 'react'
import { Link } from 'wouter'
import { navigate } from 'wouter/use-browser-location'

import { Button, Card, CardContent, CardHeader, CardTitle, TextField } from '@/components/ui'
import { useAuth } from '@/contexts/AuthContext'
import { loginSchema } from '@/lib/schemas'

const { fieldContext, formContext } = createFormHookContexts()
const { useAppForm } = createFormHook({
	fieldComponents: {
		TextField
	},
	formComponents: {
		SubmitButton: Button
	},
	fieldContext,
	formContext
})

export default function AuthLogin() {
	const { signIn, signInWithGoogle, signInWithKakao } = useAuth()
	const [isLoading, setIsLoading] = useState(false)
	const [error, setError] = useState<string | null>(null)

	// URL 파라미터에서 에러 메시지 확인
	useEffect(() => {
		const urlParams = new URLSearchParams(window.location.search)
		const errorParam = urlParams.get('error')
		if (errorParam) {
			setError(decodeURIComponent(errorParam))
		}
	}, [])

	const form = useAppForm({
		defaultValues: {
			id: '',
			password: ''
		},
		validators: {
			onChange: loginSchema
		},
		onSubmit: async ({ value }) => {
			setIsLoading(true)
			setError(null)
			const { error } = await signIn(value.id, value.password)
			setIsLoading(false)
			if (error) {
				setError('로그인에 실패했습니다: ' + error.message)
				return
			}

			navigate('/dashboard')
		}
	})

	const handleSocialLogin = async (provider: 'google' | 'kakao') => {
		setIsLoading(true)
		setError(null)
		const { error } = provider === 'google' ? await signInWithGoogle() : await signInWithKakao()
		if (error) {
			setError(`${provider} 로그인에 실패했습니다: ` + error.message)
			setIsLoading(false)
		}
	}

	return (
		<div className="min-h-screen flex items-center justify-center bg-gradient-to-br p-4">
			<Card className="w-full max-w-md">
				<CardHeader className="text-center">
					<CardTitle className="text-2xl font-bold text-gray-900">로그인</CardTitle>
				</CardHeader>
				<CardContent className="space-y-6">
					{/* 에러 메시지 */}
					{error && (
						<div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md text-sm">{error}</div>
					)}

					{/* 소셜 로그인 버튼들 */}
					<div className="space-y-3">
						<Button
							type="button"
							variant="outline"
							className="w-full h-12 text-gray-700 border-gray-300 hover:bg-gray-50"
							onClick={() => handleSocialLogin('google')}
							disabled={isLoading}
						>
							<svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
								<path
									fill="#4285F4"
									d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
								/>
								<path
									fill="#34A853"
									d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
								/>
								<path
									fill="#FBBC05"
									d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
								/>
								<path
									fill="#EA4335"
									d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
								/>
							</svg>
							Google로 로그인
						</Button>
					</div>

					<div className="w-full flex items-center">
						<div className="flex-1 border-t border-gray-300 h-1/2" />
						<span className="px-2 text-gray-500">OR</span>
						<div className="flex-1 border-t border-gray-300 h-1/2" />
					</div>

					<form
						className="space-y-4"
						onSubmit={(e) => {
							e.preventDefault()
							form.handleSubmit()
						}}
					>
						<form.AppField name="id" children={(field) => <field.TextField label="아이디" field={field} />} />
						<form.AppField
							name="password"
							children={(field) => <field.TextField type="password" autoComplete="on" label="비밀번호" field={field} />}
						/>
						<form.AppForm>
							<form.SubmitButton className="w-full" variant="outline" disabled={isLoading}>
								{isLoading ? '로그인 중...' : '로그인'}
							</form.SubmitButton>
						</form.AppForm>
					</form>

					<div className="text-center">
						<p className="text-sm text-gray-600">
							계정이 없으신가요?{' '}
							<Link href="/signup" className="text-blue-600 hover:text-blue-700 font-medium">
								회원가입
							</Link>
						</p>
					</div>
				</CardContent>
			</Card>
		</div>
	)
}
