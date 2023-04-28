import Radio from "@mui/material/Radio"
import RadioGroup from "@mui/material/RadioGroup"
import FormControlLabel from "@mui/material/FormControlLabel"
import FormControl from "@mui/material/FormControl"
import { useEffect, useState } from "react"
import "./SelectAccount.scss"
import BankAccountList from "../../../core/models/BankAccountList"
import BankAccount from "../../../core/models/BankAccount"
interface IProps {
  pBankAccountList: BankAccountList
  onSelectBankAccountId(selectedBankAccountId: number): void
}

export default function SelectAccount(props: IProps) {

  const [value, setValue] = useState<number>(props.pBankAccountList.primaryBankAccount ? props.pBankAccountList.primaryBankAccount.bankAccountId : undefined)

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedBankAccountID = Number((event.target as HTMLInputElement).value)
    setValue(selectedBankAccountID)
    props.onSelectBankAccountId(selectedBankAccountID)
  }

  const setLabel = (data: any) => {
    let accountLastDigits = data.accountNumber.slice(-4)
    return (
      <>
        {data.bankName} {data.accountType} {accountLastDigits}
      </>
    )
  }

  useEffect(() => {
    if (props.pBankAccountList.primaryBankAccount) {
      setValue(props.pBankAccountList.primaryBankAccount.bankAccountId)
      props.onSelectBankAccountId(props.pBankAccountList.primaryBankAccount.bankAccountId)
    }
  }, [])

  return (
    <FormControl sx={{ width: "100%", marginBottom: "20px" }}>
      <RadioGroup
        value={value}
        onChange={handleChange}
        className="SelectAccount"
      >
        {props.pBankAccountList.bankAccounts.map(
          (data: BankAccount, index: number) => {
            return (
              <FormControlLabel
                key={index}
                value={data.bankAccountId}
                className={value == data.bankAccountId ? "active" : ""}
                control={<Radio />}
                label={setLabel(data)}
                labelPlacement="start"
              />
            )
          }
        )}
      </RadioGroup>
    </FormControl>
  )
}
