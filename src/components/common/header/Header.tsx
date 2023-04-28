import { IconButton, Typography } from "@mui/material";
import { Box } from "@mui/system";
import SessionManager from "../../../auth/SessionManager";
import Navigation from "../../../Navigation";
import { NavigationProps } from "../../../Navigation.types";
import yourLogo from "../../../statics/svgs/yourLogo.svg";
import logoutIcon from "../../../statics/svgs/Logout.svg";
import withRouter from "../../../withRouter";
import BrandUserManager from "../../../core/utils/BrandUserManager";
import TextUtils from '../../../core/utils/TextUtils';
import AppRoutes from "../../../routes";
import CloseIcon from '@mui/icons-material/Close';
import Strings from "../../../core/utils/Strings";

interface IProps {
  router: NavigationProps;
  path: string
  onLogoutSuccess?():void
}

function Header(props: IProps) {
  const {onLogoutSuccess = undefined} = props

  const onLogoutClicked = () => {
    SessionManager.shared().clearSession();
    Navigation.logOut(props.router);
    onLogoutSuccess()
  };

  const getSrcOfLogo = () => {
    const currentUser = BrandUserManager.shared().user
    if(currentUser && !TextUtils.isEmpty(currentUser.profilePicture)){
      return currentUser.profilePicture
    }
    return yourLogo
  }
  
  const handleCloseTapped = (e: any) => {
    Navigation.back(props.router)
  }

  const getBrandPortalName = () => {
    if(BrandUserManager.shared().user && !TextUtils.isEmpty(BrandUserManager.shared().user.businessName)) {
      return `${BrandUserManager.shared().user.businessName} ${Strings.HEADER_BRAND_PORTAL_TITLE}`
    }
    return Strings.HEADER_BRAND_PORTAL_TITLE
  }

  const renderCloseButton = () => {
    return(
      <Box width="47px" height="44px" className="closeButtonBox">
        <IconButton onClick={handleCloseTapped}>
          <CloseIcon fontSize="large" style={{fill: "#000"}}/>
        </IconButton>
      </Box>
    )
  }

  const renderBrandInfo = () => {
    return(
      <Box
        width="600px"
        height="100px"
        sx={{
          display: "flex", 
          alignItems: "center",
        }}
        >
        <img src={getSrcOfLogo()} width="172px" height="58px" style={{objectFit: "contain"}}/>
        <Typography
          sx={{
            fontFamily: "Bebas",
            fontWeight: "400",
            letterSpacing: "0.1em",
            marginLeft:"20px",
            fontSize: "20px",
            color: "#000",
            fontStyle: "normal",
            lineHeight: "24px",
          }}
        >
          {getBrandPortalName()}
        </Typography>
      </Box>
    )
  }

  return (
    <Box
      className="headerWarpper"
      sx={{
        width: "100vw",
        background: "#fff",
        position: "sticky",
        zIndex: "999",
        top: "0",
        height: "100px",
        padding: "0 40px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        borderBottom: "1px solid #CDCDCD",
      }}
    >
      {props.path !== AppRoutes.CREATE_BADGE_IMAGE ? renderBrandInfo() : renderCloseButton()}
      <Box width="47px" height="44px" className="logOutBox">
        <IconButton onClick={onLogoutClicked}>
          <img src={logoutIcon} />
        </IconButton>
      </Box>
    </Box>
  );
}
export default withRouter(Header);
