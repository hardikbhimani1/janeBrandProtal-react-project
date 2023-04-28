import { Box, Typography } from "@mui/material"
import { useEffect, useState } from "react"
import { PrimaryBtn } from "../../common/button/PrimaryBtn"
import PageHeading from "../../common/pageHeading/PageHeading"
import BadgeCoreLayout from "../badgeCoreLayout/BadgeCoreLayout"
import { SimpleBtn } from "../../common/button/SimpleBtn"
import CommonBox from "../commonBox/CommonBox"
import registrationImg from "../../../statics/svgs/registrationImg.svg"
import purchaseImg from "../../../statics/svgs/purchaseImg.svg"
import { InputField } from "../../common/inputfield/InputField"
import { NavigationProps } from "../../../Navigation.types"
import withRouter from "../../../withRouter"
import {
  CONSUMER_ACTION,
  IBadgeCreateOrUpdate,
  INFLUENCER_PURCHASE,
  INFLUENCER_REGISTRATION,
} from "../../../core/models/Badge"
import BadgeEventList from "../../../core/models/BadgeEventList"
import TextUtils from "../../../core/utils/TextUtils"
import BadgeEvent, { BADGE_EVENT_TYPE } from "../../../core/models/BadgeEvent"
import CustomAutoComplete from "../../common/autocomplete/CustomAutoComplete"
import InfluencerList from '../../../core/models/InfluencerList';
import BadgeService from "../../../services/BadgeService"
import { ApiError } from "../../../core/webservice/ApiError"
import BadgeUtils from "../../../core/utils/BadgeUtils"
import Influencer, { IInfluencer } from "../../../core/models/Influencer"
import CustomAutoCompleteMultiple from "../../common/autocomplete/CustomAutoCompleteMultiple"
import DropdownItem from "../../../core/models/DropdownItem"

interface IProps {
  router: NavigationProps
  badge: IBadgeCreateOrUpdate
  badgeEventList: BadgeEventList
  onNextTapped(): void
  onPreviousTapped(): void
  onBadgeUpdate(field: string, value: any): void
  onBadgeMultipleFieldUpdate(items: any): void
}

function BadgeEarnedInfluencer(props: IProps) {
  const [selectedEvent, setSelectedEvent] = useState<BadgeEvent>(undefined)

  const [selectInfluencer, setSelectInfluencer] = useState("")

  const [registrationActive, setRegistrationActive] = useState(false)
  const [everyRegistrationActive, setEveryRegistrationActive] = useState(false)
  const [onDefinedRegistrationActive, setOnDefinedRegistrationActive] = useState(false)

  const [purchaseActive, setPurchaseActive] = useState(false)
  const [everyPurchaseActive, setEveryPurchaseActive] = useState(false)
  const [onDefinedPurchaseActive, setOnDefinedPurchaseActive] = useState(false)

  const infList = new InfluencerList()
  infList.initWithDefault()
  const [influencerList, setInfluencerList] = useState<InfluencerList>(infList)

  const registrationEvent = props.badgeEventList.getRegistrationEvent()
  const purchaseEvent = props.badgeEventList.getPurchaseEvent()

  useEffect(() => {
    setRegistrationActive(false)
    setPurchaseActive(false)
    setEveryRegistrationActive(false)
    setOnDefinedRegistrationActive(false)
    setEveryPurchaseActive(false)
    setOnDefinedPurchaseActive(false)

    if(!props.badge.badge_event_name || TextUtils.isEmpty(props.badge.badge_event_name)) {
      // NO Trigger selected
    } else if(props.badge.badge_event_name === registrationEvent.getEventType()) {
      // Registration event selected
      setRegistrationActive(true)
      if(props.badge.influence_enrollment && props.badge.influence_enrollment === INFLUENCER_REGISTRATION.EVERY) {
        setEveryRegistrationActive(true)
      } else if(props.badge.influence_enrollment && props.badge.influence_enrollment === INFLUENCER_REGISTRATION.ON_DEFINED) {
        setOnDefinedRegistrationActive(true)
      }
    } else if(props.badge.badge_event_name === purchaseEvent.getEventType()) {
      // Registration event selected
      setPurchaseActive(true)
      if(props.badge.influence_purchase && props.badge.influence_purchase === INFLUENCER_PURCHASE.EVERY) {
        setEveryPurchaseActive(true)
      } else if(props.badge.influence_purchase && props.badge.influence_purchase === INFLUENCER_PURCHASE.ON_DEFINED) {
        setOnDefinedPurchaseActive(true)
      }
    }
  },[])

  const handleSearchInfluencer = (val: any) => {
    if(!val || (val && val.length === 0)) {
      setInfluencerList(infList)
      return;
    }
    BadgeService.searchInfluencer(val)
    .then((result) => {
      setInfluencerList(result)
    })
    .catch((apiError: ApiError) => {

    })
  }

  const isFormValidated = () => {
    const error = BadgeUtils.isStep4Validated(props.badge)
    if(error) {
        return false
    }
    return true
  }

  

  return (
    <BadgeCoreLayout badge={props.badge}>
      <Box sx={{ minHeight: "785px" }}>
        <PageHeading label="NEW BADGE" subHeading="Select Influencer" />
        <Box width="486px" marginBottom="36px" marginTop="24px">
          <CustomAutoCompleteMultiple
            selectedValues={DropdownItem.getSelectedDropDowns(props.badge.influencers)}
            dropDownItems={influencerList.getDropDownDataArr()}
            onSearchText={handleSearchInfluencer}
            onSelectedItems={(items) => {
              props.onBadgeMultipleFieldUpdate({
                ["influencer_ids"]: Influencer.getInfluencerIDs(items),
                ["influencers"]: Influencer.getInfluencerFromDropDown(items),
              })
            }}
          />
        </Box>
        <Typography
          sx={{
            fontFamily: "Barlow",
            fontWeight: "600",
            letterSpacing: "0.1em",
            fontSize: "22px",
            color: "#4A4A4A",
            fontStyle: "normal",
          }}
        >
          On which consumer action this badge is earned?
        </Typography>
        <Box sx={{ display: "flex", gap: "57px", marginTop: "54px", flexWrap:"wrap" }}>
          {registrationEvent && !purchaseActive && (
            <Box
              className="commonBox"
              gap={registrationActive && "57px"}
              display={registrationActive && "flex"}
              maxWidth={!registrationActive ? "335px" : "100%"}
              flexWrap="wrap"
            >
              <CommonBox
                heading={registrationEvent.getEventType()}
                imageSrc={registrationImg}
                imgHeight="155px"
                imgWidth="129px"
                isSelected={registrationActive}
                activeStyle="cirlceActive"
                onClick={() => {
                  const isRegSelected = !registrationActive
                  setSelectedEvent(
                    isRegSelected ? registrationEvent : undefined
                  )
                  setRegistrationActive(isRegSelected)
                  setEveryRegistrationActive(false)
                  setOnDefinedRegistrationActive(false)

                  props.onBadgeMultipleFieldUpdate({
                    ["badge_event"]:isRegSelected ? registrationEvent.id : undefined,
                    ["badge_event_name"]:isRegSelected ? registrationEvent.eventType : undefined,
                    ["consumer_action"]: isRegSelected
                      ? CONSUMER_ACTION.REGISTRATION
                      : undefined,
                    ["influence_enrollment"]: undefined,
                    ["influence_purchase"] : undefined,
                    ["influencer_count"]: undefined,
                    ["transaction_eligibility_amount"]: undefined,
                  })
                }}
              />
              {registrationActive && (
                <>
                  <Box width={"335px"}>
                    <CommonBox 
                      heading="EVERY REGISTRATION"
                      mTop="-10px"
                      imageSrc={registrationImg}
                      imgHeight="155px"
                      imgWidth="129px"
                      isSelected={everyRegistrationActive}
                      onClick={() => {
                        const isEveryRegActive = !everyRegistrationActive
                        setEveryRegistrationActive(isEveryRegActive)
                        setOnDefinedRegistrationActive(false)
                        props.onBadgeMultipleFieldUpdate({
                          ["influence_purchase"]: undefined,
                          ["influence_enrollment"]: isEveryRegActive
                            ? INFLUENCER_REGISTRATION.EVERY
                            : undefined,
                          ["influencer_count"]: undefined,
                          ["transaction_eligibility_amount"]: undefined,
                        })
                      }}
                    />
                    {everyRegistrationActive && (
                      <Box
                        className="registrationInputBox"
                        sx={{
                          marginTop: "22px",
                        }}
                      >
                        <InputField
                          fieldType="numeric"
                          fieldLabel="No of REGISTRATIONS"
                          placeholder="0"
                          value={props.badge.influencer_count}
                          onChange={(val: any) => {
                            props.onBadgeUpdate(
                              "influencer_count",
                              val
                            )
                          }}
                        />
                      </Box>
                    )}
                  </Box>
                  <Box width={"335px"}>
                    <CommonBox
                      heading="ON DEFINED REGISTRATION"
                      mTop="-10px"
                      imageSrc={registrationImg}
                      imgHeight="155px"
                      imgWidth="129px"
                      isSelected={onDefinedRegistrationActive}
                      onClick={() => {
                        const isOnDefRegActive = !onDefinedRegistrationActive
                        setOnDefinedRegistrationActive(isOnDefRegActive)
                        setEveryRegistrationActive(false)
                        props.onBadgeMultipleFieldUpdate({
                          ["influence_purchase"]: undefined,
                          ["influence_enrollment"]: isOnDefRegActive
                            ? INFLUENCER_REGISTRATION.ON_DEFINED
                            : undefined,
                          ["influencer_count"]: undefined,
                          ["transaction_eligibility_amount"]: undefined,
                        })
                      }}
                    />
                    {onDefinedRegistrationActive && (
                      <Box
                        className="registrationInputBox"
                        sx={{
                          marginTop: "22px",
                        }}
                      >
                        <InputField
                          fieldType="numeric"
                          fieldLabel="No of REGISTRATIONS"
                          placeholder="0"
                          value={props.badge.influencer_count}
                          onChange={(val: any) => {
                            props.onBadgeUpdate(
                              "influencer_count",
                              val
                            )
                          }}
                        />
                      </Box>
                    )}
                  </Box>
                </>
              )}
            </Box>
          )}
          {purchaseEvent && !registrationActive && (
            <Box
              gap={purchaseActive && "57px"}
              display={purchaseActive && "flex"}
              maxWidth={!purchaseActive ? "335px" : "100%"}
              className="commonBox"
              flexWrap="wrap"
            >
              <CommonBox
                heading={purchaseEvent.getEventType()}
                imageSrc={purchaseImg}
                imgHeight="136px"
                imgWidth="146px"
                isSelected={purchaseActive}
                activeStyle="cirlceActive"
                onClick={() => {
                  const isPurSelected = !purchaseActive
                  setSelectedEvent(isPurSelected ? purchaseEvent : undefined)
                  setPurchaseActive(isPurSelected)
                  setEveryPurchaseActive(false)
                  setOnDefinedPurchaseActive(false)

                  props.onBadgeMultipleFieldUpdate({
                    ["badge_event"]:isPurSelected ? purchaseEvent.id : undefined,
                    ["badge_event_name"]:isPurSelected ? purchaseEvent.eventType : undefined,
                    ["consumer_action"]: isPurSelected
                      ? CONSUMER_ACTION.PURCHASE
                      : undefined,
                    ["influence_enrollment"]: undefined,
                    ["influence_purchase"] : undefined,
                    ["influencer_count"]: undefined,
                    ["transaction_eligibility_amount"]: undefined,
                  })
                }}
              />
              {purchaseActive && (
                <>
                  <Box width={"335px"}>
                    <CommonBox 
                      heading="EVERY PURCHASE"
                      mTop="-10px"
                      imageSrc={purchaseImg}
                      imgHeight="136px"
                      imgWidth="146px"
                      isSelected={everyPurchaseActive}
                      onClick={() => {
                        const isEveryPurchaseActive = !everyPurchaseActive
                        setEveryPurchaseActive(isEveryPurchaseActive)
                        setOnDefinedPurchaseActive(false)
                        props.onBadgeMultipleFieldUpdate({
                          ["influence_enrollment"]: undefined,
                          ["influence_purchase"]: isEveryPurchaseActive
                            ? INFLUENCER_PURCHASE.EVERY
                            : undefined,
                          ["influencer_count"]: undefined,
                          ["transaction_eligibility_amount"]: undefined,
                        })
                      }}
                    />
                    {everyPurchaseActive && (
                      <>
                        <Box
                          className="purchaseInputBox"
                          sx={{
                            marginTop: "22px",
                          }}
                        >
                          <InputField
                            fieldType="numeric"
                            fieldLabel="No OF PURCHASES"
                            placeholder="0"
                            value={props.badge.influencer_count}
                            onChange={(val: any) => {
                              props.onBadgeUpdate(
                                "influencer_count",
                                val
                              )
                            }}
                          />
                        </Box>
                        <Box
                          className="purchaseInputBox"
                          sx={{
                            marginTop: "22px",
                          }}
                        >
                          <InputField
                            fieldType="currency"
                            fieldLabel="PURCHASE VALUE"
                            value={props.badge.transaction_eligibility_amount}
                            onChange={(val: any) => {
                              props.onBadgeUpdate(
                                "transaction_eligibility_amount",
                                val
                              )
                            }}
                          />
                        </Box>
                      </>
                    )}
                  </Box>
                  <Box width="335px">
                    <CommonBox 
                      heading="ON DEFINED PURCHASE"
                      mTop="-10px"
                      imageSrc={purchaseImg}
                      imgHeight="136px"
                      imgWidth="146px"
                      isSelected={onDefinedPurchaseActive}
                      onClick={() => {
                        const isOnDefPurchaseActive = !onDefinedPurchaseActive
                        setOnDefinedPurchaseActive(isOnDefPurchaseActive)
                        setEveryPurchaseActive(false)
                        props.onBadgeMultipleFieldUpdate({
                          ["influence_enrollment"]: undefined,
                          ["influence_purchase"]: isOnDefPurchaseActive
                            ? INFLUENCER_PURCHASE.ON_DEFINED
                            : undefined,
                          ["influencer_count"]: undefined,
                          ["transaction_eligibility_amount"]: undefined,
                        })
                      }}
                    />
                    {onDefinedPurchaseActive && (
                      <>
                        <Box
                          className="purchaseOnDefinedInputBox"
                          sx={{
                            marginTop: "22px",
                          }}
                        >
                          <InputField
                            fieldType="numeric"
                            fieldLabel="NO OF PURCHASES"
                            placeholder="0"
                            value={props.badge.influencer_count}
                            onChange={(val: any) => {
                              props.onBadgeUpdate(
                                "influencer_count",
                                val
                              )
                            }}
                          />
                        </Box>
                        <Box
                          className="purchaseOnDefinedInputBox"
                          sx={{
                            marginTop: "22px",
                          }}
                        >
                          <InputField
                            fieldType="currency"
                            fieldLabel="PURCHASE VALUE"
                            value={props.badge.transaction_eligibility_amount}
                            onChange={(val: any) => {
                              props.onBadgeUpdate(
                                "transaction_eligibility_amount",
                                val
                              )
                            }}
                          />
                        </Box>
                      </>
                    )}
                  </Box>
                </>
              )}
            </Box>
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
            buttonWidth="150px"
            disabled={!isFormValidated()}
            onClick={() => {
              props.onNextTapped()
            }}
          />
        </Box>
      </Box>
    </BadgeCoreLayout>
  )
}
export default withRouter(BadgeEarnedInfluencer)
