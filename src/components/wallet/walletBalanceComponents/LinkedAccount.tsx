import { Typography } from "@mui/material"
import Link from "@mui/material/Link"
import { Box } from "@mui/system"
import { useEffect, useState } from "react"
import { PrimaryBtn } from "../../common/button/PrimaryBtn"
import { bankIcon, settingIcon, bankNotLinkedIcon } from "../icons"
import AddIcon from "@mui/icons-material/Add"
import SettingPopUp from "./SettingPopUp"
import WalletServices from "../../../services/WalletServices"
import TransferList from "../../../core/models/TransferList"
import DateUtils from "../../../core/utils/DateUtils"
import PaymentStatusFlag from "../../common/paymentStatusFlag/PaymentStatusFlag"
import TransferDetail, {
  PaymentStatus,
  TransferStatus,
} from "../../../core/models/TransferDetail"
import SkeletonLoader, {
  SkeletonType,
} from "../../common/skeletonLoader/SkeletonLoader"
import TextUtils from '../../../core/utils/TextUtils';
import WalletUserManager from "../../../core/utils/WalletUserManager"
import WalletUser from "../../../core/models/WalletUser"
import BankAccountList from "../../../core/models/BankAccountList"
import BankAccount from '../../../core/models/BankAccount';

interface IProps {
    transferTableChange: boolean
    pBankAccountList: BankAccountList
    setLinkNow(isLinkNow: boolean): void
    setTransferTableChange(isTransferTableChange: boolean): void
    onPrimaryBankAccountChanged(newBankAccount: BankAccount): void
}

function LinkedAccount(props: IProps) {
  const primaryBankAccount = props.pBankAccountList.primaryBankAccount
  const limit = 10
  const [arraySize, setArraySize] = useState(0)
  const [loaderFlag, setLoaderFlag] = useState(false)
  const [linkAccountObj, setLinkAccountObj] = useState([])
  const [offSet, setOffSet] = useState(0)

  console.log('LinkedAccount')
  console.log(props)

  let listObj = new TransferList()

  useEffect(() => {
    setOffSet(0)
    props.setTransferTableChange(false)
    setLoaderFlag(true)
    WalletServices.bankTransferHistory(offSet)
      .then((resp: any) => {
        setLoaderFlag(false)
        if (resp.data.bankOrders.data.length == 0) {
          setArraySize(0)
        } else {
          listObj.pushDataToInitialList(resp.data.bankOrders.data)
          setLinkAccountObj(listObj.tranferList)
          setArraySize(resp.data.bankOrders.data.length)
          setOffSet(offSet + 11)
        }
      })
      .catch((error: any) => {
        console.log(error)
      })
  }, [props.transferTableChange])

  const getHeading = (data: TransferDetail) => {
    let returnValue = ""
    if (data.state == TransferStatus.LOW_BALANCE_PENALTY) {
      returnValue = "- Penalty on Transfer"
    } else if (data.transactionType == PaymentStatus.DEBIT) {
      returnValue = "+ Transfer to Wallet"
    } else if (data.transactionType == PaymentStatus.CREDIT) {
      returnValue = "- Wallet to Bank"
    }
    return returnValue
  }

  const LoadMoreData = () => {
    WalletServices.bankTransferHistory(offSet)
      .then((resp: any) => {
        listObj.appendDataToLastInList(
          linkAccountObj,
          resp.data.bankOrders.data
        )
        setLinkAccountObj(listObj.tranferList)
        setArraySize(resp.data.bankOrders.data.length)
        setOffSet(offSet + 11)
      })
      .catch((error: any) => {
        console.log(error)
      })
  }
  var DisplayTransactionList = linkAccountObj.map((data, index) => {
    return (
      <Box
        key={index}
        className="transfersRow"
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "28px",
        }}
      >
        <Box className="rowItemsLeft" display="flex" gap="6px">
          <Box>
            <Typography
              sx={{
                fontFamily: "Barlow",
                fontWeight: "400",
                fontSize: "16px",
                color: "#000",
                textAlign: "left",
                lineHeight: "19px,",
              }}
            >
              {getHeading(data)}
              {/* {data.mtransactionType == "DEBIT" && data.state != "LOW_BALANCE_PENALTY" && `+ Transfer to Wallet`}
                            {data.mtransactionType == "CREDIT" && data.state != "LOW_BALANCE_PENALTY" && `- Wallet to Bank`}
                            {data.mtransactionType == "PENDING" && data.attemptNumber > 1 && `- Penalty on Transfer`} */}
            </Typography>
            <Box display="flex" gap="6px">
              <Typography
                sx={{
                  fontFamily: "Barlow",
                  fontWeight: "400",
                  fontSize: "16px",
                  color: "#4A4A4A",
                  textAlign: "left",
                  lineHeight: "19px,",
                }}
              >
                {DateUtils.toDisplayMMDDYYYYWithSlash(data.createdAt)}
              </Typography>
              <PaymentStatusFlag statusLabel={data.state} />
            </Box>

            <Typography
              className="transferCode"
              sx={{
                fontFamily: "Barlow",
                fontWeight: "600",
                fontSize: "16px",
                color: "#4A4A4A",
                textAlign: "left",
                lineHeight: "19px,",
              }}
            >
              {data.orderTokenNumber}
            </Typography>
          </Box>
        </Box>
        <Typography
          className="transferAmount"
          sx={{
            fontFamily: "Barlow",
            fontWeight: "400",
            fontSize: "16px",
            color: "#000",
            textAlign: "left",
            lineHeight: "19px,",
          }}
        >
          {TextUtils.toDollar(data.amount)}
        </Typography>
      </Box>
    )
  })

  const renderWalletAccountTypeHeading = (wUser: WalletUser) => {
    const headingTxt = wUser.getIsVirtualWalletUser
      ? "VIRTUAL WALLET"
      : "LINKED ACCOUNTS"
    return (
      <Typography
        variant="h2"
        sx={{
          fontFamily: "Bebas",
          letterSpacing: "0.1em",
          fontWeight: "400",
          fontSize: "30px",
          color: "#000",
          textAlign: "left",
        }}
      >
        {headingTxt}
      </Typography>
    )
  }

  const renderBankIcon = (wUser: WalletUser) => {
    const iconFile = wUser.getIsBankAccountLinked
      ? bankIcon
      : bankNotLinkedIcon
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          margin: "36px 0 39px",
        }}
      >
        <img src={iconFile} width="75px" height="80px" />
      </Box>
    )
  }

  const renderSettingsIcon = (wUser: WalletUser) => {

    const isBankAccountLinked = wUser.getIsBankAccountLinked
    if(!isBankAccountLinked) return null

    return (
      <SettingPopUp
        pBankAccountList={props.pBankAccountList}
        onPrimaryBankAccountChanged={props.onPrimaryBankAccountChanged}
      >
        <img
          src={settingIcon}
          style={{ cursor: "pointer", width: "25px", height: "26px" }}
        />
      </SettingPopUp>
    )
  }

  const renderBankAccountDetails = (wUser: WalletUser) => {
    if (!wUser.getIsBankAccountLinked) {
      return (
        <Box
          sx={{
            marginBottom: "35px",
            borderBottom: "1px solid #979797",
            paddingBottom: "43px",
            width: "100%",
          }}
          onClick={() => props.setLinkNow(true)}
        >
          <PrimaryBtn label="LINK BANK ACCOUNT" endIcon={<AddIcon />} />
        </Box>
      )
    }
    if(!primaryBankAccount) return null
    return (
      <Box
        className="accountAdded"
        sx={{
          width: "100%",
          display: "flex",
          justifyContent: "space-between",
          textAlign: "left",
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            borderBottom: "1px solid #979797",
            paddingBottom: "43px",
            width: "100%",
            marginBottom: "35px",
          }}
        >
          {!TextUtils.isEmpty(primaryBankAccount.bankLogo) ? (
            <>
              <Box sx={{ marginRight: "13px" }}>
                <img src={primaryBankAccount.bankLogo} width="48px" height="48px" />
              </Box>
              <Box>
                <Typography
                  sx={{
                    fontFamily: "Barlow",
                    fontWeight: "400",
                    fontSize: "22px",
                    color: "#000",
                    fontStyle: "normal",
                    lineHeight: "24px",
                  }}
                >
                  {primaryBankAccount.bankName}
                </Typography>

                <Typography
                  sx={{
                    fontFamily: "Barlow",
                    fontWeight: "400",
                    fontSize: "15px",
                    color: "#000",
                    fontStyle: "normal",
                    lineHeight: "18px",
                    marginTop: "6px",
                  }}
                >
                  {primaryBankAccount.accountNumber}
                </Typography>

                <Box sx={{ display: "flex", alignItems: "center" }}>
                  <Typography
                    sx={{
                      fontFamily: "Barlow",
                      fontWeight: "400",
                      marginTop: "6px",
                      fontSize: "16px",
                      color: "#4A4A4A",
                      fontStyle: "normal",
                      lineHeight: "19px",
                      marginRight: "13px",
                    }}
                  >
                    {primaryBankAccount.accountType}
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
                      display: "flex",
                      alignItems: "center",
                    }}
                  >
                    <Box
                      sx={{
                        width: "14px",
                        height: "14px",
                        borderRadius: "50%",
                        background: "#8EBEA1",
                        marginRight: "9px",
                      }}
                    ></Box>
                    Default Account
                  </Typography>
                </Box>
              </Box>
            </>
          ) : (
            <SkeletonLoader
              varient={SkeletonType.BOX}
              boxCount={1}
              height={100}
            />
          )}
        </Box>
      </Box>
    )
  }

  const walletUser = WalletUserManager.shared().walletUser
  if (!walletUser) return null

  return (
    <Box
      className="linkedAccount"
      sx={{
        background: "#fff",
        width: "100%",
        padding: "25px 20px 60px",
        borderRadius: "4px",
        border: "1px solid #000",
        borderBottom: "3px solid #000",
      }}
    >
      <>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          {renderWalletAccountTypeHeading(walletUser)}
          {renderSettingsIcon(walletUser)}
        </Box>
        {renderBankIcon(walletUser)}
        {renderBankAccountDetails(walletUser)}
      </>
      <Box className="transfersBlock">
        <Typography
          variant="h2"
          sx={{
            fontFamily: "Bebas",
            letterSpacing: "0.1em",
            fontWeight: "400",
            fontSize: "26px",
            color: "#000",
            textAlign: "left",
            marginBottom: "20px",
          }}
        >
          TRANSFERS
        </Typography>
        <Box
          sx={{
            maxHeight: "835px",
            overflowY: "auto",
            textAlign: "center",
            scrollbarWidth: "thin",
            margin: "0 -20px",
            padding: "0 20px",
          }}
        >
          {!loaderFlag && arraySize != 0 && DisplayTransactionList}
          {!loaderFlag && arraySize == 0 && <Box>No Transfers.</Box>}
          {loaderFlag && (
            <SkeletonLoader
              varient={SkeletonType.BOX}
              boxCount={10}
              height={50}
            />
          )}
        </Box>
        {arraySize >= limit && (
          <Link
            onClick={LoadMoreData}
            color="inherit"
            sx={{
              fontFamily: "Barlow",
              fontWeight: "500",
              fontSize: "20px",
              color: "#000",
              lineHeight: "24px",
              display: "flex",
              justifyContent: "end",
              cursor: "pointer",
            }}
          >
            More
          </Link>
        )}
      </Box>
    </Box>
  )
}
export default LinkedAccount
