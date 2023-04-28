import { Box } from "@mui/system";
import { Link, useLocation } from "react-router-dom";
import { Wallet, Deal, Setup, Badge} from "./icon";
import "./sideNavigation.scss";
import withRouter from "../../../withRouter";
import { NavigationProps } from "../../../Navigation.types";
import AppRoutes from '../../../routes';
import Strings from "../../../core/utils/Strings";
import WalletUserManager from '../../../core/utils/WalletUserManager';

interface IProps {
    router: NavigationProps
}

function Sidebar(props: IProps) {
    if(!WalletUserManager.shared().walletUser) return null
    const path = AppRoutes.getCurrentPath(props.router);
    const isDealorBrandEditable = (WalletUserManager.shared().isCreateWalletPending()) ? false : true
    return (
        <Box className="sideNavigation" sx={{
            width: "270px", height: "calc(100vh - 100px)", padding: "31px 40px 20px 17px", background: "#fff",
            borderRight: "1px solid #CDCDCD", position: "fixed", left: "0px", top: "100px", bottom: "0px"
        }}>
            <Link to={AppRoutes.WALLET} className={AppRoutes.isWalletRoute(path) ? 'active' : 'notActive'}>
                <img src={Wallet} />
                {Strings.MENU_ITEM_WALLET}
            </Link>
            <Link to={AppRoutes.DEALS} className={!isDealorBrandEditable ? 'disabled-link' : AppRoutes.isDealsRoute(path) ? 'active' : 'notActive'}>
                <img src={Deal} />
                {Strings.MENU_ITEM_DEALS}
            </Link>
            <Link to={AppRoutes.BADGES} className={!isDealorBrandEditable ? 'disabled-link' : AppRoutes.isBadgesRoute(path) ? 'active' : 'notActive'}>
                <img className={!isDealorBrandEditable ? 'disabled-img' : ''} src={Badge} />
                {Strings.MENU_ITEM_BADGES}
            </Link>
            <Link to={AppRoutes.SETUP} className={AppRoutes.isSetupRoute(path) ? 'active' : 'notActive'}>
                <img src={Setup} />
                {Strings.MENU_ITEM_SETUP}
            </Link>
        </Box>
    )
}
export default withRouter(Sidebar);