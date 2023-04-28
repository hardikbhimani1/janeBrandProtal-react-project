import SessionManager from '../../auth/SessionManager';
import WalletUser from '../models/WalletUser';
import TextUtils from './TextUtils';

export default class WalletUserManager {
  
  public static shared(): WalletUserManager {
    if (!WalletUserManager.sWalletUserManager) {
        WalletUserManager.sWalletUserManager = new WalletUserManager();
    }
    return WalletUserManager.sWalletUserManager;
  }

  private static sWalletUserManager: WalletUserManager | null;
  
  private constructor() { }

  public init() {
    
  }

  // get wallet user
  private mWalletUser: WalletUser | undefined | null;
  public get walletUser() {
    return this.mWalletUser;
  }

  // set wallet user
  public setWalletUser(walletUser: WalletUser | undefined) {
    this.mWalletUser = walletUser
  }

  // update wallet user
  public updateWalletUser(updatedWalletUser: WalletUser) {
    this.setWalletUser(updatedWalletUser)
  }

  // reset wallet user
  public resetWalletUser() {
    this.setWalletUser(undefined)
  }

  // get wallet user qr code
  private mQrCode: string | undefined | null;
  public get qrCode() {
    return this.mQrCode;
  }

  // set wallet user qr code
  public setQrCode(sQrCode: string | undefined | null) {
    this.mQrCode = sQrCode
  }

  // reset qr code
  public resetQrCode() {
    this.setQrCode(undefined)
  }

  public doLogout() {
    this.resetWalletUser()
    this.resetQrCode()
    SessionManager.shared().clearSession()
    WalletUserManager.sWalletUserManager = undefined
  }

  public isCreateWalletPending() {
    const isPending = (!this.walletUser.getIsVirtualWalletUser && !this.walletUser.getIsBankAccountLinked) ? true : false
    return isPending
  }
}
