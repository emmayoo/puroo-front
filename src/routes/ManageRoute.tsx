import { Route, Router } from 'wouter'

import Classes from '@/pages/manage/Classes'

export default function ManageRoute() {
	return (
		<Router base="/manage">
			<Route path="/classes" component={Classes} />
		</Router>
	)
}
