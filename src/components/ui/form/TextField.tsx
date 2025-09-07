import { Button, Input, Label } from '@/components/ui'
import type { AnyFieldApi } from '@tanstack/react-form'
import { forwardRef, useState } from 'react'
import { FieldInfo } from '.'

const TextField = forwardRef<HTMLInputElement, React.ComponentProps<'input'> & { field: AnyFieldApi; label?: string }>(
	({ className, field, label, type = 'text', ...props }, ref) => {
		const [show, setShow] = useState(type === 'text')

		return (
			<div className="space-y-1">
				<Label htmlFor={field.name}>{label || field.name}</Label>
				<div className="relative">
					<Input
						id={field.name}
						value={field.state.value || ''}
						onChange={(e) => field.handleChange(e.target.value)}
						className={className}
						ref={ref}
						{...props}
						type={show ? 'text' : type}
					/>
					{type === 'password' && (
						<Button type="button" className="absolute right-0 top-1/2 -translate-y-1/2" onClick={() => setShow(!show)}>
							{show ? 'hide' : 'show'}
						</Button>
					)}
				</div>
				<FieldInfo field={field} />
			</div>
		)
	}
)
TextField.displayName = 'TextField'

export { TextField }
