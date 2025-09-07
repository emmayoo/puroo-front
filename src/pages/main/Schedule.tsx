import { format, getDay, parse, startOfWeek } from 'date-fns'
import { ko } from 'date-fns/locale/ko'
import { useState } from 'react'
import { Calendar, dateFnsLocalizer, type Event as RBCEvent, type SlotInfo } from 'react-big-calendar'
import 'react-big-calendar/lib/css/react-big-calendar.css'

const locales = {
	ko: ko
}

const localizer = dateFnsLocalizer({
	format,
	parse,
	startOfWeek,
	getDay,
	locales
})

interface MyEvent extends RBCEvent {
	title: string
	start: Date
	end: Date
	color?: string
}

const Schedule = () => {
	const [events, setEvents] = useState<MyEvent[]>([
		{
			title: '학생 상담',
			start: new Date(),
			end: new Date(new Date().getTime() + 60 * 60 * 1000),
			color: '#3b82f6' // 기본 파랑
		}
	])

	// 새 일정 추가
	const handleSelectSlot = ({ start, end }: SlotInfo) => {
		const title = window.prompt('상담 제목을 입력하세요:')
		const color = window.prompt('색상(hex 또는 색상명):', '#3b82f6')
		if (title) {
			setEvents([...events, { title, start, end, color: color || '#3b82f6' }])
		}
	}

	// 일정 클릭 → 수정
	const handleSelectEvent = (event: MyEvent) => {
		const newTitle = window.prompt('새 제목:', event.title)
		const newColor = window.prompt('새 색상:', event.color || '#3b82f6')

		setEvents(
			events.map((e) =>
				e === event
					? {
							...e,
							title: newTitle || e.title,
							color: newColor || e.color
						}
					: e
			)
		)
	}

	// 일정 렌더링 시 색상 적용
	const eventPropGetter = (event: MyEvent) => {
		const backgroundColor = event.color || '#3b82f6'
		return { style: { backgroundColor, borderRadius: '6px', color: 'white' } }
	}

	return (
		<div className="p-4">
			<Calendar
				localizer={localizer}
				events={events}
				startAccessor="start"
				endAccessor="end"
				selectable
				style={{ height: 600 }}
				onSelectSlot={handleSelectSlot}
				onSelectEvent={handleSelectEvent}
				eventPropGetter={eventPropGetter}
				popup
				messages={{
					next: '다음',
					previous: '이전',
					today: '오늘',
					month: '월',
					week: '주',
					day: '일',
					agenda: '일정'
				}}
			/>
		</div>
	)
}

export default Schedule
