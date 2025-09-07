import { Route, Switch } from 'wouter'

import Callback from '@/pages/auth/Callback'
import Login from '@/pages/auth/Login'
import Signup from '@/pages/auth/Signup'
import Home from '@/pages/Home'
import Dashboard from '@/pages/main/Dashboard'
import Schedule from '@/pages/main/Schedule'
import Classes from '@/pages/manage/Classes'
import MyProfile from '@/pages/my/Profile'
import NotFound from '@/pages/NotFound'
import ProtectedRoute from './ProtectedRoute'

export default function Routes() {
	return (
		<Switch>
			<Route path="/" component={Home} />

			<Route path="/auth" nest>
				<Route path="/login" component={Login} />
				<Route path="/signup" component={Signup} />
				<Route path="/callback" component={Callback} />
			</Route>

			<Route path="/dashboard">
				<ProtectedRoute>
					<Dashboard />
				</ProtectedRoute>
			</Route>

			<Route path="/schedule">
				<ProtectedRoute>
					<Schedule />
				</ProtectedRoute>
			</Route>

			<Route path="/manage/classes">
				<ProtectedRoute>
					<Classes />
				</ProtectedRoute>
			</Route>

			<Route path="/my/profile">
				<ProtectedRoute>
					<MyProfile />
				</ProtectedRoute>
			</Route>

			{/* 404 route */}
			<Route component={NotFound} />
		</Switch>
	)
}
