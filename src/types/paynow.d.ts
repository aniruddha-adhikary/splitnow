declare module '@jeremyling/sg-paynow-qr' {
  interface GenerateQrOptions {
    mobile: string
    amount?: number
    editable?: 0 | 1
    billNumber?: string
    merchantName: string
    merchantCountry: string
    merchantCity: string
    expiry?: Date
    uen?: string
  }

  type GenerateQrResult = [string, Error | null]

  export function generateQr(options: GenerateQrOptions): GenerateQrResult
}