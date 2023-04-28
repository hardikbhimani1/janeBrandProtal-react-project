import { BaseResponse } from "../models/BaseResponse"

export type FastLinkData = {
  token: string | ""
  fastLink: string | ""
}

export default class BankAccount {
  private mBankAccountId: number = -1
  public get bankAccountId(): number {
    return this.mBankAccountId
  }

  private mAccountNumber: string = ""
  public get accountNumber(): string {
    return this.mAccountNumber
  }

  private mRoutingNumber: string = ""
  public get routingNumber(): string {
    return this.mRoutingNumber
  }

  private mAccountType: string = ""
  public get accountType(): string {
    return this.mAccountType
  }

  private mBankLogo: string = ""
  public get bankLogo(): string {
    return this.mBankLogo
  }

  private mBankName: string = ""
  public get bankName(): string {
    return this.mBankName
  }

  private mIsPrimary: boolean = false
  public get isPrimary(): boolean {
    return this.mIsPrimary
  }

  public getAccountNo = () => {
    if (!this.mAccountNumber) return "xxxx"
    const accountNumber = this.mAccountNumber
    return accountNumber.substring(accountNumber.length - 4)
  }

  constructor(responseJson: any) {
    this.mBankAccountId = responseJson.id || -1
    this.mAccountNumber = responseJson.accountNumber || ""
    this.mRoutingNumber = responseJson.routingNumber || ""
    this.mAccountType = responseJson.accountType || ""
    this.mBankLogo = responseJson.logo || ""
    this.mIsPrimary = responseJson.isPrimary || false
    this.mBankName = responseJson.bankName || ""
  }

  public setPrimaryAccount(isPrimary: boolean) {
    this.mIsPrimary = isPrimary
  }

  public static initWithResult(res: any): BankAccount {
    let bankAccount: BankAccount = undefined
    if (res.id) {
      bankAccount = new BankAccount(res)
    }
    return bankAccount
  }

  public static initWithList(res: any): BankAccount[] {
    let finalArray: BankAccount[] = []
    for (let bkAccount of res) {
      let bkAccountObj: BankAccount = this.initWithResult(bkAccount)
      if (bkAccountObj) {
        finalArray.push(bkAccountObj)
      }
    }
    return finalArray
  }
}
