import { NativeSelect as ChakraNativeSelect } from '@chakra-ui/react'
import { forwardRef } from 'react'

interface SelectItem {
  value: string
  label: string
}

interface NativeSelectFieldProps extends ChakraNativeSelect.FieldProps {
  items?: SelectItem[]
}

export const NativeSelectRoot = ChakraNativeSelect.Root
export const NativeSelectField = forwardRef<
  HTMLSelectElement,
  NativeSelectFieldProps
>((props, ref) => {
  const { items, ...fieldProps } = props
  return (
    <ChakraNativeSelect.Field ref={ref} {...fieldProps}>
      {items?.map((item) => (
        <option key={item.value} value={item.value}>
          {item.label}
        </option>
      ))}
    </ChakraNativeSelect.Field>
  )
})

NativeSelectField.displayName = 'NativeSelectField'