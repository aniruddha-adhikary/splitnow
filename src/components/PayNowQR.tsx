import { useState } from 'react'
import * as pn from '@jeremyling/sg-paynow-qr'
import {
  Box,
  Container,
  Heading,
  Text,
  Flex,
  VStack,
  Link,
} from '@chakra-ui/react'
import { PayNowForm } from './PayNowForm'
import { QRDisplay } from './QRDisplay'
import { Dialog } from '@/components/ui/dialog'

export function PayNowQR() {
  const [qrString, setQrString] = useState('')
  const [error, setError] = useState('')
  const [currentAmount, setCurrentAmount] = useState('')
  const [currentSplit, setCurrentSplit] = useState('')
  const [isModalOpen, setIsModalOpen] = useState(false)

  const handleGenerateQR = (data: {
    phoneNumber: string
    reference: string
    amount: string
    editable: boolean
    splitBetween: string
  }) => {
    setError('')
    setQrString('')
    setCurrentAmount(data.amount)
    setCurrentSplit(data.splitBetween)

    if (!data.phoneNumber) {
      setError('Phone number is required')
      return
    }

    if (!data.phoneNumber.match(/^\d{8}$/)) {
      setError('Phone number must be exactly 8 digits')
      return
    }

    if (data.reference && /\s/.test(data.reference)) {
      setError('Reference cannot contain spaces')
      return
    }

    let parsedAmount = data.amount ? parseFloat(data.amount) : undefined
    if (data.amount && (isNaN(parsedAmount!) || parsedAmount! < 0)) {
      setError('Amount must be a valid positive number')
      return
    }

    if (data.splitBetween) {
      const splitCount = parseInt(data.splitBetween)
      if (isNaN(splitCount) || splitCount < 1) {
        setError('Split must be at least 1 person')
        return
      }
      if (parsedAmount && splitCount > 1) {
        parsedAmount = Math.round((parsedAmount / splitCount) * 100) / 100
      }
    }

    const date = new Date()
    const [qr, genError] = pn.generateQr({
      mobile: `+65${data.phoneNumber}`,
      amount: parsedAmount,
      editable: data.editable ? 1 : 0,
      billNumber: data.reference || undefined,
      merchantName: 'Payee',
      merchantCountry: 'SG',
      merchantCity: 'Singapore',
      expiry: new Date(date.setDate(date.getDate() + 1)),
      uen: undefined,
    })

    if (genError) {
      setError(genError.message || 'Failed to generate QR code')
    } else {
      setQrString(qr)
      setIsModalOpen(true)
    }
  }

  const handleReset = () => {
    setQrString('')
    setError('')
    setCurrentAmount('')
    setCurrentSplit('')
    setIsModalOpen(false)
  }

  return (
    <Flex minH="100vh" bg="gray.50" align="center" justify="center" py={8}>
      <Container maxW="6xl">
        <VStack gap={8} align="stretch">
          <VStack gap={2}>
            <Heading size="2xl" textAlign="center" color="rgb(108, 36, 117)">
              SplitNow
            </Heading>
            <Text fontSize="lg" textAlign="center" color="gray.600">
              Split bills easily with PayNow QR codes
            </Text>
          </VStack>

          <Flex justify="center">
            <PayNowForm
              onGenerate={handleGenerateQR}
              onReset={handleReset}
              error={error}
            />
          </Flex>

          <Dialog.Root open={isModalOpen} onOpenChange={(e) => setIsModalOpen(e.open)} size="xl">
            <Dialog.Content header="PayNow QR Code">
              <QRDisplay
                qrString={qrString}
                amount={currentAmount}
                splitBetween={currentSplit}
              />
            </Dialog.Content>
          </Dialog.Root>

          <Box mt={8} pt={6} borderTop="1px solid" borderColor="gray.200">
            <Text textAlign="center" color="gray.600" fontSize="sm">
              Built with ❤️ by{' '}
              <Link
                href="https://adhikary.net"
                target="_blank"
                rel="noopener noreferrer"
                color="rgb(108, 36, 117)"
                fontWeight="medium"
                _hover={{ textDecoration: 'underline' }}
              >
                Aniruddha Adhikary
              </Link>
            </Text>
          </Box>
        </VStack>
      </Container>
    </Flex>
  )
}