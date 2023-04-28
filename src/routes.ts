import { matchRoutes } from "react-router-dom"
import { NavigationProps } from "./Navigation.types";
export default class AppRoutes {

    public static readonly ROOT = "/";
    public static readonly OTP = "/otp";
    public static readonly NEW_BANK_ACCOUNT = "/wallet/add-new-bank-account";
    public static readonly WALLET = "/wallet";
    public static readonly SETUP = "/setup";
    public static readonly DEALS = "/deals";
    public static readonly CREATE_DEAL = "/deals/add";
    public static readonly UPDATE_DEAL = "/deals/:id/edit";
    public static readonly BADGES = "/badges";
    public static readonly NEW_BADGE = "/badges/add";
    public static readonly EDIT_BADGE = "/badges/:id/edit";
    public static readonly CREATE_BADGE_IMAGE = "/badges/create-badge-image";

    private constructor() { }

    private static routes: any[] = [
        {path: AppRoutes.ROOT, strict: true, exact: true},
        {path: AppRoutes.OTP, strict: true, exact: true},
        {path: AppRoutes.WALLET, strict: true, exact: true},
        {path: AppRoutes.NEW_BANK_ACCOUNT, strict: true, exact: true},
        {path: AppRoutes.SETUP, strict: true, exact: true},
        {path: AppRoutes.DEALS, strict: true, exact: true},
        {path: AppRoutes.CREATE_DEAL, strict: true, exact: true},
        {path: AppRoutes.UPDATE_DEAL, strict: true, exact: true},
        {path: AppRoutes.BADGES, strict: true, exact: true},
        {path: AppRoutes.NEW_BADGE, strict: true, exact: true},
        {path: AppRoutes.EDIT_BADGE, strict: true, exact: true},
        {path: AppRoutes.CREATE_BADGE_IMAGE, strict: true, exact: true},
      ]
    
      public static matchRoute(routes: any[], location: any) {
        const matchedRoutes = matchRoutes(routes, location.pathname)
        if (!Array.isArray(matchedRoutes) || matchedRoutes.length === 0) {
          return false
        }
        return true
      }
    
      public static isRouteMatched(location: any) {
        let isRouteValid = this.matchRoute(AppRoutes.routes,location)
        return isRouteValid
      }
    
      public static matchedRoutes(pathname: any) {
        const matchedRoutesItems = matchRoutes(AppRoutes.routes, pathname)
        if (!Array.isArray(matchedRoutesItems) || matchedRoutesItems.length === 0) {
          return undefined
        }
        return matchedRoutesItems;
      }

      public static getCurrentPath(router: NavigationProps) {
        let path = '';
        const pathName = router.location.pathname
        const match = AppRoutes.matchedRoutes(pathName)
        if (match) {
            let route = match[0]
            path = route.route.path
        }
        return path
      }

      public static isWalletRoute(path: string) {
        if([AppRoutes.WALLET,AppRoutes.NEW_BANK_ACCOUNT].includes(path)) {
          return true
        }
        return false
      }

      public static isDealsRoute(path: string) {
        if([AppRoutes.DEALS,AppRoutes.CREATE_DEAL,AppRoutes.UPDATE_DEAL].includes(path)) {
          return true
        }
        return false
      }

      public static isBadgesRoute(path: string) {
        if([AppRoutes.BADGES,AppRoutes.NEW_BADGE,AppRoutes.EDIT_BADGE,AppRoutes.CREATE_BADGE_IMAGE].includes(path)) {
          return true
        }
        return false
      }

      public static isSetupRoute(path: string) {
        if([AppRoutes.SETUP].includes(path)) {
          return true
        }
        return false
      }
}