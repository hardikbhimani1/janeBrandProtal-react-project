import { Snackbar, Typography } from "@mui/material"
import { Box } from "@mui/system"
import { useEffect, useState } from "react"
import AmountBox from "../common/amoutBox/AmountBox"
import { InversBtn } from "../common/button/InversBtn"
import { PrimaryBtn } from "../common/button/PrimaryBtn"
import { InputField } from "../common/inputfield/InputField"
import PageHeading from "../common/pageHeading/PageHeading"
import ProgressBar from "../common/progressBar/ProgressBar"
import { accountIcon } from "./icons"
import WalletBalance from "./WalletBalance"
import AttachMoneyIcon from "@mui/icons-material/AttachMoney"
import AddIcon from "@mui/icons-material/Add"
import WalletServices from "../../services/WalletServices"
import Loader from "../common/loader/Loader"
import GeneralUtils from "../../core/utils/GeneralUtils"
import WalletUserManager from "../../core/utils/WalletUserManager"
import BankAccountList from "../../core/models/BankAccountList"
import TextUtils from '../../core/utils/TextUtils';

function AddFund() {
  const [walletBalance, setwalletBalance] = useState(false)
  const [amount, setAmount] = useState<number>(undefined)
  const [bankAccountList, setBankAccountList] = useState<BankAccountList>(BankAccountList.default())
  const [processFundFlag, setProcessFundFlag] = useState(false)
  const [loader, setLoader] = useState(true)
  const [errorMessage, setErrorMessage] = useState("")

  const textFieldPerfix = () => {
    if (amount && amount > 0) {
      return <AttachMoneyIcon />
    } else {
      return ""
    }
  }

  const submitHandler = () => {

    if(!bankAccountList.primaryBankAccount) {
      return
    }

    setProcessFundFlag(true)
    const amountInCoins = GeneralUtils.toCoins(amount)
    WalletServices.addFundService(
      amountInCoins,
      bankAccountList.primaryBankAccount.bankAccountId
    )
      .then((resp: any) => {
        if (resp.data.data == null) {
          let data = resp.data.errors[0]?.message
          setErrorMessage(data)
          setProcessFundFlag(false)
        } else {
          getWalletDetails()
          setProcessFundFlag(false)
          setwalletBalance(true)
        }
      })
      .catch((error: any) => {
        console.log(error)
      })
  }

  const getWalletDetails = async () => {
    const data = await WalletServices.getUpdatedProfileDetails()
    WalletUserManager.shared().setWalletUser(data["data"]["merchant"])
  }

  useEffect(() => {
    WalletServices.getBankAccountList()
    .then((resultList: BankAccountList) => {
      setBankAccountList(resultList)
      setLoader(false)
    }).catch((error: any) => {
      console.log(error)
    })
  }, [])

  return (
    <>
      {walletBalance ? (
        <WalletBalance />
      ) : (
        <Box sx={{ textAlign: "center" }}>
          {loader ? (
            <Loader pshow={true}/>
          ) : (
            <>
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
                ADD FUNDS
              </Typography>
              <Typography
                sx={{
                  fontFamily: "Barlow",
                  fontWeight: "400",
                  letterSpacing: "0.1em",
                  marginTop: "11px",
                  fontSize: "20px",
                  color: "#4A4A4A",
                  fontStyle: "normal",
                  lineHeight: "24px",
                }}
              >
                Transfer funds from your linked bank account to your wallet
              </Typography>
              <Box
                className="accountCard"
                sx={{
                  maxWidth: "490px",
                  width: "100%",
                  margin: "47px auto 0",
                  display: "flex",
                  justifyContent: "space-between",
                  border: "1px solid rgba(0, 0, 0, 0.98)",
                  borderRadius: "4px",
                  padding: "22px",
                  alignItems: "end",
                  textAlign: "left",
                }}
              >
                <Box sx={{ display: "flex", alignItems: "center" }}>
                  <Box sx={{ marginRight: "13px" }}>
                    {bankAccountList.primaryBankAccount && !TextUtils.isEmpty(bankAccountList.primaryBankAccount.bankLogo) ? (
                      <img
                        src={bankAccountList.primaryBankAccount.bankLogo}
                        width="48px"
                        height="48px"
                      />
                    ) : (
                      <img src={accountIcon} width="48px" height="48px" />
                    )}
                  </Box>
                  {bankAccountList.primaryBankAccount && <Box>
                    <Typography
                      sx={{
                        fontFamily: "Barlow",
                        fontWeight: "400",
                        fontSize: "22px",
                        color: "#000",
                        fontStyle: "normal",
                        lineHeight: "26px",
                      }}
                    >
                      {bankAccountList.primaryBankAccount.bankName}
                    </Typography>
                    <Typography
                      sx={{
                        fontFamily: "Barlow",
                        fontWeight: "400",
                        marginTop: "6px",
                        fontSize: "16px",
                        color: "#4A4A4A",
                        fontStyle: "normal",
                        lineHeight: "19px",
                      }}
                    >
                      {bankAccountList.primaryBankAccount.accountType}
                    </Typography>
                  </Box>}
                </Box>
                {bankAccountList.primaryBankAccount && <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
                  <Typography
                    sx={{
                      fontFamily: "Barlow",
                      fontWeight: "400",
                      fontSize: "16px",
                      color: "#4A4A4A",
                      fontStyle: "normal",
                    }}
                  >
                    {bankAccountList.primaryBankAccount.accountNumber}
                  </Typography>
                </Box>}
              </Box>
              <Box
                className="amountTags"
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "flex-start",
                  gap: "21px",
                  maxWidth: "490px",
                  width: "100%",
                  margin: "20px auto 0",
                }}
              >
                <AmountBox amount="100" onClick={() => setAmount(100)} />
                <AmountBox amount="500" onClick={() => setAmount(500)} />
                <AmountBox amount="1000" onClick={() => setAmount(1000)} />
                <AmountBox amount="5000" onClick={() => setAmount(5000)} />
              </Box>
              <Box
                sx={{ maxWidth: "490px", width: "100%", margin: "48px auto 0" }}
              >
                <InputField
                  fieldType="currency"
                  placeholder="$0.00"
                  value={amount}
                  onChange={(val: any) => {
                    setAmount(val)
                  }}
                  startAdornment={textFieldPerfix()}
                  endAdornment={<AddIcon />}
                />
              </Box>
              <Box
                sx={{
                  margin: "58px auto 0",
                  width: "100%",
                  maxWidth: "490px",
                }}
              >
                <PrimaryBtn
                  label="CONFIRM TRANSFER"
                  disabled={amount && amount > 0 ? false : true}
                  onClick={submitHandler}
                  loading={processFundFlag}
                />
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
              <Box
                sx={{
                  margin: "32px auto 0",
                  width: "100%",
                  maxWidth: "490px",
                }}
              >
                <InversBtn label="CANCEL" 
                onClick={()=>{setwalletBalance(true)}}
                />
              </Box>
            </>
          )}
        </Box>
      )}
    </>
  )
}
export default AddFund
