import { Box, Typography } from "@mui/material"
import { PrimaryBtn } from "../../common/button/PrimaryBtn"
import PageHeading from "../../common/pageHeading/PageHeading"
import BadgeCoreLayout from "../badgeCoreLayout/BadgeCoreLayout"
import { SimpleBtn } from "../../common/button/SimpleBtn"
import CommonBox from "../commonBox/CommonBox"
import referralImg from "../../../statics/svgs/referralImg.svg"
import registrationImg from "../../../statics/svgs/registrationImg.svg"
import purchaseImg from "../../../statics/svgs/purchaseImg.svg"
import { InputField } from "../../common/inputfield/InputField"
import CustomDropDown from "../../common/customDropDown/CustomDropDown"
import { CONDITION, REFREE_INTERACTION } from "../../../core/models/Badge"
import { NavigationProps } from "../../../Navigation.types"
import withRouter from "../../../withRouter"
import { IBadgeCreateOrUpdate } from "../../../core/models/Badge"
import BadgeEventList from "../../../core/models/BadgeEventList"
import { BADGE_EVENT_TYPE } from '../../../core/models/BadgeEvent';
import BadgeEvent from "../../../core/models/BadgeEvent"
import TextUtils from "../../../core/utils/TextUtils"
import DropdownItem from "../../../core/models/DropdownItem"
import { useState } from "react"
import BadgeUtils from "../../../core/utils/BadgeUtils"

interface IProps {
  router: NavigationProps
  badge: IBadgeCreateOrUpdate
  badgeEventList: BadgeEventList
  onNextTapped(): void
  onPreviousTapped(): void
  onBadgeUpdate(field: string, value: any): void
  onBadgeMultipleFieldUpdate(items: any): void
}

function BadgeEarned(props: IProps) {
  const [selectedEvent, setSelectedEvent] = useState<BadgeEvent>(undefined)
  const [referralActive, setReferralActive] = useState(false)
  const [registrationActive, setRegistrationActive] = useState(false)
  const [purchaseActive, setPurchaseActive] = useState(false)

  const dataDropDown = [
    new DropdownItem(CONDITION.AND, CONDITION.AND),
    new DropdownItem(CONDITION.NONE, CONDITION.NONE.toUpperCase()),
    new DropdownItem(CONDITION.OR, CONDITION.OR),
  ]

  const isFormValidated = () => {
    const error = BadgeUtils.isStep4Validated(props.badge)
    console.log(error)
    if(error) {
        return false
    }
    return true
  }

  const renderBox = (badgeEvent: BadgeEvent) => {
    let commonBoxClassName = ""
    let isBoxSelected = false
    let boxActiveStyle = "cirlceActive"
    if (badgeEvent.eventType === BADGE_EVENT_TYPE.REFERRAL) {
      commonBoxClassName = "commonBox"
      isBoxSelected = referralActive
      boxActiveStyle = "cirlceActive"
    } else if (badgeEvent.eventType === BADGE_EVENT_TYPE.REGISTRATION) {
      commonBoxClassName = "commonBox noArrow"
      isBoxSelected = registrationActive
      boxActiveStyle = !referralActive ? "cirlceActive" : "active"
    } else if (badgeEvent.eventType === BADGE_EVENT_TYPE.PURCHASE) {
      commonBoxClassName = "commonBox noArrow"
      isBoxSelected = purchaseActive
      boxActiveStyle = boxActiveStyle = !referralActive
        ? "cirlceActive"
        : "active"
    }

    const onBadgeEventSelected = (badgeEvent: BadgeEvent, refereeInteraction: REFREE_INTERACTION | undefined) => {

      let sAssociation = undefined
      if(badgeEvent.eventType === BADGE_EVENT_TYPE.PURCHASE) {
        sAssociation = CONDITION.NONE
      }

  
      props.onBadgeMultipleFieldUpdate({
        ["badge_event"]: badgeEvent.id,
        ["badge_event_name"]: badgeEvent.eventType,
        ["referee_interaction"]: refereeInteraction,
        ["no_of_referee_registration"]: undefined,
        ["no_of_referee_transaction"]: undefined,
        ["no_of_transactions"]: undefined,
        ["association"]: sAssociation,
        ["transaction_amount"]: undefined,
      })
    }

    return (
      <Box className={commonBoxClassName} maxWidth="335px">
        <CommonBox
          heading={badgeEvent.getEventType()}
          imageSrc={boxImage(badgeEvent)}
          imgHeight="153px"
          imgWidth="191px"
          isSelected={isBoxSelected}
          activeStyle={boxActiveStyle}
          onClick={() => {
            if (badgeEvent.eventType === BADGE_EVENT_TYPE.REFERRAL) {
              setSelectedEvent(badgeEvent)
              onBadgeEventSelected(badgeEvent,undefined)
              setReferralActive(!referralActive)
              setRegistrationActive(false)
              setPurchaseActive(false)
            } else if (badgeEvent.eventType === BADGE_EVENT_TYPE.REGISTRATION) {
              if (!referralActive) {
                setSelectedEvent(badgeEvent)
                onBadgeEventSelected(badgeEvent,undefined)
              } else {
                onBadgeEventSelected(selectedEvent,REFREE_INTERACTION.REGISTRATION)
              }
              setRegistrationActive(true)
              setPurchaseActive(false)
            } else if (badgeEvent.eventType === BADGE_EVENT_TYPE.PURCHASE) {
              if (!referralActive) {
                setSelectedEvent(badgeEvent)
                onBadgeEventSelected(badgeEvent,undefined)
              } else {
                onBadgeEventSelected(selectedEvent,REFREE_INTERACTION.PURCHASE)
              }
              setPurchaseActive(true)
              setRegistrationActive(false)
            }
          }}
        />
        {badgeEvent.eventType === BADGE_EVENT_TYPE.REGISTRATION &&
          registrationActive && (
            <>
              {!referralActive ? (
                <></>
              ) : (
                <Box
                  className="registrationInputBox"
                  sx={{
                    marginTop: "22px",
                  }}
                >
                  <InputField
                    fieldType="numeric"
                    fieldLabel="No of Referee REGISTRATIONS"
                    placeholder="0"
                    value={props.badge.no_of_referee_registration}
                    onChange={(val: any) => {
                      props.onBadgeUpdate("no_of_referee_registration", val)
                    }}
                  />
                </Box>
              )}
            </>
          )}
        {badgeEvent.eventType === BADGE_EVENT_TYPE.PURCHASE &&
          purchaseActive && (
            <>
              {!referralActive ? (
                <>
                  <Box
                    className="registrationInputBox"
                    sx={{
                      marginTop: "22px",
                    }}
                  >
                    <InputField
                      fieldType="numeric"
                      fieldLabel="NO OF PURCHASES"
                      placeholder="0"
                      value={props.badge.no_of_transactions}
                      onChange={(val: any) => {
                        props.onBadgeUpdate("no_of_transactions", val)
                      }}
                    />
                  </Box>
                  <Box
                    className="registrationInputBox"
                    sx={{
                      marginTop: "22px",
                    }}
                  >
                    <CustomDropDown
                      fieldLabel="CONDITION"
                      dropDownItems={dataDropDown}
                      value={props.badge.association}
                      onChangEvent={(event: any) => {
                        props.onBadgeUpdate(
                          "association",
                          event.target.value as string
                        )
                      }}
                    />
                  </Box>
                  <Box
                    className="registrationInputBox"
                    sx={{
                      marginTop: "22px",
                    }}
                  >
                    <InputField
                      fieldType="currency"
                      fieldLabel="PURCHASE VALUE"
                      value={props.badge.transaction_amount}
                      onChange={(val: any) => {
                        props.onBadgeUpdate("transaction_amount", val)
                      }}
                    />
                  </Box>
                </>
              ) : (
                <Box
                  className="registrationInputBox"
                  sx={{
                    marginTop: "22px",
                  }}
                >
                  <InputField
                    fieldType="numeric"
                    fieldLabel="No of Referee Purchases"
                    placeholder="0"
                    value={props.badge.no_of_referee_transaction}
                    onChange={(val: any) => {
                      props.onBadgeUpdate("no_of_referee_transaction", val)
                    }}
                  />
                </Box>
              )}
            </>
          )}
      </Box>
    )
  }

  const boxImage = (badgeEvent: BadgeEvent) => {
    if (badgeEvent.eventType === BADGE_EVENT_TYPE.REFERRAL) {
      return referralImg
    }
    if (badgeEvent.eventType === BADGE_EVENT_TYPE.REGISTRATION) {
      return registrationImg
    }
    if (badgeEvent.eventType === BADGE_EVENT_TYPE.PURCHASE) {
      return purchaseImg
    }
    return null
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
          How is this badge earned?
        </Typography>
        <Box sx={{ display: "flex", gap: "57px", marginTop: "54px", flexWrap:"wrap" }}>
          {props.badgeEventList.badgeEvents.map((beEvent) =>
            renderBox(beEvent)
          )}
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
            onClick={() => {
              props.onNextTapped()
            }}
            buttonWidth="150px"
            disabled={!isFormValidated()}
          />
        </Box>
      </Box>
    </BadgeCoreLayout>
  )
}
export default withRouter(BadgeEarned)
