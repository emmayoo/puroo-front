import { createClient } from '@supabase/supabase-js'

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
	auth: {
		persistSession: true, // 로컬에 세션 저장 (SPA)
		detectSessionInUrl: true, // OAuth 리다이렉트 시 세션 자동 처리
		autoRefreshToken: true // 백그라운드 토큰 갱신
	}
})
