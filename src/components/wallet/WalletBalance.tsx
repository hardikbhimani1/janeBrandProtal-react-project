import PageHeading from "../common/pageHeading/PageHeading"
import { Box } from "@mui/system"
import GraphComponent from "./walletBalanceComponents/GraphComponent"
import RecentTranscation from "./walletBalanceComponents/RecentTranscation"
import LinkedAccount from "./walletBalanceComponents/LinkedAccount"
import QrCode from "./walletBalanceComponents/QrCode"
import TopContent from "./walletBalanceComponents/TopContent"
import { Link, Snackbar, Typography } from "@mui/material"
import AccountLinkToWallet from "./AccountLinkToWallet"
import { useEffect, useState } from "react"
import WithdrawFund from "./walletBalanceComponents/fundTabs/WithdrawFund"
import AddFund from "./walletBalanceComponents/fundTabs/AddFund"
import WalletServices from "../../services/WalletServices"
import WalletUserManager from "../../core/utils/WalletUserManager"
import BankAccountList from "../../core/models/BankAccountList"
import BankAccount from "../../core/models/BankAccount"
import WarningIcon from "../../statics/svgs/WarningIcon"

interface IProps {
  pBankAccountList: BankAccountList
}

function WalletBalance(props: any) {
  const [linkNow, setLinkNow] = useState(false)
  const [addfund, setAddfund] = useState(false)
  const [withdraw, setWithdraw] = useState(false)
  const [bankAccountList, setBankAccountList] = useState<BankAccountList>(
    BankAccountList.default()
  )
  const [errorMessage, setErrorMessage] = useState("")
  const [transferTableChange, setTransferTableChange] = useState(false)

  useEffect(() => {
    window.history.replaceState(null, "", "/wallet")
    WalletServices.getBankAccountList()
      .then((resultList: BankAccountList) => {
        setBankAccountList(resultList)
      })
      .catch((error: any) => {
        console.log(error)
      })
  }, [])

  const handleOnPrimaryBankAccountChanged = (newBankAccount: BankAccount) => {
    const newList = bankAccountList.updateBankAccountObject(newBankAccount)
    setBankAccountList(newList)
  }

  const renderLinkNow = () => {
    return (
      <>
        You are unable to automatically add or withdraw funds because your
        wallet is not linked to a bank account
        <Link
          onClick={() => setLinkNow(true)}
          color="inherit"
          sx={{
            fontWeight: "600",
            cursor: "pointer",
          }}
        >
          {" "}
          LINK NOW
        </Link>
      </>
    )
  }

  const renderMessage = () => {

    const isVirtualUser = WalletUserManager.shared().walletUser.getIsVirtualWalletUser
    const walletState = WalletUserManager.shared().walletUser.getState
    const isBankAccountLinked = WalletUserManager.shared().walletUser.getIsBankAccountLinked
    const msg = (walletState === 'VERIFICATION_DETAILS_SUBMITTED') ? 'Pending Wallet Verification' : undefined
    const linkmsg = (isVirtualUser && !isBankAccountLinked) ? true : false
    if(!msg && !linkmsg) return null

    if(linkmsg) {
      return (
        <Box
          sx={{
            fontFamily: "Barlow",
            fontStyle: "normal",
            fontWeight: "400",
            fontSize: "20px",
            lineHeight: "28px",
            color: "#000000",
            letterSpacing: "0.1em",
            width: "100%",
            padding: "15px 21px",
            background: "#E1E1E1",
            borderRadius: "4px",
            marginBottom: "46px",
            marginTop: "36px",
          }}
        >
          {linkmsg && renderLinkNow()}
        </Box>
      )
    }

    if(msg) {
      return (
        <Box
          sx={{
            display: "flex",
            width: "100%",
            padding: "15px 21px",
            background: "#E1E1E1",
            borderRadius: "4px",
            marginBottom: "46px",
            marginTop: "36px",
          }}
        >
          {msg && <Box sx={{paddingRight: '20px',paddingTop: '0px'}}><WarningIcon sx={{width: '28px',height: '28px'}}/></Box>}
          <Box>
          <Typography sx={{
            fontFamily: "Barlow",
            fontStyle: "bold",
            fontWeight: "700",
            fontSize: "22px",
            lineHeight: "28px",
            color: "#000000",
            letterSpacing: "0.1em",
            width: "100%",
          }}>
            {`${msg}`}
          </Typography>
          <Typography sx={{
            fontFamily: "Barlow",
            fontStyle: "italic",
            fontWeight: "400",
            fontSize: "18px",
            lineHeight: "28px",
            color: "#000000",
            letterSpacing: "0.1em",
            width: "100%"
            }}>
            {`(It takes upto 24 hours to verify the wallet.)`}
          </Typography>
          </Box>
          
        </Box>
      )
    }

    return null
  }

  return (
    <>
      {!linkNow ? (
        <Box className="walletBalance" sx={{ display: "flex" }}>
          <Box
            className="leftContent"
            sx={{
              maxWidth: "1133px",
              marginRight: "83px",
              width: "100%",
            }}
          >
            <PageHeading label="WALLET BALANCE" />
            {renderMessage()}
            <TopContent
              {...props}
              setAddfund={setAddfund}
              setWithdraw={setWithdraw}
            />
            {!WalletUserManager.shared().walletUser.getIsVirtualWalletUser &&
              addfund && (
                <AddFund
                  pBankAccountList={bankAccountList}
                  setAddfund={setAddfund}
                  setTransferTableChange={setTransferTableChange}
                  setErrorMessage={setErrorMessage}
                />
              )}
            {!WalletUserManager.shared().walletUser.getIsVirtualWalletUser &&
              withdraw && (
                <WithdrawFund
                  pBankAccountList={bankAccountList}
                  setWithdraw={setWithdraw}
                  setTransferTableChange={setTransferTableChange}
                  setErrorMessage={setErrorMessage}
                />
              )}
            <GraphComponent />
            <RecentTranscation />
          </Box>
          <Box
            className="rightContent"
            sx={{
              maxWidth: "334px",
              width: "100%",
            }}
          >
            <LinkedAccount
              pBankAccountList={bankAccountList}
              transferTableChange={transferTableChange}
              setLinkNow={setLinkNow}
              setTransferTableChange={setTransferTableChange}
              onPrimaryBankAccountChanged={handleOnPrimaryBankAccountChanged}
            />
            <QrCode />
          </Box>
          <Snackbar
            open={errorMessage.length > 0}
            autoHideDuration={2000}
            onClose={() =>
              setTimeout(() => {
                setErrorMessage("")
              }, 2000)
            }
            message={errorMessage}
          />
        </Box>
      ) : (
        <AccountLinkToWallet />
      )}
    </>
  )
}
export default WalletBalance
