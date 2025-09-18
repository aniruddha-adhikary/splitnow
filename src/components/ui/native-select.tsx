import { NativeSelect as ChakraNativeSelect } from '@chakra-ui/react'
import { forwardRef } from 'react'

export const NativeSelectRoot = ChakraNativeSelect.Root
export const NativeSelectField = forwardRef<
  HTMLSelectElement,
  ChakraNativeSelect.FieldProps
>((props, ref) => {
  return (
    <ChakraNativeSelect.Field ref={ref} {...props}>
      {props.items?.map((item) => (
        <option key={item.value} value={item.value}>
          {item.label}
        </option>
      ))}
    </ChakraNativeSelect.Field>
  )
})

NativeSelectField.displayName = 'NativeSelectField'