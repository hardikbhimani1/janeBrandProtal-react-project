import WebServiceUtils from "../core/webservice/WebServiceUtils";
import AccountDetail, {FastLinkData} from "../core/models/BankAccount";

export default class BankService {

    public static async getBankAccountsList() {
        const response = await WebServiceUtils.post(
          this.getBankAccountsListRequestBody(0,100));
    
        if (response.success) {
          try {
            if (response.data && response.data.data && response.data.data.customerBankAccounts && response.data.data.customerBankAccounts.data &&
                Array.isArray(response.data.data.customerBankAccounts.data)) {
                const bankAccountListing: AccountDetail[] = [];
                let bankAccountJson;
                let bankAccountItem: AccountDetail;
                let primaryBankAccountItem;
                for (bankAccountJson of response.data.data.customerBankAccounts.data) {
                    bankAccountItem = new AccountDetail(bankAccountJson);
                    if(bankAccountItem.isPrimary && !primaryBankAccountItem) {
                      primaryBankAccountItem = bankAccountItem
                    } else {
                      bankAccountListing.push(bankAccountItem);
                    }
                }
                let finalAccountListing: AccountDetail[] = [];
                if(primaryBankAccountItem) {
                  finalAccountListing.push(primaryBankAccountItem)
                }
                finalAccountListing = finalAccountListing.concat(bankAccountListing)
                return Promise.resolve(finalAccountListing);
            }
          } catch (error) {}
        }
        return WebServiceUtils.handleNetworkError(response);
      }

      public static async getFastLinkDetails() {
        const response = await WebServiceUtils.post(
          this.getFastLinkDetailsRequestBody());
    
        if (response.success) {
          try {
            if (response.data && response.data.data && response.data.data.setupNewBankAccount && 
                response.data.data.setupNewBankAccount.token && 
                response.data.data.setupNewBankAccount.fastLink) {
                let fastLinkData : FastLinkData  = response.data.data.setupNewBankAccount;
                return Promise.resolve(fastLinkData);
            }
          } catch (error) {}
        }
        return WebServiceUtils.handleNetworkError(response);
      }
    
      public static async verifyBankAccount(
        providerAccountId: string,
        accountIds: Array<string>,
    ) {
        const response = await WebServiceUtils.post(
          this.verifyBankAccountRequestBody(providerAccountId,accountIds));
    
        if (response.success) {
          try {
            if (response.data && response.data.data && response.data.data.verifyBankAccount) {
              return Promise.resolve(true);
            }
          } catch (error) {}
        }
        return WebServiceUtils.handleNetworkError(response);
      }

      public static async saveBankAccount(
        customerId: number,
        bankAccountId: number,
    ) {
        const response = await WebServiceUtils.post(
          this.saveBankAccountRequestBody(customerId,bankAccountId));
    
        if (response.success) {
          try {
            if (response.data && response.data.data && response.data.data.saveDistancePayBankAccount) {
                return Promise.resolve(response.data.data.saveDistancePayBankAccount);
            }
          } catch (error) {}
        }
        return WebServiceUtils.handleNetworkError(response);
      }

      private static getBankAccountsListRequestBody(
        offset: number,
        limit: number,
      ): any {
        return `{
          "query": "query($filter: BankAccountFilter,$sort:BankAccountSorter,$limit: Int!,$offset: Int){customerBankAccounts(filter: $filter, sort:$sort, limit: $limit,offset: $offset){data{id, accountNumber, routingNumber, accountType,logo,isPrimary}}}",
          "variables": {
            "offset": ${offset},
		        "limit": ${limit}
          }
        }`;
      }

      private static getFastLinkDetailsRequestBody(): any {
        return `{
          "query": "mutation{setupNewBankAccount {token,fastLink}}"
        }`;
      }

      private static verifyBankAccountRequestBody(
        providerAccountId: string,
        accountIds: Array<string>,
      ): any {
        let d = {"providerAccountId":providerAccountId,"accountIds":accountIds}
        let jsonRequestBody = `{
          "query": "mutation($providerAccountId:String!,$accountIds:[String!]!) {verifyBankAccount(providerAccountId:$providerAccountId,accountIds:$accountIds) }",
          "variables": ${JSON.stringify(d)}
        }`
        return jsonRequestBody;
      }

      private static saveBankAccountRequestBody(
        customerId: number,
        bankAccountId: number,
      ): any {
        return `{
          "query": "mutation($customerId:Int!,$bankAccountId:Int!) {saveDistancePayBankAccount(customerId:$customerId,bankAccountId:$bankAccountId)}",
          "variables": {
              "customerId":${customerId},
              "bankAccountId": ${bankAccountId}
          }
      }`;
      }

      public static async makeBankAccountPrimary(accountId: number) {
        const response = await WebServiceUtils.post(
          this.makeBankAccountPrimaryRequestBody(accountId)
        );
    
        if (
          response.success &&
          response.data &&
          response.data.data &&
          response.data.data.markBankAccountPrimary
        ) {
          try {
            return Promise.resolve(response.data.data.markBankAccountPrimary);
          } catch (error) { }
        }
    
        if (process.env.REACT_APP_DEBUG_MODE_ENABLED) {
          return Promise.resolve(true);
        }
        return WebServiceUtils.handleNetworkError(response);
      }
    
      private static makeBankAccountPrimaryRequestBody(bankAccountId: number): any {
        return `{
          "query": "mutation($bankAccountId:Int!) {markBankAccountPrimary(bankAccountId:$bankAccountId)}",
          "variables": {
              "bankAccountId":${bankAccountId}
          }
        }`.replace(/\s+/g, "");
      }


}