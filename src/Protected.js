import { Navigate } from "react-router-dom";
import AppRoutes from "./routes";
import WalletUserManager from "./core/utils/WalletUserManager";
const Protected = ({ isLoggedIn, path, children }) => {
    if(path === AppRoutes.ROOT || path === AppRoutes.OTP) {
        if (isLoggedIn) {
            return <Navigate to={AppRoutes.WALLET} replace />;
        }
        return children;
    }
    if (!isLoggedIn) {
        return <Navigate to="/" replace />;
    }
    if((AppRoutes.isDealsRoute(path) || AppRoutes.isBadgesRoute(path))) {
        // If wallet not setup, redirect to wallet home screen.
        if(!WalletUserManager.shared().walletUser) {
            return <Navigate to="/" replace />;
        }
        if(WalletUserManager.shared().isCreateWalletPending()) {
            return <Navigate to={AppRoutes.WALLET} replace />;
        }
    }
    return children;
};
export default Protected;