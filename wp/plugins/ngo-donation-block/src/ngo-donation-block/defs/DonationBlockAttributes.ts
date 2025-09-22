export interface Bank {
  enableBank: boolean,
  bankName: string,
  bankAddress: string,
  accountName: string,
  accountNumber: string,
  swiftCode: string,
  iban: string
}

export interface DonationBlockAttributes {
  projectName: string;
  imageUrl: string;
  accountsBank: Bank[];
  enableCreditCard: boolean;
  acceptedCreditCards: string[];
  accountCreditCard: string;
  enablePayPay: boolean;
  accountPayPay: string;
  enablePayPal: boolean;
  accountPayPal: string;
  enableApplePay: boolean;
  accountApplePay: string;
}