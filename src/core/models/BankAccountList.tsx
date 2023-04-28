import BankAccount from "./BankAccount";

export default class BankAccountList {

    private mTotalItems: number;
    public get totalItems() {
      return this.mTotalItems;
    }

    private mBankAccounts: BankAccount[]
    public get bankAccounts() {
        return this.mBankAccounts
    }

    private mPrimaryBankAccount: BankAccount
    public get primaryBankAccount() {
        return this.mPrimaryBankAccount
    }

    public setPrimaryAccount(newPAccount: BankAccount) {
      this.mPrimaryBankAccount = newPAccount
    }

    public static default():BankAccountList {
        const defBankAccountList = new BankAccountList();
        defBankAccountList.initWithDefault();
        return defBankAccountList
      }

    public initWithDefault() {
        this.mTotalItems = 0
        this.mBankAccounts = []
        this.mPrimaryBankAccount = undefined
    }

    public init(itemsResult: any) {
        //resp.data.bankAccounts.data
        let records = (itemsResult.data && Array.isArray(itemsResult.data)) ? itemsResult.data : []
        this.mTotalItems = records.length

        let finalBankAccount: BankAccount[] = []
        const newAccounts = BankAccount.initWithList(records)
        finalBankAccount = finalBankAccount.concat(newAccounts)
        this.mBankAccounts = finalBankAccount

        this.mPrimaryBankAccount = undefined
        const result = this.mBankAccounts.filter(obj => obj.isPrimary == true);
        if(result && result.length > 0) {
            this.mPrimaryBankAccount = result[0]
        }
    }

    public updateBankAccountObject(newBankAccount: BankAccount): BankAccountList {
        const bList = { ...this }
        if (newBankAccount) {

          // Unselect previous primary
          this.mBankAccounts.forEach(bk => {
            bk.setPrimaryAccount(false)
          });

          // Mark Primary
          const bankAccountFound = this.mBankAccounts.find((bk) => bk.bankAccountId === newBankAccount.bankAccountId)
          if (bankAccountFound) {
            const indexToBeUpdated = this.mBankAccounts.indexOf(bankAccountFound)
            if (indexToBeUpdated !== -1) {
              newBankAccount.setPrimaryAccount(true)
              this.mBankAccounts[indexToBeUpdated] = newBankAccount
            }
          }
        }
        const newList = Object.assign(new BankAccountList(), bList)
        newList.setPrimaryAccount(newBankAccount)
        console.log(JSON.stringify(newList))
        return newList
      }
}
