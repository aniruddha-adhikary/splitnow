import { IconButton, type IconButtonProps } from '@chakra-ui/react'
import { forwardRef } from 'react'
import { LuX } from 'react-icons/lu'

export const CloseButton = forwardRef<HTMLButtonElement, IconButtonProps>(
  (props, ref) => {
    return (
      <IconButton ref={ref} variant="ghost" aria-label="Close" {...props}>
        <LuX />
      </IconButton>
    )
  }
)

CloseButton.displayName = 'CloseButton'