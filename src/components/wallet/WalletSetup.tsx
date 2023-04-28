import { Typography } from "@mui/material"
import { Box } from "@mui/system"
import { useState } from "react"
import WalletBox from "../common/walletBox/WalletBox"
import AccountLinkToWallet from "./AccountLinkToWallet"
import WalletBalance from "./WalletBalance"
import { linkW, virtualW } from "./icons"
import PageHeading from "../common/pageHeading/PageHeading"
import WalletServices from '../../services/WalletServices';
import { ApiError } from '../../core/webservice/ApiError';
import { showApiErrorMessage } from '../common/customToast/CustomToast';

interface IProps {
  setWalletSetup: React.Dispatch<React.SetStateAction<boolean>>
}
function WalletSetup(props: IProps) {
  const [actionLinkWallet, setActionLinkWallet] = useState(false)
  const [actionVirtualWallet, setActionVirtualWallet] = useState(false)
  const [isVirtalWalletCreating, setIsVirtualWalletCreating] = useState(false)

  const handleOnLinkedWalletSelected = () => {
    setActionLinkWallet(true)
  }

  const handleOnVirtualWalletSelected = () => {
    if(isVirtalWalletCreating) return
    setIsVirtualWalletCreating(true)
    WalletServices.createVirtualWallet()
    .then((isVirtualUser) => {

      // refresh user profile
      WalletServices.getUpdatedProfileDetails()
      .then((data: any) => {
        setIsVirtualWalletCreating(false)
        setActionVirtualWallet(true)
      })
      .catch((e: ApiError) => {
        setIsVirtualWalletCreating(false)
        showApiErrorMessage(e)
      })

    })
    .catch((apiError:ApiError) => {
        setIsVirtualWalletCreating(false)
        showApiErrorMessage(apiError)
    })
  }

  return (
    <Box>
      {actionLinkWallet == false && actionVirtualWallet == false && (
        <Box>
          <PageHeading label="WALLET SETUP" />
          <Typography
            sx={{
              fontFamily: "Barlow",
              fontWeight: "400",
              letterSpacing: "0.1em",
              fontSize: "20px",
              color: "#4A4A4A",
              fontStyle: "normal",
            }}
          >
            Link your Wallet to your bank account or use a more limited, Virtual
            Wallet
          </Typography>
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              marginTop: "137px",
            }}
          >
            <Box
              sx={{
                width: "100%",
                maxWidth: "528px",
              }}
              onClick={() => handleOnLinkedWalletSelected()}
            >
              <WalletBox
                heading="LINKED WALLET"
                body=" With your Wallet linked to  your bank account, you can easily fund promotional deals from your bank account and transfer money from your wallet to your bank account."
                imageSrc={linkW}
              />
            </Box>
            <Box
              sx={{
                marginLeft: "104px",
                width: "100%",
                maxWidth: "528px",
              }}
              onClick={() => handleOnVirtualWalletSelected()}
            >
              <WalletBox
                heading="VIRTUAL WALLET"
                body=" If you do not link your bank account to your Wallet, to fund any promotional deals, you will need to manually submit requests  to fund your Virtual Wallet."
                imageSrc={virtualW}
              />
            </Box>
          </Box>
        </Box>
      )}
      {actionLinkWallet && <AccountLinkToWallet />}
      {actionVirtualWallet && <WalletBalance />}
    </Box>
  )
}
export default WalletSetup
