import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import {
  Box,
  Button,
  Input,
  Text,
  Card,
  Flex,
  VStack,
  HStack,
} from '@chakra-ui/react'
import { Field } from '@/components/ui/field'
import { Switch } from '@/components/ui/switch'
import { Tooltip } from '@/components/ui/tooltip'

const formSchema = z.object({
  phoneNumber: z.string()
    .min(1, 'Phone number is required')
    .regex(/^\d{8}$/, 'Phone number must be exactly 8 digits'),
  reference: z.string()
    .refine((val) => !val || !/\s/.test(val), {
      message: 'Reference cannot contain spaces'
    }),
  amount: z.string()
    .refine((val) => !val || (!isNaN(parseFloat(val)) && parseFloat(val) >= 0), {
      message: 'Amount must be a valid positive number'
    }),
  editable: z.boolean(),
  splitBetween: z.string()
})

type FormData = z.infer<typeof formSchema>

interface PayNowFormProps {
  onGenerate: (data: FormData) => void
  onReset: () => void
  error?: string
}

export function PayNowForm({ onGenerate, onReset, error }: PayNowFormProps) {
  const [showCustomSplit, setShowCustomSplit] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors, isDirty },
    watch,
    setValue,
    reset
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      phoneNumber: '',
      reference: '',
      amount: '',
      editable: false,
      splitBetween: ''
    },
    mode: 'onSubmit',
    reValidateMode: 'onChange'
  })

  const watchAmount = watch('amount')
  const watchSplitBetween = watch('splitBetween')
  const watchEditable = watch('editable')

  const onSubmit = (data: FormData) => {
    onGenerate(data)
  }

  const handleReset = () => {
    reset()
    setShowCustomSplit(false)
    onReset()
  }

  const handlePhoneNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value
    // Remove all non-digits
    value = value.replace(/\D/g, '')
    // Remove +65 prefix if present
    if (value.startsWith('65') && value.length > 8) {
      value = value.substring(2)
    }
    // Limit to 8 digits
    value = value.slice(0, 8)
    setValue('phoneNumber', value, { shouldValidate: isDirty })
  }

  const handlePhoneNumberPaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault()
    let pastedText = e.clipboardData.getData('text')
    // Remove all non-digits
    pastedText = pastedText.replace(/\D/g, '')
    // Remove +65 prefix if present
    if (pastedText.startsWith('65') && pastedText.length > 8) {
      pastedText = pastedText.substring(2)
    }
    // Limit to 8 digits
    pastedText = pastedText.slice(0, 8)
    setValue('phoneNumber', pastedText, { shouldValidate: isDirty })
  }

  const handleSplitClick = (num: number) => {
    setValue('splitBetween', String(num))
    setShowCustomSplit(false)
  }

  const handleMoreClick = () => {
    setShowCustomSplit(!showCustomSplit)
    if (!showCustomSplit) {
      setValue('splitBetween', '')
    }
  }

  const getSplitAmount = () => {
    if (!watchAmount || !watchSplitBetween) return ''
    const splitCount = parseInt(watchSplitBetween)
    if (isNaN(splitCount) || splitCount < 1) return ''
    const parsedAmount = parseFloat(watchAmount)
    if (isNaN(parsedAmount)) return ''
    if (splitCount === 1) return parsedAmount.toFixed(2)
    return (Math.round((parsedAmount / splitCount) * 100) / 100).toFixed(2)
  }

  return (
    <Card.Root shadow="lg" bg="white" maxW={{ base: 'md', lg: 'lg' }} mx={{ base: 'auto', lg: '0' }} w="full">
      <Card.Body p={8}>
        <form onSubmit={handleSubmit(onSubmit)}>
          <VStack gap={5} align="stretch">
            <Field
              label="Phone Number"
              required
              helperText="Singapore mobile number (8 digits)"
              errorText={errors.phoneNumber?.message}
            >
              <Box position="relative">
                <Input
                  placeholder="XXXXXXXX"
                  {...register('phoneNumber', {
                    onChange: handlePhoneNumberChange
                  })}
                  onPaste={handlePhoneNumberPaste}
                  paddingStart="3.5rem"
                  paddingEnd="3"
                  size="lg"
                  borderColor={errors.phoneNumber ? "red.500" : undefined}
                />
                <Box position="absolute" left="3" top="50%" transform="translateY(-50%)" zIndex={1}>
                  <Text color="gray.600" fontWeight="medium">+65</Text>
                </Box>
              </Box>
            </Field>

            <Field
              label="Reference"
              helperText="No spaces allowed in reference"
              errorText={errors.reference?.message}
            >
              <Input
                placeholder="Enter reference (optional)"
                {...register('reference')}
                size="lg"
                px={3}
                borderColor={errors.reference ? "red.500" : undefined}
              />
            </Field>

            <HStack gap={4} align="start">
              <Field
                label="Amount"
                helperText="Leave empty for recipient to enter"
                errorText={errors.amount?.message}
                flex={1}
              >
                <Input
                  type="number"
                  step="0.01"
                  placeholder="0.00"
                  {...register('amount')}
                  size="lg"
                  px={3}
                  borderColor={errors.amount ? "red.500" : undefined}
                />
              </Field>

              <Box pt={8}>
                <Tooltip content="When enabled, the person scanning can modify the amount before paying - they could pay more or less than specified">
                  <Switch
                    checked={watchEditable}
                    onCheckedChange={(e) => setValue('editable', e.checked)}
                    size="lg"
                  >
                    <Text fontSize="sm">Editable</Text>
                  </Switch>
                </Tooltip>
              </Box>
            </HStack>

            <Field label="Split Between" helperText={getSplitAmount() ? `$${getSplitAmount()} per person` : "Number of people to split with"}>
              <VStack gap={3} align="stretch" w="full">
                <Flex gap={2} w="full">
                  {[1, 2, 3, 4, 5, 6, 7].map((num) => (
                    <Button
                      key={num}
                      type="button"
                      size="md"
                      variant={watchSplitBetween === String(num) ? "solid" : "outline"}
                      bg={watchSplitBetween === String(num) ? "rgb(108, 36, 117)" : "transparent"}
                      color={watchSplitBetween === String(num) ? "white" : "rgb(108, 36, 117)"}
                      borderColor="rgb(108, 36, 117)"
                      _hover={{
                        bg: watchSplitBetween === String(num) ? "rgb(88, 29, 95)" : "rgb(108, 36, 117)",
                        color: "white"
                      }}
                      onClick={() => handleSplitClick(num)}
                      disabled={!watchAmount}
                      flex="1"
                    >
                      {num}
                    </Button>
                  ))}
                  <Button
                    type="button"
                    size="md"
                    variant={showCustomSplit ? "solid" : "outline"}
                    bg={showCustomSplit ? "rgb(108, 36, 117)" : "transparent"}
                    color={showCustomSplit ? "white" : "rgb(108, 36, 117)"}
                    borderColor="rgb(108, 36, 117)"
                    _hover={{
                      bg: "rgb(108, 36, 117)",
                      color: "white"
                    }}
                    onClick={handleMoreClick}
                    disabled={!watchAmount}
                    flex="1"
                  >
                    More
                  </Button>
                </Flex>
                {showCustomSplit && (
                  <Input
                    type="number"
                    min="8"
                    placeholder="Enter custom number (8+)"
                    value={watchSplitBetween || ''}
                    onChange={(e) => {
                      const value = e.target.value.replace(/\D/g, '')
                      setValue('splitBetween', value)
                    }}
                    size="md"
                    disabled={!watchAmount}
                    px={3}
                    autoFocus
                  />
                )}
              </VStack>
            </Field>

            {error && (
              <Box p={3} bg="red.50" borderRadius="md" borderLeft="4px solid" borderLeftColor="red.500">
                <Text color="red.700" fontSize="sm">
                  {error}
                </Text>
              </Box>
            )}

            <Flex gap={3} mt={4}>
              <Button
                type="submit"
                flex={1}
                size="lg"
                bg="rgb(108, 36, 117)"
                color="white"
                _hover={{ bg: "rgb(88, 29, 95)" }}
              >
                Generate QR Code
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={handleReset}
                flex={1}
                size="lg"
                borderColor="rgb(108, 36, 117)"
                color="rgb(108, 36, 117)"
                _hover={{ bg: "rgb(108, 36, 117)", color: "white" }}
              >
                Reset
              </Button>
            </Flex>
          </VStack>
        </form>
      </Card.Body>
    </Card.Root>
  )
}