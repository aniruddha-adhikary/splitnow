import QRCode from 'react-qr-code'
import { Box, Text, VStack } from '@chakra-ui/react'

interface QRDisplayProps {
  qrString: string
  amount?: string
  splitBetween?: string
}

export function QRDisplay({ qrString, amount, splitBetween }: QRDisplayProps) {
  const getSplitAmount = () => {
    if (!amount || !splitBetween) return ''
    const splitCount = parseInt(splitBetween)
    if (isNaN(splitCount) || splitCount < 1) return ''
    const parsedAmount = parseFloat(amount)
    if (isNaN(parsedAmount)) return ''
    if (splitCount === 1) return parsedAmount.toFixed(2)
    return (Math.round((parsedAmount / splitCount) * 100) / 100).toFixed(2)
  }

  if (!qrString) return null

  return (
    <VStack gap={5} align="center" py={4}>
      {getSplitAmount() && parseInt(splitBetween || '0') > 1 && (
        <Box bg="purple.50" p={3} borderRadius="md" w="full" borderColor="rgb(108, 36, 117)" borderWidth="1px">
          <Text textAlign="center" color="rgb(108, 36, 117)" fontWeight="medium">
            Split amount: ${getSplitAmount()} per person
          </Text>
          <Text textAlign="center" color="rgb(88, 29, 95)" fontSize="sm">
            (Total: ${amount} ÷ {splitBetween} people)
          </Text>
        </Box>
      )}
      <Box bg="white" p={6} borderRadius="lg" border="1px solid" borderColor="gray.200">
        <QRCode value={qrString} size={280} fgColor="rgb(108, 36, 117)" />
      </Box>
      <Text fontSize="sm" color="gray.600" textAlign="center">
        Scan this QR code with your banking app to make payment
      </Text>
    </VStack>
  )
}