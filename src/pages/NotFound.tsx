import { Button } from '@/components/ui/button'
import { navigate } from 'wouter/use-browser-location'

export default function NotFound() {
	const handleGoHome = () => {
		navigate('/')
	}

	const handleGoBack = () => {
		window.history.back()
	}

	return (
		<div className="flex items-center justify-center p-6">
			<div className="w-full max-w-md mx-auto text-center space-y-8">
				<div className="space-y-4">
					<div className="text-8xl font-bold text-muted-foreground/20 select-none">404</div>
					<h1 className="text-2xl font-semibold">페이지를 찾을 수 없습니다</h1>
					<p className="text-base text-muted-foreground">
						요청하신 페이지가 존재하지 않거나 이동되었을 수 있습니다.
						<br />
						URL을 다시 확인해 주세요.
					</p>
				</div>

				<div className="space-y-4">
					<div className="flex flex-col sm:flex-row gap-3 justify-center">
						<Button onClick={handleGoHome} className="flex-1 sm:flex-none">
							홈으로 이동
						</Button>
						<Button variant="outline" onClick={handleGoBack} className="flex-1 sm:flex-none">
							이전 페이지
						</Button>
					</div>

					<div className="pt-4">
						<p className="text-sm text-muted-foreground">문제가 지속되면 관리자에게 문의해 주세요.</p>
					</div>
				</div>
			</div>
		</div>
	)
}
