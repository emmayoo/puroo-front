import { useAuth } from '@/contexts/AuthContext'

export default function MyProfile() {
	const { userDb } = useAuth()
	return (
		<div>
			<h1>내 정보</h1>
			<p>{userDb?.name}</p>
			<p>{userDb?.email}</p>
			<p>{userDb?.role}</p>
		</div>
	)
}
