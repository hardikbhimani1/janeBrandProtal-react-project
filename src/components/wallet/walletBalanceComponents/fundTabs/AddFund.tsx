import "./fundTabs.scss"
import { Box, Typography } from "@mui/material"
import { InputField } from "../../../common/inputfield/InputField"
import { PrimaryBtn } from "../../../common/button/PrimaryBtn"
import { InversBtn } from "../../../common/button/InversBtn"
import ProcessFund from "./ProcessFund"
import { useState } from "react"

import WalletServices from "../../../../services/WalletServices"
import GeneralUtils from '../../../../core/utils/GeneralUtils';
import WalletUserManager from "../../../../core/utils/WalletUserManager"
import TextUtils from "../../../../core/utils/TextUtils"
import BankAccountList from '../../../../core/models/BankAccountList';

interface IProps {
  pBankAccountList: BankAccountList
  setAddfund(isAddFund: boolean): void
  setTransferTableChange(isTransferTableChange: boolean): void
  setErrorMessage(msg: string|undefined): void
}

const AddFund = (props: IProps) => {
  const bankDetailObj = props.pBankAccountList.primaryBankAccount
  const [fund, setFund] = useState<number>(undefined)
  const [processFundFlag, setProcessFundFlag] = useState(false)

  const submitHandler = () => {

    if(!props.pBankAccountList || (props.pBankAccountList && !props.pBankAccountList.primaryBankAccount)) {
      return
    }

    setProcessFundFlag(true)
    const amountInCoins = GeneralUtils.toCoins(fund)
    const bankAccountId = props.pBankAccountList.primaryBankAccount.bankAccountId
    WalletServices.addFundService(amountInCoins, bankAccountId)
      .then((resp: any) => {
        if (resp.data.data == null) {
          let data = resp.data.errors[0].message
          props.setErrorMessage(data)
          setProcessFundFlag(false)
          props.setAddfund(false)
        } else {
          setTimeout(() => {
            props.setTransferTableChange(true)
            setProcessFundFlag(false)
            props.setAddfund(false)
          }, 2000)
        }
      })
      .catch((error: any) => {
        console.log(error)
      })
  }

  const isFormValidated = () => {
    if(!fund) {
      return false
    }
    const fundInCoins = GeneralUtils.toCoins(fund)
    if(fundInCoins <= 0) {
      return false
    }
    return true
  }

  return (
    <Box className="fundTabs" padding="0 0 47px 47px">
      <Box className="addFunds tabsArrowBorder" marginRight="195px">
        <Box display="flex" alignItems="center" justifyContent="flex-end">
          <Typography
            sx={{
              fontFamily: "Bebas",
              fontStyle: "normal",
              fontWeight: "400",
              fontSize: "20px",
              textTransform: "uppercase",
              color: "#000000",
            }}
          >
            To be added
          </Typography>
          <Box width="185px" marginLeft="24px">
            <InputField
              fieldType="currency"
              marginLeft="2px"
              value={fund}
              endAdornment={"+"}
              onChange={(val: any) => {
                setFund(val)
              }}
            />
          </Box>
        </Box>
        <Box
          display="flex"
          alignItems="center"
          justifyContent="flex-end"
          marginTop="12px"
        >
          <Typography
            sx={{
              fontFamily: "Bebas",
              fontStyle: "normal",
              fontWeight: "400",
              fontSize: "20px",
              textTransform: "uppercase",
              color: "#000000",
            }}
          >
            NEW TOTAL
          </Typography>
          <Typography
            sx={{
              fontFamily: "Barlow",
              fontStyle: "normal",
              fontWeight: "400",
              fontSize: "20px",
              textTransform: "uppercase",
              color: "#B8B8B8",
              letterSpacing: " 0.1em",
              width: "185px",
              marginLeft: "24px",
            }}
          >
            {TextUtils.toDollar(
              WalletUserManager.shared().walletUser.getBalanceToken +
              GeneralUtils.toCoins(fund)
            )}
          </Typography>
        </Box>
        <Box
          display="flex"
          gap="29px"
          justifyContent="flex-end"
          marginTop="28px"
        >
          <InversBtn
            buttonWidth="171px"
            label="Cancel"
            onClick={() => {
              props.setAddfund(false)
            }}
          />
          <PrimaryBtn
            buttonWidth="257px"
            disabled={!isFormValidated()}
            label="Confirm Transfer"
            onClick={submitHandler}
          />
        </Box>
      </Box>
      {processFundFlag && <ProcessFund fund={fund} isWithdrawFund={false} />}
    </Box>
  )
}

export default AddFund
