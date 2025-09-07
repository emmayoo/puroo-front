import Callback from '@/pages/auth/Callback'
import Login from '@/pages/auth/Login'
import Signup from '@/pages/auth/Signup'

import { Route, Router } from 'wouter'

export default function AuthRoute() {
	return (
		<Router base="/auth">
			<Route path="/login" component={Login} />
			<Route path="/signup" component={Signup} />
			<Route path="/callback" component={Callback} />
		</Router>
	)
}
