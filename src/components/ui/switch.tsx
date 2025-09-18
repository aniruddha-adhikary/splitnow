import { Switch as ChakraSwitch } from '@chakra-ui/react'
import { forwardRef } from 'react'

export const Switch = forwardRef<HTMLInputElement, ChakraSwitch.RootProps>(
  (props, ref) => {
    const { children, ...rootProps } = props
    return (
      <ChakraSwitch.Root {...rootProps} ref={ref}>
        <ChakraSwitch.HiddenInput />
        <ChakraSwitch.Control>
          <ChakraSwitch.Thumb />
        </ChakraSwitch.Control>
        {children && <ChakraSwitch.Label>{children}</ChakraSwitch.Label>}
      </ChakraSwitch.Root>
    )
  }
)

Switch.displayName = 'Switch'