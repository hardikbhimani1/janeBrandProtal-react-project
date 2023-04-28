import * as React from "react"
import { useState } from "react"
import Box from "@mui/material/Box"
import Button from "@mui/material/Button"
import Typography from "@mui/material/Typography"
import Modal from "@mui/material/Modal"
import { InversBtn } from "../../common/button/InversBtn"
import { PrimaryBtn } from "../../common/button/PrimaryBtn"
import { InputField } from "../../common/inputfield/InputField"
import TextUtils from "../../../core/utils/TextUtils"
import GeneralUtils from "../../../core/utils/GeneralUtils"
import WalletServices from '../../../services/WalletServices';
import { ApiError } from "../../../core/webservice/ApiError"
import { showApiErrorMessage, showMessage } from "../../common/customToast/CustomToast"
import WalletUserManager from '../../../core/utils/WalletUserManager';
import DateUtils from "../../../core/utils/DateUtils"

const style = {
  position: "absolute" as "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 582,
  bgcolor: "background.paper",
  border: "2px solid #000",
  borderRadius: "4px",
  padding: "48px",
}

export default function FundTranfer(props: any) {
  const [amount, setAmount] = useState<number>(undefined)
  const [open, setOpen] = React.useState(false)
  const [isLoading, setIsLoading] = React.useState(false)
  const handleOpen = () => setOpen(true)
  
  const handleClose = () => {
    setOpen(false)
    setAmount(undefined)
  }

  

  const validateAmount = (val: any): void => {
    setAmount(val)
  }

  const isFormValidated = () => {
    if(!amount) {
      return false
    }
    const amountInCoins = GeneralUtils.toCoins(amount)
    if(amountInCoins <= 0) {
      return false
    }
    return true
  }

  const handleOnSubmitClicked = () => {
    setIsLoading(true)
    const user = WalletUserManager.shared().walletUser
    const body = {
      business_name: user.getBrandName,
      amount: `$${amount}`,
      date: DateUtils.getCurrentDateString(),
      email: user.loggedInUserEmail()
    }
    WalletServices.requestMoneyTransferEmail(body)
    .then((isSent:boolean) => {
      setIsLoading(false)
      setOpen(false)
      setAmount(undefined)
      showMessage('Funds requested successfully.')
    })
    .catch((e: ApiError) => {
      setIsLoading(false)
      showApiErrorMessage(e)
    })
  }

  return (
    <div>
      <Box onClick={handleOpen}>{props.children}</Box>
      <Modal
        open={open}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Typography
            variant="h2"
            sx={{
              fontFamily: "Bebas",
              letterSpacing: "0.2em",
              fontWeight: "400",
              fontSize: "34px",
              color: "#000",
              textAlign: "center",
              marginBottom: "5px",
            }}
          >
            MANUAL FUND TRANSFER
          </Typography>

          <Box
            sx={{
              marginTop: "40px",
              marginBottom: "40px",
            }}
            className="actionBox"
          >
            <InputField
              fieldType="currency"
              fieldLabel="AMOUNT"
              placeholder="Enter Amount"
              onChange={validateAmount}
              value={amount}
            />
          </Box>

          <Box
            className="popUpActions"
            sx={{
              display: "flex",
              justifyContent: "space-between",
              width: "100%",
            }}
          >
            <Box sx={{ maxWidth: "208px", width: "100%" }}>
              <PrimaryBtn label="SUBMIT" loading={isLoading} disabled={!isFormValidated()} onClick={(e: any) => {handleOnSubmitClicked()}} />
            </Box>
            <Box sx={{ maxWidth: "208px", width: "100%" }}>
              <InversBtn label="Cancel" onClick={handleClose} />
            </Box>
          </Box>
        </Box>
      </Modal>
    </div>
  )
}
