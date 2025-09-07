import { Route } from 'wouter'
import ProtectedRoute from './ProtectedRoute'

export default function MyProfile() {
	return (
		<Route path="/my/profile">
			<ProtectedRoute>
				<MyProfile />
			</ProtectedRoute>
		</Route>
	)
}
