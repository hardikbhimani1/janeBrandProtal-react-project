import SessionManager from '../../auth/SessionManager';
import DrupalBrandUser from '../models/DrupalBrandUser';
import WalletUser from '../models/WalletUser';
import TextUtils from './TextUtils';

export default class BrandUserManager {
  
  public static shared(): BrandUserManager {
    if (!BrandUserManager.sBrandUserManager) {
        BrandUserManager.sBrandUserManager = new BrandUserManager();
    }
    return BrandUserManager.sBrandUserManager;
  }

  private static sBrandUserManager: BrandUserManager | null;
  
  private constructor() { }

  public init() {
    
  }

  // get drupal brand user
  private mUser: DrupalBrandUser | undefined | null;
  public get user() {
    return this.mUser;
  }

  // set drupal brand user
  public setUser(dUser: DrupalBrandUser | undefined) {
    this.mUser = dUser
  }

  // update drupal brand user
  public updateUser(updatedUser: DrupalBrandUser) {
    this.setUser(updatedUser)
  }

  // reset drupal brand user
  public resetUser() {
    this.setUser(undefined)
  }

  public doLogout() {
    this.resetUser()
    SessionManager.shared().clearSession()
    BrandUserManager.sBrandUserManager = undefined
  }
}
