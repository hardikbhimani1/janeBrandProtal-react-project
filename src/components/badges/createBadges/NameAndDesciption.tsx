import { Typography } from "@mui/material"
import { Box } from "@mui/system"
import { PrimaryBtn } from "../../common/button/PrimaryBtn"
import { InputField } from "../../common/inputfield/InputField"
import PageHeading from "../../common/pageHeading/PageHeading"
import BadgeCoreLayout from "../badgeCoreLayout/BadgeCoreLayout"
import { useEffect } from "react"
import { SimpleBtn } from "../../common/button/SimpleBtn"
import InputTextArea from "../../common/inputfield/InputTextArea"
import TextUtils from "../../../core/utils/TextUtils"
import { NavigationProps } from "../../../Navigation.types"
import withRouter from "../../../withRouter"
import { IBadgeCreateOrUpdate } from "../../../core/models/Badge"
import BadgeUtils from "../../../core/utils/BadgeUtils"

interface IProps {
  router: NavigationProps
  badge: IBadgeCreateOrUpdate
  onNextTapped(): void
  onPreviousTapped(): void
  onBadgeUpdate(field: string, value: any): void
}

function NameAndDesciption(props: IProps) {

  useEffect(() => {
    
  }, [])

  const isFormValidated = () => {
    const error = BadgeUtils.isStep2Validated(props.badge)
    if(error) {
        return false
    }
    return true
  }

  return (
    <BadgeCoreLayout badge={props.badge}>
      <Box sx={{ minHeight: "785px" }}>
        <PageHeading label="NEW BADGE" />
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
          What do you want this badge to be called?
        </Typography>
        <Box sx={{ width: "480px", margin: "54px 0 40px 0" }}>
          <InputField
            fieldLabel="BADGE NAME"
            placeholder="Badge Name"
            value={props.badge.badge_title}
            onChange={(val: any) => {
              props.onBadgeUpdate("badge_title", val)
            }}
          />
        </Box>
        <Box sx={{ width: "480px" }}>
          <InputTextArea
            sx={{ width: "100%", maxWidth: "530px" }}
            hiddenLabel
            multiline
            value={props.badge.badge_desc}
            onChange={(e: any) => {
              props.onBadgeUpdate("badge_desc", e.target.value)
            }}
            rows={3}
            placeholder="Badge Details"
            inputTextAreaLabel="OPTIONAL: ADD A LONGER DESCRIPTION OF THIS BADGE"
          />
        </Box>
      </Box>
      <Box sx={{ display: "flex", marginTop: "25px" }}>
        <SimpleBtn label="PREVIOUS" onClick={() => props.onPreviousTapped()} />
        <Box sx={{ marginLeft: "50px" }}>
          <PrimaryBtn
            label="NEXT"
            onClick={() => props.onNextTapped()}
            buttonWidth="150px"
            disabled={!isFormValidated()}
          />
        </Box>
      </Box>
    </BadgeCoreLayout>
  )
}
export default withRouter(NameAndDesciption)
