import { Typography } from "@mui/material"
import { Box } from "@mui/system"
import Logofund from "../../statics/svgs/Logofund.svg"
import ProgressBar from "../common/progressBar/ProgressBar"
import { useState } from "react"
import AddFund from "./AddFund"
import PageHeading from "../common/pageHeading/PageHeading"
import { InversBtn } from "../common/button/InversBtn"
import { PrimaryBtn } from "../common/button/PrimaryBtn"
import Navigation from "../../Navigation"
import withRouter from "../../withRouter"
import { NavigationProps } from "../../Navigation.types"
import WalletBalance from "./WalletBalance"
interface IProps {
  flag?: boolean
  router: NavigationProps
}
function WalletSetupSuccess(props: IProps) {
  const [showAddFund, setShowAddFund] = useState(false)
  const [showWalletDashboard, setShowWalletDashboard] = useState(false)

  const renderWalletSetupSuccess = () => {
    if(showAddFund || showWalletDashboard) {
        return null
    }
    return (
        <Box sx={{ textAlign: "center" }}>
          <PageHeading label="WALLET SETUP" />
          <ProgressBar stepOne={true} stepTwo={true} stepThree={true} />
          <Typography
            sx={{
              fontFamily: "Bebas",
              fontWeight: "400",
              letterSpacing: "0.1em",
              marginTop: "51px",
              fontSize: "36px",
              color: "#000000",
              fontStyle: "normal",
            }}
          >
            SUCCESS
          </Typography>
          <img
            src={Logofund}
            style={{ marginTop: "47px" }}
            width="248.7px"
            height="220px"
          />
          <Box
            sx={{
              margin: "58px auto 0",
              width: "100%",
              maxWidth: "490px",
            }}
          >
            <PrimaryBtn onClick={() => setShowAddFund(true)} label="ADD FUNDS" />
          </Box>
          <Box
            sx={{
              margin: "32px auto 0",
              width: "100%",
              maxWidth: "490px",
            }}
          >
            <InversBtn
              label="MAY BE LATER"
              onClick={() => {
                if (props.flag || props.flag == null) {
                  Navigation.toWallet(props.router, true)
                  setShowWalletDashboard(true)
                }
              }}
            />
          </Box>
        </Box>
    )
  }

  const renderAddFundComponent = () => {
    if(!showAddFund) return null
    return (
        <AddFund />
    )
  }

  const renderWalletBalanceComponent = () => {
    if(!showWalletDashboard) return null
    return (
        <WalletBalance />
    )
  }

  return (
    <>
      {renderWalletSetupSuccess()}
      {renderAddFundComponent()}
      {renderWalletBalanceComponent()}
    </>
  )
}
export default withRouter(WalletSetupSuccess)
