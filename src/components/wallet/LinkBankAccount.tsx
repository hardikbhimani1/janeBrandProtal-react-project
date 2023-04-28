import { Typography } from "@mui/material"
import { Box } from "@mui/system"
import ProgressBar from "../common/progressBar/ProgressBar"
import { useState, useEffect } from "react"
import PageHeading from "../common/pageHeading/PageHeading"
import { PrimaryBtn } from "../common/button/PrimaryBtn"
import SessionManager from "../../auth/SessionManager"
import Sucess from "./WalletSetupSuccess"
import { FastLinkData } from "../../core/models/BankAccount"
import BankService from "../../services/BankService"
import { ApiError } from "../../core/webservice/ApiError"
import Loader from "../common/loader/Loader"
import YodleeResponse from "../../core/models/YodleeResponse"
import WalletServices from "../../services/WalletServices"
import WalletUserManager from "../../core/utils/WalletUserManager"
import WalletSetupSuccess from "./WalletSetupSuccess"
import withRouter from "../../withRouter"
import { NavigationProps } from "../../Navigation.types"
import CoreLayout from "../common/coreLayout/CoreLayout"
declare global {
  interface Window {
    fastlink: any
  }
}
interface IProps {
  router: NavigationProps
}
function LinkBankAccount(props: IProps) {
  var mScript: HTMLScriptElement = document.createElement("script")
  const [isBankAccountLinked, setIsBankAccountLinked] = useState(
    WalletUserManager.shared().walletUser?.getIsBankAccountLinked
  )

  const [fastLinkData, setFastLinkData] = useState<FastLinkData>(undefined)
  const [isLoading, setIsLoading] = useState(false)
  const [sReady, setSReady] = useState(false)
  const [sError, setSError] = useState(null)
  const [addNewAccFlag, setAddNewAccFlag] = useState(props.router.location.state)

  useEffect(() => {
    generateFastLink()
    return () => {
      // Anything in here is fired on component unmount.
      window.fastlink?.close()
      if (mScript) {
        // document.body.removeChild(mScript)
      }
    }
  }, [])

  useEffect(() => {
    if (fastLinkData) {
      setupFastLink()
    }
  }, [fastLinkData])

  useEffect(() => {
    if (sReady) {
      initYodlee()
    }
  }, [sReady])

  const generateFastLink = () => {
    if (isLoading) return
    setIsLoading(true)
    BankService.getFastLinkDetails()
      .then((rFastLinkData: FastLinkData) => {
        setIsLoading(false)
        setFastLinkData(rFastLinkData)
      })
      .catch((apiError: ApiError) => {
        console.error(apiError)
        setIsLoading(false)
      })
  }

  const setupFastLink = () => {
    mScript.id = "yodlee-fastlink-script"
    mScript.src = "https://cdn.yodlee.com/fastlink/v4/initialize.js"
    mScript.async = true
    mScript.defer = true
    mScript.onload = () => {
      setSReady(true)
    }
    mScript.onerror = () => {
      setSError("Yodlee FastLink library could not be loaded!")
    }
    document.body.appendChild(mScript)
  }

  const initYodlee = () => {
    window.fastlink?.open(
      {
        fastLinkURL: `${fastLinkData.fastLink}`,
        params: { configName: "Verification" },
        accessToken: `Bearer ${fastLinkData.token}`,
        forceIframe: true,
        iframeScrolling: true,
        onSuccess: (customerData: any) => {
          // console.log('onSuccess :'+JSON.stringify(customerData));
        },
        onError: (fastLinkError: any) => {
          // console.log('onError :'+JSON.stringify(fastLinkError));
        },
        onClose: (data: any) => {
          // will be called called to close FastLink. For list of possible message, refer to onClose(data) Method.
          // console.log('onClose :' + JSON.stringify(data));
          let yodleeResponseItem = new YodleeResponse()
          yodleeResponseItem.init(data)

          if (
            yodleeResponseItem.status === "USER_CLOSE_ACTION" ||
            yodleeResponseItem.status === "ACTION_ABANDONED"
          ) {
            // this.props.onCloseBankVerification();
          } else if (
            yodleeResponseItem.status === "SUCCESS" &&
            (yodleeResponseItem.additionalStatus ===
              "AVAILABLE_DATA_RETRIEVED" ||
              yodleeResponseItem.additionalStatus === "ACCT_SUMMARY_RECEIVED")
          ) {
            handleOnSuccessBankVerification(yodleeResponseItem)
          } else {
          }
        },
        onEvent: (data: any) => {
          // will be called on intermittent status update.
          console.log("onEvent :" + JSON.stringify(data))
        },
      },
      "container-fastlink"
    )
  }

  const handleOnSuccessBankVerification = (yResponse: YodleeResponse) => {
    if (isLoading) return
    setIsLoading(true)
    BankService.verifyBankAccount(
      yResponse.providerAccountId.toString(),
      yResponse.accountIDs()
    )
      .then((isBankAccountVerified: boolean) => {
        if (isBankAccountVerified) {
          getUpadtedMerchantProfile()
          // Navigation.toConfirmPayment(this.props.router)
        } else {
          setIsLoading(false)
          // hideProgressbar();
          // this.showErrorMessage(Strings.DEFAULT_ERROR_MSG);
        }
      })
      .catch((apiError: ApiError) => {
        console.error(apiError)
        setIsLoading(false)
        // hideProgressbar();
        // apiError ? this.showErrorMessage(apiError.message) : this.showErrorMessage(Strings.DEFAULT_ERROR_MSG);
      })
  }

  const getUpadtedMerchantProfile = () => {
    setIsLoading(true)
    WalletServices.getUpdatedProfileDetails()
      .then((merchantData: any) => {
        setIsLoading(false)
        setAddNewAccFlag(null);
        setIsBankAccountLinked(
          WalletUserManager.shared().walletUser.getIsBankAccountLinked
        )
      })
      .catch((apiError: ApiError) => {
        console.error(apiError)
        setIsLoading(false)
      })
  }

  if (addNewAccFlag== null) {
    // if bank account attached.
    if (isBankAccountLinked) {
      return <WalletSetupSuccess flag={props.router.location.state}/>
    }
    // display loader
    if (isLoading) {
      return (
        <Box sx={{ textAlign: "center" }}>
          <PageHeading label="WALLET SETUP" />
          <ProgressBar stepOne={true} stepTwo={false} stepThree={false} />
          <Loader pshow={true} />
        </Box>
      )
    }
  }


  return (
    <Box sx={{ textAlign: "center" }}>
      <PageHeading label="WALLET SETUP" />
      <ProgressBar stepOne={true} stepTwo={false} stepThree={false} />
      <div id="container-fastlink"></div>
    </Box>
  )
}
export default withRouter(LinkBankAccount);
