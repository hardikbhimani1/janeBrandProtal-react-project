import { NavigationParams, NavigationProps, NavigationState, NavStateSetup } from './Navigation.types';
import BrandUserManager from './core/utils/BrandUserManager';
import AppRoutes from "./routes"
import WalletUserManager from './core/utils/WalletUserManager';
import SessionManager from './auth/SessionManager';
import WalletServices from './services/WalletServices';
import { ApiError } from './core/webservice/ApiError';
export default class Navigation {
  /* navigate to home page */
  public static toHome(router: NavigationProps) {
    const { navigate } = router
    navigate({
      pathname: AppRoutes.ROOT,
    })
  }

  public static logOut(router: NavigationProps) {
    const { navigate } = router
    navigate(AppRoutes.ROOT, { replace: true })
  }

  public static forceLogout() {
    BrandUserManager.shared().resetUser()
    WalletUserManager.shared().resetWalletUser()
    SessionManager.shared().clearSession()
    window.location.reload();
  }

  /* navigate back to page */
  public static back(router: NavigationProps) {
    const { navigate } = router
    navigate(-1)
  }

  public static refreshPage(router: NavigationProps) {
    const { navigate } = router
    navigate(0)
  }

  /* navigate to otp page */
  public static toOtp(router: NavigationProps, params: any) {
    const { navigate } = router
    navigate(
      {
        pathname: AppRoutes.OTP,
      },
      { state: params }
    )
  }

  /* navigate to login page */
  public static toLogin(router: NavigationProps) {
    const { navigate } = router;
    navigate(AppRoutes.ROOT, { replace: true });
  }

  /* navigate to view report page*/
  public static toSetup(router: NavigationProps, params: NavStateSetup) {
    const { navigate } = router;
      navigate({
        pathname: AppRoutes.SETUP,
      },
        { state: params }
      );
  }

  /* navigate to add new account page */
  public static toAddNewAccount(router: NavigationProps, addNewAcc: boolean) {
    const { navigate } = router
    navigate({
      pathname: AppRoutes.NEW_BANK_ACCOUNT
    },
      { state: addNewAcc }
    )
  }

  /* navigate to wallet page */
  public static toWalletAfterAuthentication(router: NavigationProps, toBeReplaced: boolean) {
    const { navigate } = router
    navigate(AppRoutes.WALLET, { replace: toBeReplaced });

    setTimeout(() => {
      WalletServices.updateBusinessNameOrLogoUrl()
      .then((scalaBrandUser) => {})
      .catch((apError: ApiError) => {})
    }, 2000)
  }

  /* navigate to wallet page */
  public static toWallet(router: NavigationProps, toBeReplaced: boolean) {
    console.log('toWallet navigate')
    const { navigate } = router
    console.log('navigate =>'+navigate)
    navigate(AppRoutes.WALLET, { replace: toBeReplaced });
  }

  /* navigate to deals wallet page */
  public static toDeals(router: NavigationProps) {
    const { navigate } = router
    navigate({
      pathname: AppRoutes.DEALS,
    })
  }

  /* navigate to create deal page */
  public static toCreateDeal(router: NavigationProps) {
    const { navigate } = router
    navigate({
      pathname: AppRoutes.CREATE_DEAL,
    })
  }

  /* navigate to create deal page */
  public static toUpdateDeal(params: NavigationParams) {
    const { navigate } = params.router
    let path = AppRoutes.UPDATE_DEAL.replace(":id", params.id.toString())
    navigate(path, { replace: params.toBeReplaced, state: {} });
  }

  /*public static toUpdateDeal(router: NavigationProps, params: any) {
    const { navigate } = router
    navigate(
      {
        pathname: AppRoutes.UPDATE_DEAL,
      },
      { state: params }
    )
  }*/

  /* BADGES */

  /* navigate to badges wallet page */
  public static toBadges(params: NavigationParams) {
    const { navigate } = params.router
    navigate(AppRoutes.BADGES, { replace: params.toBeReplaced });
  }

  public static goBackToBadges(params: NavigationParams) {
    console.log('goBackToBadges =>-7')
    const { navigate } = params.router
    navigate(-7);
  }

  public static toNewBadge(params: NavigationParams) {
    const { navigate } = params.router
    const path = AppRoutes.NEW_BADGE
    navigate(path, { replace: params.toBeReplaced, state: { stepId: params.stepId.toString() } });
  }

  public static toEditBadge(params: NavigationParams) {
    const { navigate } = params.router
    let path = AppRoutes.EDIT_BADGE.replace(":id", params.id.toString())
    navigate(path, { replace: params.toBeReplaced, state: { stepId: params.stepId.toString() } });
  }

  public static toCreateBadgeImage(params: NavigationParams) {
    const { navigate } = params.router
    const path = AppRoutes.CREATE_BADGE_IMAGE
    navigate(path, { replace: params.toBeReplaced, state: {} });
  }
}
