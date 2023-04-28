import TextUtils from "../core/utils/TextUtils";
import LocalStorageUtils from "../core/utils/LocalStorageUtils";
import Strings from "../core/utils/Strings";
import WalletUser from "../core/models/WalletUser";
import DrupalBrandUser from '../core/models/DrupalBrandUser';


export default class SessionManager {

  private ACCESS_TOKEN = "pAccessToken"; // scala accessToken
  private REFRESH_TOKEN = "pRefreshToken"; // scala refreshToken
  private DRUPAL_USER_TOKEN = "pUserToken"; // drupal x-csrf-token
  private DRUPAL_USER_SESSION = "pUserSession"; // drupal cookie
  private DRUPAL_USER_ID = "pUserId"; // drupal userId

  public static shared(): SessionManager {
    if (!SessionManager.sSessionManager) {
      SessionManager.sSessionManager = new SessionManager();
    }
    return SessionManager.sSessionManager;
  }

  private static sSessionManager: SessionManager | null;

  // Backend access token
  private mAccessToken: string | undefined;
  public get accessToken(): string | undefined {
    if (this.mAccessToken) {
      return this.mAccessToken;
    } else {
      const sessionAuthToken = LocalStorageUtils.getItem(this.ACCESS_TOKEN);
      if (sessionAuthToken) {
        return (this.mAccessToken = sessionAuthToken);
      }
      return undefined;
    }
  }

  // Backend refresh token
  private mRefreshToken: string | undefined;
  public get refreshToken(): string | undefined {
    if (this.mRefreshToken) {
      return this.mRefreshToken;
    } else {
      const sessionAuthToken = LocalStorageUtils.getItem(this.REFRESH_TOKEN);
      if (sessionAuthToken) {
        return (this.mRefreshToken = sessionAuthToken);
      }
      return undefined;
    }
  }

  // Drupal User Token
  private mDrupalUserToken: string | undefined;
  public get drupalUserToken(): string | undefined {
    if (this.mDrupalUserToken) {
      return this.mDrupalUserToken;
    } else {
      const sessionAuthToken = LocalStorageUtils.getItem(this.DRUPAL_USER_TOKEN);
      if (sessionAuthToken) {
        return (this.mDrupalUserToken = sessionAuthToken);
      }
      return undefined;
    }
  }

  // Drupal Session
  private mDrupalUserSession: string | undefined;
  public get drupalUserSession(): string | undefined {
    if (this.mDrupalUserSession) {
      return this.mDrupalUserSession;
    } else {
      const sessionInfo = LocalStorageUtils.getItem(this.DRUPAL_USER_SESSION);
      if (sessionInfo) {
        return (this.mDrupalUserSession = sessionInfo);
      }
      return undefined;
    }
  }

  // Drupal User ID
  private mDrupalUserId: string | undefined;
  public get drupalUserId(): string | undefined {
    if (this.mDrupalUserId) {
      return this.mDrupalUserId;
    } else {
      const uid = LocalStorageUtils.getItem(this.DRUPAL_USER_ID);
      if (uid) {
        return (this.mDrupalUserId = uid);
      }
      return undefined;
    }
  }

  private constructor() { }

  public init() {
    this.mAccessToken = undefined;
    this.mRefreshToken = undefined;
  }

  public saveWalletDetails(loginResponse: any) {
    this.clearSession();
    if (!loginResponse) return;
    let accessToken = loginResponse.accessToken;
    let refreshToken = loginResponse.refreshToken;
    if (accessToken && !TextUtils.isEmpty(accessToken) && refreshToken && !TextUtils.isEmpty(refreshToken)) {
      this.mAccessToken = accessToken;
      this.mRefreshToken = refreshToken;
      LocalStorageUtils.storeItem(this.ACCESS_TOKEN, accessToken);
      LocalStorageUtils.storeItem(this.REFRESH_TOKEN, refreshToken);
    } else {
      this.mAccessToken = undefined;
      this.mRefreshToken = undefined;
      localStorage.removeItem(this.ACCESS_TOKEN);
      localStorage.removeItem(this.REFRESH_TOKEN);
    }
  }

  public saveRefreshTokenDetails(loginResponse: any) {
    if (!loginResponse) return;
    let accessToken = loginResponse.accessToken;
    if (accessToken && !TextUtils.isEmpty(accessToken)) {
      this.mAccessToken = accessToken;
      LocalStorageUtils.storeItem(this.ACCESS_TOKEN, accessToken);
    } else {
      this.mAccessToken = undefined;
      localStorage.removeItem(this.ACCESS_TOKEN);
    }
  }

  // save drupal user details
  public saveDrupalBrandUser(brandUser: DrupalBrandUser) {
    if(brandUser) {
      if (brandUser.tokenId && !TextUtils.isEmpty(brandUser.tokenId)) {
        this.mDrupalUserToken = brandUser.tokenId
        LocalStorageUtils.storeItem(this.DRUPAL_USER_TOKEN, brandUser.tokenId);
      } else {
        localStorage.removeItem(this.DRUPAL_USER_TOKEN);
      }

      if (brandUser.sessionId && !TextUtils.isEmpty(brandUser.sessionId) && brandUser.sessionName && !TextUtils.isEmpty(brandUser.sessionName)) {
        const sessionInfo = brandUser.sessionName + "=" + brandUser.sessionId
        this.mDrupalUserSession = sessionInfo
        LocalStorageUtils.storeItem(this.DRUPAL_USER_SESSION, sessionInfo);
      } else {
        localStorage.removeItem(this.DRUPAL_USER_SESSION);
      }

      if (brandUser.userId && !TextUtils.isEmpty(brandUser.userId)) {
        this.mDrupalUserId = brandUser.userId
        LocalStorageUtils.storeItem(this.DRUPAL_USER_ID, brandUser.userId);
      } else {
        localStorage.removeItem(this.DRUPAL_USER_ID);
      }
    } else {
      localStorage.removeItem(this.DRUPAL_USER_TOKEN);
      localStorage.removeItem(this.DRUPAL_USER_SESSION);
      localStorage.removeItem(this.DRUPAL_USER_ID);
    }
  }

  public isLoggedIn(): boolean {
    if(this.isTokenAvailable() && this.isDrupalTokenAvailable()) {
      return true
    }
    return false
  }

  public isTokenAvailable(): boolean {
    const authToken = this.accessToken;
    return authToken && !TextUtils.isEmpty(authToken) ? true : false;
  }

  public isDrupalTokenAvailable(): boolean {
    const authToken = this.drupalUserToken;
    return authToken && !TextUtils.isEmpty(authToken) ? true : false;
  }

  /* Clear Session */
  public clearSession() {
    if (LocalStorageUtils.localStorageAvailable()) {
      localStorage.removeItem(this.ACCESS_TOKEN);
      localStorage.removeItem(this.REFRESH_TOKEN);
      localStorage.removeItem(this.DRUPAL_USER_TOKEN);
      localStorage.removeItem(this.DRUPAL_USER_SESSION);
      localStorage.removeItem(this.DRUPAL_USER_ID);
    }
    this.mAccessToken = undefined;
    this.mRefreshToken = undefined;
    this.mDrupalUserToken = undefined;
    this.mDrupalUserSession = undefined;
    this.mDrupalUserId = undefined;
    SessionManager.sSessionManager = null;
  }
}
