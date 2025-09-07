import type { AnyFieldApi } from '@tanstack/react-form'

export default function FieldInfo({ field }: { field: AnyFieldApi }) {
	return (
		<>
			{field.state.meta.isTouched && !field.state.meta.isValid ? (
				<span className="text-red-500 text-sm">{field.state.meta.errors.map((err) => err.message).join(',')}</span>
			) : null}
			{field.state.meta.isValidating ? <span className="text-sm">Validating...</span> : null}
		</>
	)
}
