import { Toaster } from '@/components/ui/sonner'
import { AuthProvider } from '@/contexts/AuthContext'
import { SidebarProvider } from '@/contexts/SidebarContext'
import Routes from '@/routes'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

const queryClient = new QueryClient()

export default function App() {
	return (
		<AuthProvider>
			<SidebarProvider>
				<QueryClientProvider client={queryClient}>
					<Routes />
					<Toaster />
				</QueryClientProvider>
			</SidebarProvider>
		</AuthProvider>
	)
}
