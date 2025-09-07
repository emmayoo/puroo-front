import Home from '@/pages/Home'
import NotFound from '@/pages/NotFound'
import { Route, Router } from 'wouter'
import AuthRoute from './AuthRoute'
import ManageRoute from './ManageRoute'
import MyProfileRoute from './MyProfileRoute'

export default function Routes() {
	return (
		<Router>
			<Route path="/" component={Home} />
			<AuthRoute />
			<ManageRoute />
			<MyProfileRoute />

			{/* 404 route */}
			<Route path="/:rest*" component={NotFound} />
		</Router>
	)
}
