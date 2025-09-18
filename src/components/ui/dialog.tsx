import { Dialog as ChakraDialog, Portal, Box } from '@chakra-ui/react'
import { forwardRef } from 'react'
import { CloseButton } from './close-button'

interface DialogContentProps extends Omit<ChakraDialog.ContentProps, 'children'> {
  children: React.ReactNode
  showCloseButton?: boolean
  header?: React.ReactNode
  footer?: React.ReactNode
}

const DialogContent = forwardRef<HTMLDivElement, DialogContentProps>(
  ({ children, showCloseButton = true, header, footer, ...props }, ref) => {
    return (
      <Portal>
        <ChakraDialog.Backdrop
          bg="blackAlpha.600"
          backdropFilter="blur(4px)"
        />
        <ChakraDialog.Positioner
          position="fixed"
          top="0"
          left="0"
          right="0"
          bottom="0"
          display="flex"
          alignItems="center"
          justifyContent="center"
          p={4}
        >
          <ChakraDialog.Content
            ref={ref}
            bg="white"
            borderRadius="lg"
            boxShadow="2xl"
            maxW="xl"
            w="full"
            maxH="90vh"
            overflow="auto"
            {...props}
          >
            {header && (
              <ChakraDialog.Header
                fontSize="xl"
                fontWeight="semibold"
                px={6}
                py={4}
                borderBottom="1px solid"
                borderColor="gray.200"
              >
                {header}
              </ChakraDialog.Header>
            )}
            {showCloseButton && (
              <Box position="absolute" top="2" right="2">
                <ChakraDialog.CloseTrigger asChild>
                  <CloseButton size="sm" />
                </ChakraDialog.CloseTrigger>
              </Box>
            )}
            <ChakraDialog.Body p={6}>
              {children}
            </ChakraDialog.Body>
            {footer && (
              <ChakraDialog.Footer
                pt={4}
                borderTop="1px solid"
                borderColor="gray.200"
              >
                {footer}
              </ChakraDialog.Footer>
            )}
          </ChakraDialog.Content>
        </ChakraDialog.Positioner>
      </Portal>
    )
  }
)

DialogContent.displayName = 'DialogContent'

export const Dialog = {
  Root: ChakraDialog.Root,
  Trigger: ChakraDialog.Trigger,
  Content: DialogContent,
}