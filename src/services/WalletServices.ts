import WebServiceUtils from "../core/webservice/WebServiceUtils"
import Strings from "../core/utils/Strings"
import { ApiError } from "../core/webservice/ApiError"
import WalletUser, {
  IUpdateMerchantWalletUser,
} from "../core/models/WalletUser"
import WalletUserManager from "../core/utils/WalletUserManager"
import TextUtils from "../core/utils/TextUtils"
import DrupalBrandUser from '../core/models/DrupalBrandUser';
import DrupalLoginService from "./DrupalLoginService"
import { PaginationFilters } from "../core/models/Filters"
import RecentTransferList from '../core/models/RecentTransferList';
import dayjs from "dayjs"
import DateUtils from "../core/utils/DateUtils"
import BankAccountList from "../core/models/BankAccountList"
import ApisNames from './ApiNames';

export default class WalletServices {
  private static fileApiUrl = process.env.REACT_APP_API_BASE_URL + "/files"

  public static async getYodleeToken() {
    const params = { "query": "mutation{setupNewBankAccount {token,fastLink}}" }

    const config = {
      headers: {
        "Content-Type": "application/json",
      },
    }

    // console.log("config");

    const response = await WebServiceUtils.post(
      params,
      config,
      process.env.REACT_APP_GRAPH_QL_URL
    )

    if (response.success) {
      try {
        if (response.data) {
          return Promise.resolve(response.data)
        }
      } catch (error) {}
    }

    return WebServiceUtils.handleNetworkError(response)
  }

  public static async getUpdatedProfileDetails() {
    const params = {
      "query":
        "query { merchant{id,emailId,balanceTokens,usableBalanceTokens,name, ein,licenseNum,licenseExpiry,cannabisLicense,stateLicense,logoUrl,state,isVirtualWalletUser,bankAccountLinked}}",
    }

    const config = {
      headers: {
        "Content-Type": "application/json",
      },
    }

    // console.log("config");

    const response = await WebServiceUtils.post(
      params,
      config,
      process.env.REACT_APP_GRAPH_QL_URL
    )

    if (response.success) {
      try {
        if (
          response.data &&
          response.data.data &&
          response.data.data.merchant
        ) {
          // SessionManager.shared().updateWalletuserDetails(
          //   response.data.data.merchant
          // )
          WalletUserManager.shared().setWalletUser(
            new WalletUser(response.data.data.merchant)
          )
          return Promise.resolve(response.data)
        } else {
          return Promise.reject(new ApiError(500, Strings.DEFAULT_ERROR_MSG))
        }
      } catch (error) {
        return Promise.reject(new ApiError(500, Strings.DEFAULT_ERROR_MSG))
      }
    }

    return WebServiceUtils.handleNetworkError(response)
  }

  public static async getBankAccountList() {
    const params = {
      "query":
        "query($filter: BankAccountFilter,$sort:BankAccountSorter,$limit: Int!,$offset: Int){bankAccounts(filter: $filter, sort:$sort, limit: $limit,offset: $offset){data{id, accountNumber, routingNumber, accountType,logo,isPrimary,bankName}}}",
      "variables": {
        "offset": 0,
        "limit": 20,
      },
    }

    const config = {
      headers: {
        "Content-Type": "application/json",
      },
    }

    const response = await WebServiceUtils.post(
      params,
      config,
      process.env.REACT_APP_GRAPH_QL_URL
    )

    if (response.success) {
      try {
        if (response.data &&
          response.data.data &&
          response.data.data.bankAccounts &&
          response.data.data.bankAccounts.data &&
          Array.isArray(response.data.data.bankAccounts.data)) {
          const bankAccountList = new BankAccountList()
          bankAccountList.init(response.data.data.bankAccounts)
          return Promise.resolve(bankAccountList)
        } else {
          return Promise.reject(
            new ApiError(500, Strings.DEFAULT_ERROR_MSG)
          );
        }
      } catch (error) {}
    }

    return WebServiceUtils.handleNetworkError(response)
  }

  public static async makeAccountPrimary(bankId: number) {
    const params = {
      "query":
        "mutation($bankAccountId:Int!) {markBankAccountPrimary(bankAccountId:$bankAccountId)}",
      "variables": {
        "bankAccountId": bankId,
      },
    }

    const config = {
      headers: {
        "Content-Type": "application/json",
      },
    }

    const response = await WebServiceUtils.post(
      params,
      config,
      process.env.REACT_APP_GRAPH_QL_URL
    )

    if (response.success) {
      try {
        if (response.data) {
          return Promise.resolve(response.data)
        }
      } catch (error) {}
    }

    return WebServiceUtils.handleNetworkError(response)
  }

  public static async addFundService(amount: number, bankId: number) {
    const params = {
      "query":
        "mutation($amount:Int!,$bankAccountId:Int!) {loadWalletBalance(amount:$amount,bankAccountId:$bankAccountId){id,orderTokenNumber,createdAt,amount,instantCreditAmount, penalty,state,bankDetails{ id,accountNumber},user{balanceTokens,usableBalanceTokens}}}",
      "variables": {
        "amount": amount,
        "bankAccountId": bankId,
      },
    }

    const config = {
      headers: {
        "Content-Type": "application/json",
      },
    }

    const response = await WebServiceUtils.post(
      params,
      config,
      process.env.REACT_APP_GRAPH_QL_URL
    )

    if (response.success) {
      try {
        if (response.data) {
          return Promise.resolve(response)
        }
      } catch (error) {}
    }

    return WebServiceUtils.handleNetworkError(response)
  }

  public static async withDrawnFundService(amount: number, bankId: number) {
    const params = {
      "query":
        "mutation($amount:Int!,$bankAccountId:Int!,$reason:String!) {unloadWalletBalance(amount:$amount,bankAccountId:$bankAccountId,reason:$reason){id,orderTokenNumber,createdAt,amount,state,bankDetails{id,accountNumber},bankOrderTransactions{...on WalletManualWithdrawInfo{serviceType,createdAt,reason}},user{balanceTokens,usableBalanceTokens}}}",
      "variables": {
        "amount": amount,
        "bankAccountId": bankId,
        "reason": "",
      },
    }

    const config = {
      headers: {
        "Content-Type": "application/json",
      },
    }

    const response = await WebServiceUtils.post(
      params,
      config,
      process.env.REACT_APP_GRAPH_QL_URL
    )

    if (response.success) {
      try {
        if (response.data) {
          return Promise.resolve(response)
        }
      } catch (error) {}
    }

    return WebServiceUtils.handleNetworkError(response)
  }

  public static async bankTransferHistory(offSet: number) {
    const params = {
      "query":
        "query($filter: BankOrderFilter, $sort:BankOrderSorter, $limit:Int!, $offset: Int){bankOrders( filter:$filter, sort: $sort, limit: $limit,offset: $offset){total,data{id,orderTokenNumber,state,transactionType,createdAt,amount,attemptNumber,bankDetails{accountNumber,routingNumber,bankName,logo},linkedBankOrder{orderTokenNumber,amount,createdAt}}}}",
      "variables": {
        "sort": {
          "createdAt": "DESC",
        },
        "filter": {
          "createdAt": {
            "gte": "2019-01-01T00:00:00.000Z",
            "lte": "2030-12-31T24:00:00.000Z",
          },
        },
        "limit": 10,
        "offset": offSet,
      },
    }

    const config = {
      headers: {
        "Content-Type": "application/json",
      },
    }

    const response = await WebServiceUtils.post(
      params,
      config,
      process.env.REACT_APP_GRAPH_QL_URL
    )

    if (response.success) {
      try {
        if (response.data) {
          return Promise.resolve(response.data)
        }
      } catch (error) {}
    }

    return WebServiceUtils.handleNetworkError(response)
  }

  public static async walletTransferHistory(paginationFilters: PaginationFilters, currentList: RecentTransferList) {
    
    const endOfTheDay = DateUtils.getEndOfTheDay()

    const params = {
      "query":
        "query($filter: WalletOrderFilter, $sort:WalletOrderSorter, $limit:Int!, $offset: Int){walletOrders(filter:$filter, sort: $sort, limit: $limit,offset: $offset){total,data{id,state,createdAt,totalAmount,walletOrderType,sourceUser{id,firstName,lastName,name,logoUrl,isMasterUser},targetUser{id,firstName,lastName,name,logoUrl,isMasterUser}}}}",
      "variables": {
        "sort": {
          "createdAt": "DESC",
        },
        "filter": {
          "createdAt": {
            "gte": "2016-11-09T00:00:00.000Z",
            "lte": endOfTheDay,
          },
          "state": {
            "os": [
              "COMPLETED",
              "SETTLED",
              "PROCESSING_CASHBACK",
              "ORDER_CONFIRMED",
              "FAILED",
            ],
          },
        },
        "limit": paginationFilters.limit,
        "offset": paginationFilters.offset,
      },
    }

    const config = {
      headers: {
        "Content-Type": "application/json",
      },
    }

    const response = await WebServiceUtils.post(
      params,
      config,
      process.env.REACT_APP_GRAPH_QL_URL
    )

    if (response.success) {
      try {
        if (response.data && 
          response.data.data && 
          response.data.data.walletOrders &&
          response.data.data.walletOrders.data &&
          Array.isArray(response.data.data.walletOrders.data)) {
          const rtList = RecentTransferList.initWithResult(response.data.data.walletOrders,currentList,paginationFilters)
          return Promise.resolve(rtList)
        } else {

        }
      } catch (error) {}
    }

    return WebServiceUtils.handleNetworkError(response)
  }

  /**
   * Upload file.
   * @returns {string} - file id of uploaded document
   */
  public static async uploadFile(file: any) {
    var fileName = file.name
    var allowedExtensions =
      /(\.jpeg|\.jpg|\.JPG|\.JPEG|\.gif|\.GIF|\.png|\.PNG|\.ico|\.ICO)$/
    if (fileName != "" && !allowedExtensions.exec(fileName)) {
      return Promise.reject(new ApiError(400, Strings.INVALID_FILE_ERROR))
    }

    // await WebServiceUtils.validatePartnerAuthToken();
    const response = await WebServiceUtils.multipartPostScala(
      file,
      WalletServices.fileApiUrl
    )

    if (
      response.success &&
      response.data &&
      Array.isArray(response.data) &&
      response.data.length > 0
    ) {
      try {
        const fileObj = response.data[0]
        const fileId = fileObj.file
        return Promise.resolve(fileId)
      } catch (error) {}
    }
    return WebServiceUtils.handleNetworkError(response)
  }

  public static async updateMerchantProfile(
    merchantUser: IUpdateMerchantWalletUser
  ) {
    const params = `{
      "query": "mutation($In: MerchantUpdate!) {updateMerchant(in:$In) {id,emailId,balanceTokens,usableBalanceTokens,name,ein,licenseNum,licenseExpiry,cannabisLicense,stateLicense,logoUrl,isVirtualWalletUser,bankAccountLinked,state,businessType,logoUrl}}",
      "variables": {
        "In": ${JSON.stringify(merchantUser)}
      }
    }`.replace(/\s+/g, " ")

    const config = {
      headers: {
        "Content-Type": "application/json",
      },
    }

    const response = await WebServiceUtils.post(
      params,
      config,
      process.env.REACT_APP_GRAPH_QL_URL
    )

    if (response.success) {
      try {
        if (
          response.data &&
          response.data.data &&
          response.data.data.updateMerchant
        ) {
          const wallerUserJson = response.data.data.updateMerchant
          let merchantWalletUser = new WalletUser(wallerUserJson)
          WalletUserManager.shared().setWalletUser(merchantWalletUser)
          // SessionManager.shared().updateWalletuserDetails(wallerUserJson)
          return Promise.resolve(merchantWalletUser)
        } else {
          return Promise.reject(new ApiError(500, Strings.DEFAULT_ERROR_MSG))
        }
      } catch (error) {
        return Promise.reject(new ApiError(500, Strings.DEFAULT_ERROR_MSG))
      }
    }

    return WebServiceUtils.handleNetworkError(response)
  }

  public static async getQRCode() {

    const config = {
      headers: {
        "Content-Type": "application/json",
      },
    }

    const postBody = {
      "query": "query { userQR{qrCode}}"
    }

    const response = await WebServiceUtils.post(
      postBody,
      config,
      process.env.REACT_APP_GRAPH_QL_URL
    )

    if (response.success) {
      try {
        if (response.data && 
            response.data.data) {
          if(response.data.data.userQR && 
            response.data.data.userQR.qrCode && 
            !TextUtils.isEmpty(response.data.data.userQR.qrCode)) {
              return Promise.resolve(response.data.data.userQR.qrCode)
          } else {
            return Promise.resolve('')
          }
        } else {
          return Promise.reject(new ApiError(500, Strings.DEFAULT_ERROR_MSG))
        }
      } catch (error) {
        return Promise.reject(new ApiError(500, Strings.DEFAULT_ERROR_MSG))
      }
    }

    return WebServiceUtils.handleNetworkError(response)
  }

  public static async createQRCode(qrCode: string) {

    const postBody = {
      "query": "mutation($In:QRCodeCreate!) {createQRCode(in:$In) {qrCode}}",
      "variables": {
        "In": {
          "qrCode": qrCode
        }
      }
    }

    const config = {
      headers: {
        "Content-Type": "application/json",
      },
    }

    const response = await WebServiceUtils.post(
      postBody,
      config,
      process.env.REACT_APP_GRAPH_QL_URL
    )

    if (response.success) {
      try {
        if (response.data && 
          response.data.data &&
          response.data.data.createQRCode &&
          response.data.data.createQRCode.qrCode &&
          !TextUtils.isEmpty(response.data.data.createQRCode.qrCode)) {
          return Promise.resolve(response.data.data.createQRCode.qrCode)
        } else {
          return Promise.reject(new ApiError(500, Strings.DEFAULT_ERROR_MSG))
        }
      } catch (error) {
        return Promise.reject(new ApiError(500, Strings.DEFAULT_ERROR_MSG))
      }
    }
    return WebServiceUtils.handleNetworkError(response)
  }

  public static async checkAndCreateQr() {
    return new Promise((resolve,reject) => {
      const userID = WalletUserManager.shared().walletUser ? WalletUserManager.shared().walletUser.getUserId : undefined
      if(!userID) {
        WalletUserManager.shared().setQrCode(undefined)
        reject(new ApiError(500, 'UserID is not available'))
        return;
      }
      this.getQRCode()
      .then((qrCode) => {
        if(TextUtils.isEmpty(qrCode)) {
          this.createQRCode(`${userID}`)
          .then((createdQrCode) => {
            WalletUserManager.shared().setQrCode(createdQrCode)
            resolve(createdQrCode)
          })
          .catch((apiErrorB: ApiError) => {
            WalletUserManager.shared().setQrCode(undefined)
            reject(apiErrorB)
          })
        } else {
          WalletUserManager.shared().setQrCode(qrCode)
          resolve(qrCode)
        }
      })
      .catch((apiError: ApiError) => {
        WalletUserManager.shared().setQrCode(undefined)
        reject(apiError)
      })
    })
  }

  public static async updateBusinessNameOrLogoUrl(){
    return new Promise((resolve,reject) => {
      DrupalLoginService.getBrandUserProfile()
        .then((drupalBrandUser: DrupalBrandUser) => {
          let updateMObject: IUpdateMerchantWalletUser = {
            id: WalletUserManager.shared().walletUser.getUserId,
            name: drupalBrandUser.businessName,
            logoUrl: drupalBrandUser.profilePicture ? drupalBrandUser.profilePicture : null,
          }
          this.updateMerchantProfile(updateMObject)
          .then((result) => {
            console.log(JSON.stringify(result))
            resolve(result)
          })
          .catch((apiError: ApiError) => {
            reject(apiError)
          })
        })
        .catch((apiError: ApiError) => {
          reject(apiError)
        })
    })   
  }

  public static async createVirtualWallet() {
    const config = {
      headers: {
        "Content-Type": "application/json",
      },
    }

    const postBody = {
      "query": "mutation{createVirtualWallet{id,isVirtualWalletUser}}"
    }

    const response = await WebServiceUtils.post(
      postBody,
      config,
      process.env.REACT_APP_GRAPH_QL_URL
    )

    if (response.success) {
      try {
        if (response.data && 
            response.data.data &&
            response.data.data.createVirtualWallet && 
            response.data.data.createVirtualWallet.isVirtualWalletUser) {
            return Promise.resolve(response.data.data.createVirtualWallet.isVirtualWalletUser)
        } else {
          return Promise.reject(new ApiError(500, Strings.DEFAULT_ERROR_MSG))
        }
      } catch (error) {
        return Promise.reject(new ApiError(500, Strings.DEFAULT_ERROR_MSG))
      }
    }

    return WebServiceUtils.handleNetworkError(response)
  }

  public static async requestMoneyTransferEmail(postBody: any) {
    const config = {
        headers: {
          'Content-Type': 'application/json',
          'accept': 'application/json'
        }
    }

    const response = await WebServiceUtils.post(
        postBody,
        config,
        process.env.REACT_APP_PRODUCT_BASE_URL + '/' + ApisNames.REQUEST_MONEY_EMAIL
    );

    if (response.success) {
      const httpStatus = (response.response && response.response.status) ? response.response.status : 500;
      try {
        if (
          response.data && httpStatus === 200
        ) {
          return Promise.resolve(true);
        } else {
            return Promise.reject(
                new ApiError(500, Strings.DEFAULT_ERROR_MSG)
            );
        }
      } catch (error) { 
          return Promise.reject(error);
      }
    }
    return WebServiceUtils.handleNetworkError(response);
}
}
