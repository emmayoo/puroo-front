import { createFormHook, createFormHookContexts } from '@tanstack/react-form'
import { Edit, Plus } from 'lucide-react'
import { useState } from 'react'
import { toast } from 'sonner'
import { z } from 'zod'

import { Button, Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui'
import { TextField } from '@/components/ui/form'
import { queryKeys, useCreateClass, useUpdateClass } from '@/hooks/useClasses'
import { useQueryClient } from '@tanstack/react-query'

interface ClassModalProps {
	mode: 'create' | 'edit'
	classId?: string
	currentName?: string
	trigger?: React.ReactNode
}

const classSchema = z.object({
	name: z.string().min(1, '반 이름을 입력해주세요').max(50, '반 이름은 50자 이하로 입력해주세요')
})

const { fieldContext, formContext } = createFormHookContexts()
const { useAppForm } = createFormHook({
	fieldComponents: {
		TextField
	},
	formComponents: {
		SubmitButton: Button
	},
	fieldContext,
	formContext
})

export function ClassModal({ mode, classId, currentName = '', trigger }: ClassModalProps) {
	const queryClient = useQueryClient()

	const [open, setOpen] = useState(false)

	const createClassMutation = useCreateClass()
	const updateClassMutation = useUpdateClass()

	const isLoading = createClassMutation.isPending || updateClassMutation.isPending

	const form = useAppForm({
		defaultValues: {
			name: currentName
		},
		validators: {
			onChange: classSchema
		},
		onSubmit: async ({ value }) => {
			try {
				if (mode === 'create') {
					await createClassMutation.mutateAsync(value.name)
					toast.success('반이 성공적으로 생성되었습니다.')
					queryClient.invalidateQueries({ queryKey: queryKeys.classes })
				} else if (mode === 'edit' && classId) {
					await updateClassMutation.mutateAsync({ classId, name: value.name })
					toast.success('반이 성공적으로 수정되었습니다.')
				}

				setOpen(false)
				form.reset()
			} catch (error) {
				console.error('반 처리 오류:', error)
				toast.error(mode === 'create' ? '반 생성에 실패했습니다.' : '반 수정에 실패했습니다.')
			}
		}
	})

	const handleOpenChange = (newOpen: boolean) => {
		setOpen(newOpen)
		if (!newOpen) {
			form.reset()
		}
	}

	const defaultTrigger =
		mode === 'create' ? (
			<Button>
				<Plus className="h-4 w-4 mr-2" />반 추가
			</Button>
		) : (
			<Button variant="outline" size="sm">
				<Edit className="h-4 w-4" />
			</Button>
		)

	return (
		<Dialog open={open} onOpenChange={handleOpenChange}>
			<DialogTrigger asChild>{trigger || defaultTrigger}</DialogTrigger>
			<DialogContent className="sm:max-w-md bg-white">
				<DialogHeader>
					<DialogTitle>{mode === 'create' ? '새 반 추가' : '반 수정'}</DialogTitle>
				</DialogHeader>
				<form
					className="space-y-4"
					onSubmit={(e) => {
						e.preventDefault()
						form.handleSubmit()
					}}
				>
					<form.AppField name="name" children={(field) => <field.TextField label="반 이름" field={field} />} />

					<form.AppForm>
						<form.SubmitButton className="w-full" variant="outline" disabled={isLoading}>
							{isLoading ? '처리 중...' : mode === 'create' ? '새 반 추가' : '반 수정'}
						</form.SubmitButton>
					</form.AppForm>
				</form>
			</DialogContent>
		</Dialog>
	)
}
