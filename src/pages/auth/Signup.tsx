import { Button, Card, CardContent, CardHeader, CardTitle, TextField } from '@/components/ui'
import { useAuth } from '@/contexts/AuthContext'
import { signupSchema, type SignupFormData } from '@/lib/schemas'
import { createFormHook, createFormHookContexts } from '@tanstack/react-form'
import { useState } from 'react'
import { toast } from 'sonner'
import { Link } from 'wouter'
import { navigate } from 'wouter/use-browser-location'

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

export default function AuthSignup() {
	const { signUp } = useAuth()
	const [isLoading, setIsLoading] = useState(false)
	const [error, setError] = useState<string | null>(null)
	const [success, setSuccess] = useState(false)

	const form = useAppForm({
		defaultValues: {
			id: '',
			name: '',
			email: '',
			password: '',
			confirmPassword: ''
		} as SignupFormData,
		validators: {
			onChange: signupSchema
		},
		onSubmit: async ({ value }) => {
			setIsLoading(true)
			setError(null)
			setSuccess(false)
			const { error } = await signUp(value.email, value.password, { name: value.name, id: value.id })
			if (error) {
				setError('회원가입에 실패했습니다: ' + error.message)
			} else {
				setSuccess(true)
				toast('회원가입이 완료되었습니다!', {
					description: `로그인 페이지로 이동합니다.`,
					closeButton: true
				})
				setTimeout(() => {
					navigate('/auth/login')
				}, 3000)
			}
			setIsLoading(false)
		}
	})

	return (
		<div className="min-h-screen flex items-center justify-center bg-gradient-to-br p-4">
			<Card className="w-full max-w-md">
				<CardHeader className="text-center">
					<CardTitle className="text-2xl font-bold text-gray-900">회원가입</CardTitle>
				</CardHeader>
				<CardContent className="space-y-6">
					{success && (
						<div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-md text-sm">
							회원가입이 완료되었습니다!
						</div>
					)}

					{error && (
						<div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md text-sm">{error}</div>
					)}
					<form
						className="space-y-4"
						onSubmit={(e) => {
							e.preventDefault()
							form.handleSubmit()
						}}
					>
						<form.AppField name="id" children={(field) => <field.TextField label="아이디" field={field} />} />
						<form.AppField name="name" children={(field) => <field.TextField label="이름" field={field} />} />
						<form.AppField name="email" children={(field) => <field.TextField label="이메일" field={field} />} />
						<form.AppField
							name="password"
							children={(field) => <field.TextField type="password" autoComplete="on" label="비밀번호" field={field} />}
						/>
						<form.AppField
							name="confirmPassword"
							children={(field) => (
								<field.TextField type="password" autoComplete="on" label="비밀번호 확인" field={field} />
							)}
						/>
						<form.AppForm>
							<form.SubmitButton className="w-full" variant="outline" disabled={isLoading || success}>
								{isLoading ? '회원가입 중...' : '회원가입'}
							</form.SubmitButton>
						</form.AppForm>
					</form>
					<div className="text-center">
						<p className="text-sm text-gray-600">
							이미 계정이 있으신가요?{' '}
							<Link href="/login" className="text-green-600 hover:text-green-700 font-medium">
								로그인
							</Link>
						</p>
					</div>
				</CardContent>
			</Card>
		</div>
	)
}
