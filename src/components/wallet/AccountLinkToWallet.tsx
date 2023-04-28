import { Button, Typography } from "@mui/material"
import { Box } from "@mui/system"
import frontImage from "../../statics/svgs/frontImage.svg"
import backImage from "../../statics/svgs/backImage.svg"
import { UploadButton } from "../common/button/UploadButton"
import { useState, useEffect } from "react"
import ProgressBar from "../common/progressBar/ProgressBar"
import PageHeading from "../common/pageHeading/PageHeading"
import { PrimaryBtn } from "../common/button/PrimaryBtn"
import LinkBankAccount from "./LinkBankAccount"
import WalletServices from "../../services/WalletServices"
import { ApiError } from "../../core/webservice/ApiError"
import WalletUserManager from "../../core/utils/WalletUserManager"
import { IUpdateMerchantWalletUser } from "../../core/models/WalletUser"
import WalletUser from '../../core/models/WalletUser';
import WalletSetupSuccess from "./WalletSetupSuccess"

function AccountLinkToWallet() {
  const [image1, setImage1] = useState()
  const [image2, setImage2] = useState()

  const [fileID1, setFileID1] = useState(undefined)
  const [fileID2, setFileID2] = useState(undefined)

  const [isLoading, setIsLoading] = useState(false)

  const checkIsLicenseAvailable = () => {
    return WalletUserManager.shared().walletUser.getStateLicense &&
      WalletUserManager.shared().walletUser.getCannbisLicenseImage
      ? true
      : false
  }

  const checkIsBankAccountLinked = () => {
    return WalletUserManager.shared().walletUser.getIsBankAccountLinked
  }

  const [isLicensePhotosAvailable, setIsLicensePhotosAvailable] = useState(
    checkIsLicenseAvailable()
  )
  const [isBankAccountLinked, setIsBankAccountLinked] = useState(
    checkIsBankAccountLinked()
  )

  useEffect(() => {
    if (fileID1 && fileID2) {
      updateMerchantProfile()
    }
  }, [fileID1, fileID2])

  const uploadImages = () => {
    if(isLoading) return;
    setIsLoading(true)
    Promise.all([
      WalletServices.uploadFile(image1),
      WalletServices.uploadFile(image2),
    ])
      .then((_results) => {
        setFileID1(_results[0])
        setFileID2(_results[1])
        setIsLoading(false)
      })
      .catch((apiError: ApiError) => {
        console.error(apiError)
        setIsLoading(false)
      })
  }

  // update merchant profile with file_ids uploaded.
  const updateMerchantProfile = () => {
    setIsLoading(true)
    let updateMerchantWalletUser: IUpdateMerchantWalletUser = {
      id: WalletUserManager.shared().walletUser.getUserId,
      stateLicenseFileId: fileID1,
      cannabisLicenseFileId: fileID2,
    }
    WalletServices.updateMerchantProfile(updateMerchantWalletUser)
      .then((updatedWalletUser: WalletUser) => {
        setIsLicensePhotosAvailable(checkIsLicenseAvailable())
        setIsBankAccountLinked(checkIsBankAccountLinked())
        setIsLoading(false)
      })
      .catch((apiError: ApiError) => {
        console.error(apiError)
        setIsLoading(false)
      })
  }

  if (!isLicensePhotosAvailable) {
    return (
      <Box sx={{ textAlign: "center" }}>
        <PageHeading label="WALLET SETUP" />
        <ProgressBar stepOne={false} stepTwo={false} stepThree={false} />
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
          Verify Your Identity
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
            lineHeight: "30px",
          }}
        >
          We need to confirm who you are.It only takes a moment.
        </Typography>

        <Box sx={{ marginTop: "60px" }}>
          {!image1 && <img src={frontImage} height="125px" width="135px" />}
          {image1 && <img src={URL.createObjectURL(image1)} width="285px" />}
        </Box>

        <Typography
          sx={{
            fontFamily: "Barlow",
            fontWeight: "400",
            letterSpacing: "0.1em",
            marginTop: "38px",
            fontSize: "20px",
            color: "#4A4A4A",
            fontStyle: "normal",
          }}
        >
          Upload a picture of the front of your cannabis license.
        </Typography>
        <Box sx={{ marginTop: "40px" }}>
          <UploadButton setImage1={setImage1} />
        </Box>
        <Typography
          sx={{
            fontFamily: "Barlow",
            fontWeight: "400",
            letterSpacing: "0.1em",
            marginTop: "42px",
            fontSize: "20px",
            color: "#4A4A4A",
            fontStyle: "normal",
          }}
        >
          And we need the picture of the back of State cannabis license too.
        </Typography>
        <Box sx={{ marginTop: "47px" }}>
          {image2 && <img src={URL.createObjectURL(image2)} width="285px" />}
          {!image2 && <img src={backImage} height="117px" width="212px" />}
        </Box>
        <Box sx={{ marginTop: "60px" }}>
          <UploadButton setImage2={setImage2} />
        </Box>
        <Box sx={{ margin: "51px auto 0", width: "187px" }}>
          <PrimaryBtn
            label="NEXT"
            onClick={() => {
              uploadImages()
            }}
            disabled={image2 == undefined || image1 == undefined}
            loading={isLoading}
          />
        </Box>
      </Box>
    )
  }

  if (!isBankAccountLinked) {
    return (
      <>
        <LinkBankAccount />
      </>
    )
  }

  return (
    <>
      <WalletSetupSuccess />
    </>
  )
}
export default AccountLinkToWallet
