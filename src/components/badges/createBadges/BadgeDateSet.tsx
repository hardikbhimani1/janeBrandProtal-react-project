import "./createBadge.scss"
import {
  Box,
  Checkbox,
  FormControlLabel,
  FormGroup,
  Typography,
} from "@mui/material"
import React, { useEffect, useState } from "react"
import PageHeading from "../../common/pageHeading/PageHeading"
import BasicDatePicker from "../../common/customeDatePicker/CustomeDatePicker"
import BadgeCoreLayout from "../badgeCoreLayout/BadgeCoreLayout"
import { SimpleBtn } from "../../common/button/SimpleBtn"
import { PrimaryBtn } from "../../common/button/PrimaryBtn"
import dayjs, { Dayjs } from "dayjs"
import { NavigationProps } from "../../../Navigation.types"
import withRouter from "../../../withRouter"
import { IBadgeCreateOrUpdate } from '../../../core/models/Badge';
import BadgeUtils from "../../../core/utils/BadgeUtils"

interface IProps {
  router: NavigationProps
  badge: IBadgeCreateOrUpdate
  onNextTapped(): void
  onPreviousTapped(): void
  onBadgeUpdate(field: string, value: any): void
  onBadgeMultipleFieldUpdate(items: any): void
}

const BadgeDateSet = (props: IProps) => {

  const [startDate, setStartDate] = useState<Dayjs | null>(dayjs())
  const [endDate, setEndDate] = useState<Dayjs | null>(dayjs("2099-12-31"))
  const [value, setValue] = React.useState("1")

  useEffect(() => {
    props.onBadgeMultipleFieldUpdate({
      ["validity_start_date"]: (startDate && startDate.isValid()) ? startDate.format('YYYY-MM-DD') : undefined,
      ["validity_end_date"]: (endDate && endDate.isValid()) ? endDate.format('YYYY-MM-DD') : undefined
    })
  },[startDate,endDate])

  const handleChange = (value: string) => {
    setValue(value)
    if (value === "1") {
      setEndDate(dayjs("2099-12-31"))
    } else {
      const year = dayjs().year() + 1
      const month = dayjs().month() + 1
      const date = dayjs().date()
      setEndDate(dayjs(`${year}-${month}-${date}`))
    }
  }
  
  const isFormValidated = () => {
    const error = BadgeUtils.isStep6Validated(props.badge)
    if(error) {
        return false
    }
    return true
  }

  return (
    <BadgeCoreLayout badge={props.badge}>
      <Box sx={{ minHeight: "785px" }}>
        <Box
          className="leftContent"
          sx={{
            maxWidth: "1133px",
            marginRight: "82px",
            width: "100%",
          }}
        >
          <PageHeading
            label="NEW BADGE"
            subHeading="Do you want to customize the dates that the badges starts and ends?"
          />

          <FormGroup
            className="singleSelectCheckbox"
            sx={{ marginTop: "56px" }}
          >
            <FormControlLabel
              sx={{ marginBottom: "35px" }}
              control={
                <Checkbox
                  onChange={() => handleChange("1")}
                  checked={value == "1"}
                />
              }
              label="Start now and end never"
            />
            <FormControlLabel
              control={
                <Checkbox
                  onChange={() => handleChange("2")}
                  checked={value == "2"}
                />
              }
              label="Customize dates"
            />
          </FormGroup>

          <Box
            className="customDatePicker"
            sx={{
              display: "flex",
              gap: "80px",
              marginTop: "45px",
              marginBottom: "26px",
            }}
          >
            <Box sx={{ maxWidth: "480px", width: "100%" }}>
              <BasicDatePicker
                onChange={(date: any) => {
                  setStartDate(date)
                }}
                value={startDate}
                minDate={dayjs()}
              />
              <Typography
                sx={{
                  fontFamily: "Bebas",
                  fontWeight: "400",
                  letterSpacing: "0.1em",
                  marginTop: "8px",
                  fontSize: "24px",
                  color: "#000",
                }}
              >
                START DATE
              </Typography>
            </Box>
            <Box sx={{ maxWidth: "480px", width: "100%" }}>
              <BasicDatePicker
                onChange={(date: any) => {
                  setEndDate(date)
                }}
                value={endDate}
                minDate={dayjs()}
              />
              <Typography
                sx={{
                  fontFamily: "Bebas",
                  fontWeight: "400",
                  letterSpacing: "0.1em",
                  marginTop: "8px",
                  fontSize: "24px",
                  color: "#000",
                }}
              >
                END DATE
              </Typography>
            </Box>
          </Box>
        </Box>
      </Box>

      <Box sx={{ display: "flex", marginTop: "25px" }}>
        <SimpleBtn
          label="PREVIOUS"
          onClick={() => {
            props.onPreviousTapped()
          }}
        />
        <Box sx={{ marginLeft: "50px" }}>
          <PrimaryBtn
            label="NEXT"
            disabled={!isFormValidated()}
            onClick={() => {
              props.onNextTapped()
            }}
            buttonWidth="150px"
          />
        </Box>
      </Box>
    </BadgeCoreLayout>
  )
}

export default withRouter(BadgeDateSet)
