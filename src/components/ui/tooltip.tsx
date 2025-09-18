import { Tooltip as ChakraTooltip, Portal } from '@chakra-ui/react'
import { forwardRef } from 'react'

export interface TooltipProps extends Omit<ChakraTooltip.RootProps, 'children'> {
  content: React.ReactNode
  children: React.ReactElement
}

export const Tooltip = forwardRef<HTMLDivElement, TooltipProps>(
  ({ content, children, ...props }, ref) => {
    return (
      <ChakraTooltip.Root {...props}>
        <ChakraTooltip.Trigger asChild>{children}</ChakraTooltip.Trigger>
        <Portal>
          <ChakraTooltip.Positioner>
            <ChakraTooltip.Content ref={ref}>
              <ChakraTooltip.Arrow>
                <ChakraTooltip.ArrowTip />
              </ChakraTooltip.Arrow>
              {content}
            </ChakraTooltip.Content>
          </ChakraTooltip.Positioner>
        </Portal>
      </ChakraTooltip.Root>
    )
  }
)

Tooltip.displayName = 'Tooltip'