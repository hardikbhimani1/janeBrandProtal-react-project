import { Typography } from "@mui/material"
import { Box } from "@mui/system"
import { useEffect, useState } from "react"
import dayjs, { Dayjs } from "dayjs"
import PageHeading from "../../common/pageHeading/PageHeading"
import { InputField } from "../../common/inputfield/InputField"
import UploadLogo from "../../setup/UploadLogo"
import { PrimaryBtn } from "../../common/button/PrimaryBtn"
import BasicDatePicker from "../../common/customeDatePicker/CustomeDatePicker"
import { OptionBtn } from "../../common/button/OptionBtn"
import InputTextArea from "../../common/inputfield/InputTextArea"
import { SimpleBtn } from "../../common/button/SimpleBtn"
import {
  BADGE_FOR,
  BENEFIT_TYPE,
  CONDITION,
  IBadgeCreateOrUpdate,
  REFERRALDATA,
  REFREE_INTERACTION,
} from "../../../core/models/Badge"
import { NavigationProps } from "../../../Navigation.types"
import BadgeEventList from "../../../core/models/BadgeEventList"
import withRouter from "../../../withRouter"
import BadgeEvent, { BADGE_EVENT_TYPE } from "../../../core/models/BadgeEvent"
import CustomAutoComplete from "../../common/autocomplete/CustomAutoComplete"
import DealList from "../../../core/models/DealList"
import BadgeService from "../../../services/BadgeService"
import { ApiError } from "../../../core/webservice/ApiError"
import BadgeUtils from "../../../core/utils/BadgeUtils"
import CustomDropDown from "../../common/customDropDown/CustomDropDown"
import DropdownItem from '../../../core/models/DropdownItem';
import {
  INFLUENCER_REGISTRATION,
  INFLUENCER_PURCHASE,
} from "../../../core/models/Badge"
import InfluencerList from "../../../core/models/InfluencerList"
import CommonService from "../../../services/CommonService"
import Influencer, { IInfluencer } from '../../../core/models/Influencer';
import CustomAutoCompleteMultiple from "../../common/autocomplete/CustomAutoCompleteMultiple"

const consumerReferralTriggers = [
  new DropdownItem(REFERRALDATA.REGISTRATION, REFERRALDATA.REGISTRATION),
  new DropdownItem(REFERRALDATA.PURCHASE, REFERRALDATA.PURCHASE),
]
const conditionArray = [
  new DropdownItem(CONDITION.AND, CONDITION.AND),
  new DropdownItem(CONDITION.NONE, CONDITION.NONE.toUpperCase()),
  new DropdownItem(CONDITION.OR, CONDITION.OR),
]
const infRegistrationTriggers = [
  new DropdownItem(INFLUENCER_REGISTRATION.EVERY, "EVERY REGISTRATION"),
  new DropdownItem(
    INFLUENCER_REGISTRATION.ON_DEFINED,
    "ON DEFINED REGISTRATION"
  ),
]
const infPurchaseTriggers = [
  new DropdownItem(INFLUENCER_PURCHASE.EVERY, "EVERY PURCHASE"),
  new DropdownItem(INFLUENCER_PURCHASE.ON_DEFINED, "ON DEFINED PURCHASE"),
]

interface IProps {
  router: NavigationProps
  badge: IBadgeCreateOrUpdate
  badgeEventList: BadgeEventList
  isLoading: boolean
  onNextTapped(): void
  onPreviousTapped(): void
  onBadgeUpdate(field: string, value: any): void
  onBadgeMultipleFieldUpdate(items: any): void
}

const BadgeDataPreview = (props: IProps) => {
  const [triggerFlag, setTriggerFlag] = useState({
    referral: props.badge.badge_event_name === BADGE_EVENT_TYPE.REFERRAL,
    registration:
      props.badge.badge_event_name === BADGE_EVENT_TYPE.REGISTRATION,
    purchase: props.badge.badge_event_name === BADGE_EVENT_TYPE.PURCHASE,
  })

  const [referralConditions, setReferralConditions] = useState(
    consumerReferralTriggers
  )
  const [selectedReferralConditions, setSelectedReferralConditions] = useState(
    consumerReferralTriggers[0].name
  )

  const[isLogoUploading, setLogoUploading] = useState(false)

  const getTriggerAction = (badge: IBadgeCreateOrUpdate) => {
    let defTriggerAction = undefined
    if (badge.badge_for === BADGE_FOR.INFLUENCER) {
      if (
        badge.badge_event_name === BADGE_EVENT_TYPE.REGISTRATION &&
        badge.influence_enrollment
      ) {
        defTriggerAction = badge.influence_enrollment
      } else if (
        badge.badge_event_name === BADGE_EVENT_TYPE.PURCHASE &&
        badge.influence_purchase
      ) {
        defTriggerAction = badge.influence_purchase
      }
    } else {
      if (
        badge.badge_event_name === BADGE_EVENT_TYPE.REFERRAL &&
        badge.no_of_referee_registration
      ) {
        defTriggerAction = REFERRALDATA.REGISTRATION
      } else if (
        badge.badge_event_name === BADGE_EVENT_TYPE.REFERRAL &&
        badge.no_of_referee_transaction
      ) {
        defTriggerAction = REFERRALDATA.PURCHASE
      }
    }
    return defTriggerAction
  }

  const triggerAction = getTriggerAction(props.badge)
  const [selectedTriggerAction, setSelectedTriggerAction] =
    useState(triggerAction)

  const [startDate, setStartDate] = useState<Dayjs | null>(
    dayjs(props.badge.validity_start_date)
  )
  const [endDate, setEndDate] = useState<Dayjs | null>(
    dayjs(props.badge.validity_end_date)
  )

  const dList = new DealList()
  dList.initWithDefault()
  const [dealList, setDealList] = useState<DealList>(dList)

  const infList = new InfluencerList()
  infList.initWithDefault()
  const [influencerList, setInfluencerList] = useState<InfluencerList>(infList)

  useEffect(() => {
    setTriggerFlag({
      referral: props.badge.badge_event_name === BADGE_EVENT_TYPE.REFERRAL,
      registration:
        props.badge.badge_event_name === BADGE_EVENT_TYPE.REGISTRATION,
      purchase: props.badge.badge_event_name === BADGE_EVENT_TYPE.PURCHASE,
    })

    props.onBadgeMultipleFieldUpdate({
      ["validity_start_date"]:
        startDate && startDate.isValid()
          ? startDate.format("YYYY-MM-DD")
          : undefined,
      ["validity_end_date"]:
        endDate && endDate.isValid() ? endDate.format("YYYY-MM-DD") : undefined,
    })
  }, [startDate, endDate])

  const handleSearchInfluencer = (val: any) => {
    if (!val || (val && val.length === 0)) {
      setInfluencerList(infList)
      return
    }
    BadgeService.searchInfluencer(val)
      .then((result) => {
        setInfluencerList(result)
      })
      .catch((apiError: ApiError) => {})
  }

  const handleSearchBrandDeals = (val: any) => {
    if (!val || (val && val.length === 0)) {
      setDealList(dList)
      return
    }
    BadgeService.searchBrandDeal(val)
      .then((result) => {
        setDealList(result)
      })
      .catch((apiError: ApiError) => {})
  }

  const isFormValidated = () => {
    const error = BadgeUtils.isFormValidated(props.badge)
    if (error) {
      console.log('isFormValidated =>'+error.message)
      return false
    }
    return true
  }

  const uploadLogoCall = (file: any) => {
    setLogoUploading(true)
    CommonService.uploadImage(file)
    .then((fid) => {
      setLogoUploading(false)
      props.onBadgeMultipleFieldUpdate({
        ["badge_logo_file"]: file,
        ["badge_image_fid"]: fid
      })
      // props.onBadgeUpdate("badge_logo_file", file)
    }).catch((apiError: ApiError) => {
      setLogoUploading(false)
    })
  }

  console.log("propsopr", props.badgeEventList.badgeEvents)

  const onBadgeEventSelected = (badgeEvent: BadgeEvent) => {
    if (props.badge.badge_for === BADGE_FOR.CONSUMER) {
      // CONSUMER
      let sAssociation = props.badge.association
        ? CONDITION.NONE
        : props.badge.association

      props.onBadgeMultipleFieldUpdate({
        ["badge_event"]: badgeEvent.id,
        ["badge_event_name"]: badgeEvent.eventType,
        ["no_of_referee_registration"]: props.badge.no_of_referee_registration,
        ["no_of_referee_transaction"]: props.badge.no_of_referee_transaction,
        ["no_of_transactions"]: props.badge.no_of_transactions,
        ["association"]: sAssociation,
        ["transaction_amount"]: props.badge.transaction_amount,
      })
    } else {
      // INFLUENCER

      props.onBadgeMultipleFieldUpdate({
        ["badge_event"]: badgeEvent.id,
        ["badge_event_name"]: badgeEvent.eventType,
        ["consumer_action"]: props.badge.consumer_action,
        ["influence_enrollment"]: props.badge.influence_enrollment,
        ["influence_purchase"]: props.badge.influence_purchase,
        ["influencer_count"]: props.badge.influencer_count,
        ["transaction_eligibility_amount"]:
          props.badge.transaction_eligibility_amount,
      })
    }
  }

  const onTriggerActionSelected = (action: string) => {
    if (props.badge.badge_for === BADGE_FOR.CONSUMER) {
      if (action === REFERRALDATA.REGISTRATION) {
        setSelectedTriggerAction(action)
        props.onBadgeMultipleFieldUpdate({
          ["referee_interaction"]: REFREE_INTERACTION.REGISTRATION,
        })
      } else if (action === REFERRALDATA.PURCHASE) {
        setSelectedTriggerAction(action)
        props.onBadgeMultipleFieldUpdate({
          ["referee_interaction"]: REFREE_INTERACTION.PURCHASE,
        })
      } else {
        setSelectedTriggerAction(undefined)
        props.onBadgeMultipleFieldUpdate({
          ["referee_interaction"]: undefined,
        })
      }
    } else {
      let isRegistrationTrigger = false
      let isPurchaseTrigger = false
      if (action === INFLUENCER_REGISTRATION.EVERY) {
        setSelectedTriggerAction(action)
        isRegistrationTrigger = true
      } else if (action === INFLUENCER_REGISTRATION.ON_DEFINED) {
        setSelectedTriggerAction(action)
        isRegistrationTrigger = true
      } else if (action === INFLUENCER_PURCHASE.EVERY) {
        setSelectedTriggerAction(action)
        isPurchaseTrigger = true
      } else if (action === INFLUENCER_PURCHASE.ON_DEFINED) {
        setSelectedTriggerAction(action)
        isPurchaseTrigger = true
      } else {
        setSelectedTriggerAction(undefined)
      }
      props.onBadgeMultipleFieldUpdate({
        ["influence_enrollment"]: isRegistrationTrigger ? action : undefined,
        ["influence_purchase"]: isPurchaseTrigger ? action : undefined,
        ["influencer_count"]: props.badge.influencer_count,
        ["transaction_eligibility_amount"]:
          props.badge.transaction_eligibility_amount,
      })
    }
  }

  const renderReferralFields = () => {
    return (
      <Box className="registrationEditBox">
        <Box>
          <CustomDropDown
            fieldLabel="Referral condition"
            placeholder={"--Select trigger--"}
            dropDownItems={referralConditions}
            value={selectedTriggerAction}
            onChangEvent={(event: any) => {
              onTriggerActionSelected(event.target.value as string)
            }}
          />
          {selectedTriggerAction === REFERRALDATA.REGISTRATION && (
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
          {selectedTriggerAction === REFERRALDATA.PURCHASE && (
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
        </Box>
      </Box>
    )
  }

  const renderRegistrationFields = () => {
    if (props.badge.badge_for === BADGE_FOR.INFLUENCER) {
      return (
        <Box className="registrationEditBox">
          <Box>
            <CustomDropDown
              fieldLabel="Referral condition"
              placeholder={"--Select trigger--"}
              dropDownItems={infRegistrationTriggers}
              value={selectedTriggerAction}
              onChangEvent={(event: any) => {
                onTriggerActionSelected(event.target.value as string)
              }}
            />
            {selectedTriggerAction === INFLUENCER_REGISTRATION.EVERY && (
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
                    props.onBadgeUpdate("influencer_count", val)
                  }}
                />
              </Box>
            )}
            {selectedTriggerAction === INFLUENCER_REGISTRATION.ON_DEFINED && (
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
                    props.onBadgeUpdate("influencer_count", val)
                  }}
                />
              </Box>
            )}
          </Box>
        </Box>
      )
    }
    return null
  }

  const renderPurchaseFields = () => {
    if (props.badge.badge_for === BADGE_FOR.INFLUENCER) {
      return (
        <Box className="registrationEditBox">
          <Box>
            <CustomDropDown
              fieldLabel="Referral condition"
              placeholder={"--Select trigger--"}
              dropDownItems={infPurchaseTriggers}
              value={selectedTriggerAction}
              onChangEvent={(event: any) => {
                onTriggerActionSelected(event.target.value as string)
              }}
            />
            {selectedTriggerAction === INFLUENCER_PURCHASE.EVERY && (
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
                      props.onBadgeUpdate("influencer_count", val)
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
                      props.onBadgeUpdate("transaction_eligibility_amount", val)
                    }}
                  />
                </Box>
              </>
            )}
            {selectedTriggerAction === INFLUENCER_PURCHASE.ON_DEFINED && (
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
                      props.onBadgeUpdate("influencer_count", val)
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
                      props.onBadgeUpdate("transaction_eligibility_amount", val)
                    }}
                  />
                </Box>
              </>
            )}
          </Box>
        </Box>
      )
    }
    return (
      <Box className="purchaseEditBox">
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
              dropDownItems={conditionArray}
              value={props.badge.association}
              onChangEvent={(event: any) => {
                props.onBadgeUpdate("association", event.target.value as string)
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
      </Box>
    )
  }

  return (
    <Box className="badgeDataPreview">
      <PageHeading
        label={props.badge && props.badge.badge_id ? "EDIT BADGE" : "NEW BADGE"}
        subHeading="Please review the badge specifications and finalize."
      />
      <Box
        className="badgeSelectedDetails"
        display="flex"
        gap="12%"
        marginTop="62px"
      >
        <Box className="badgeSelectedDetailsLeft" width="100%" maxWidth="631px">
          <Box className="badgeFor" marginBottom="52px">
            <Typography
              sx={{
                fontFamily: "Barlow",
                fontWeight: "600",
                letterSpacing: "0.1em",
                fontSize: "22px",
                color: "#000000",
                fontStyle: "normal",
                textAlign: "left",
                marginBottom: "21px",
              }}
            >
              Badge For
            </Typography>
            <Box display="flex" gap="28px">
              <OptionBtn
                title="INFLUENCER"
                buttonWidth="142px"
                selected={props.badge.badge_for === BADGE_FOR.INFLUENCER}
                disabled={true}
                onClick={(e: any) => {}}
              />
              <OptionBtn
                title="CONSUMER"
                buttonWidth="142px"
                selected={props.badge.badge_for === BADGE_FOR.CONSUMER}
                disabled={true}
                onClick={(e: any) => {}}
              />
            </Box>
          </Box>
          <Box className="badgeCalled" marginBottom="52px">
            <Typography
              sx={{
                fontFamily: "Barlow",
                fontWeight: "600",
                letterSpacing: "0.1em",
                fontSize: "20px",
                color: "#000000",
                fontStyle: "normal",
                textAlign: "left",
                marginBottom: "18px",
              }}
            >
              What do you want this BADGE to be called?
            </Typography>
            <InputField
              fieldLabel="BADGE NAME"
              placeholder="Badge Name"
              value={props.badge.badge_title}
              onChange={(val: any) => props.onBadgeUpdate("badge_title", val)}
            />
          </Box>
          <Box className="badgeDescription" marginBottom="61px">
            <Typography
              sx={{
                fontFamily: "Barlow",
                fontWeight: "600",
                letterSpacing: "0.1em",
                fontSize: "20px",
                color: "#000000",
                fontStyle: "normal",
                textAlign: "left",
                marginBottom: "22px",
              }}
            >
              OPTIONAL: Add a longer description of this badge
            </Typography>
            <InputTextArea
              value={props.badge.badge_desc}
              onChange={(e: any) =>
                props.onBadgeUpdate("badge_desc", e.target.value)
              }
              rows={4}
              placeholder="You have earned this badge for making referee do transaction worth $50"
            />
          </Box>

          <Box className="badgeBenefitType" marginBottom="58px">
            <Typography
              sx={{
                fontFamily: "Barlow",
                fontWeight: "600",
                letterSpacing: "0.1em",
                fontSize: "20px",
                color: "#000000",
                fontStyle: "normal",
                textAlign: "left",
                marginBottom: "22px",
              }}
            >
              Benefit Type
            </Typography>
            <Box display="flex" gap="28px" flexWrap="wrap">
              <OptionBtn
                title="CASHBACK"
                buttonWidth="220px"
                selected={props.badge.benefit_type === BENEFIT_TYPE.CASHBACK}
                onClick={(e: any) => {
                  props.onBadgeMultipleFieldUpdate({
                    ["benefit_type"]: BENEFIT_TYPE.CASHBACK,
                    ["benefit_node_id"]: undefined,
                  })
                }}
              />
              <OptionBtn
                title="BRAND DISCOUNTS"
                buttonWidth="220px"
                selected={props.badge.benefit_type === BENEFIT_TYPE.BRAND_DEALS}
                onClick={(e: any) => {
                  props.onBadgeMultipleFieldUpdate({
                    ["benefit_type"]: BENEFIT_TYPE.BRAND_DEALS,
                    ["cashback_amount"]: undefined,
                  })
                }}
              />
              <OptionBtn
                title="NONE"
                buttonWidth="220px"
                selected={props.badge.benefit_type === BENEFIT_TYPE.NONE}
                onClick={(e: any) => {
                  props.onBadgeMultipleFieldUpdate({
                    ["benefit_type"]: BENEFIT_TYPE.NONE,
                    ["benefit_node_id"]: undefined,
                    ["cashback_amount"]: undefined,
                  })
                }}
              />
              <OptionBtn
                title="LOYALTY POINTS"
                buttonWidth="220px"
                selected={false}
                disabled={true}
                onClick={(e: any) => {}}
              />
              <OptionBtn
                title="POINTS MULTIPLIER"
                buttonWidth="220px"
                selected={false}
                disabled={true}
                onClick={(e: any) => {}}
              />
              <OptionBtn
                title="PRODUCT DISCOUNTS"
                buttonWidth="220px"
                selected={false}
                disabled={true}
                onClick={(e: any) => {}}
              />
            </Box>
          </Box>
          {props.badge.benefit_type === BENEFIT_TYPE.BRAND_DEALS && (
            <Box className="badgeBenefitTitle" marginBottom="45px">
              <Typography
                sx={{
                  fontFamily: "Barlow",
                  fontWeight: "600",
                  letterSpacing: "0.1em",
                  fontSize: "20px",
                  color: "#000000",
                  fontStyle: "normal",
                  textAlign: "left",
                  marginBottom: "15px",
                }}
              >
                Benefit Title
              </Typography>
              <Box
                className="brandDiscountInputBox"
                sx={{
                  marginTop: "18px",
                }}
              >
                <CustomAutoComplete
                  fieldTitle="BRAND DEALS"
                  defaultValue={
                    props.badge.benefit_deal
                      ? props.badge.benefit_deal.deal_title
                      : props.badge.benefit_node_title ? props.badge.benefit_node_title : ""
                  }
                  dropDownItems={dealList.getDropDownDataArr()}
                  onSearchText={handleSearchBrandDeals}
                  onSelectedItem={(dItem) => {
                    props.onBadgeMultipleFieldUpdate({
                      ["benefit_node_id"]:(dItem) ? dItem.id : undefined,
                      ["benefit_node_title"]:(dItem) ? dItem.name : undefined,
                    })
                  }}
                />
              </Box>
            </Box>
          )}
          {props.badge.benefit_type === BENEFIT_TYPE.CASHBACK && (
            <Box className="badgeBenefitAmount" marginBottom="45px">
              <Typography
                sx={{
                  fontFamily: "Barlow",
                  fontWeight: "600",
                  letterSpacing: "0.1em",
                  fontSize: "20px",
                  color: "#000000",
                  fontStyle: "normal",
                  textAlign: "left",
                  marginBottom: "15px",
                }}
              >
                Benefit Amount
              </Typography>
              <Box
                className="cashBackInputBox"
                sx={{
                  marginTop: "18px",
                }}
              >
                <InputField
                  fieldType="currency"
                  fieldLabel="CASHBACK AMOUNT"
                  value={props.badge.cashback_amount}
                  onChange={(val: any) => {
                    props.onBadgeUpdate("cashback_amount", val)
                  }}
                />
              </Box>
            </Box>
          )}
        </Box>
        <Box
          className="badgeSelectedDetailsRight"
          width="100%"
          maxWidth="480px"
        >
          <Box
            className="badgeImage"
            sx={{ width: "100%", marginBottom: "60px" }}
          >
            <UploadLogo
              onlyPNGAllowed={true}
              displayUploadLogoText={false}
              remoteImageUrl={props.badge.badge_logo}
              selectedFile={props.badge.badge_logo_file}
              onFileRemoved={() => {
                props.onBadgeMultipleFieldUpdate({
                  ["badge_logo_file"]: undefined,
                  ["badge_logo"]: undefined,
                  ["badge_image_fid"]: undefined
                })
              }}
              onFileUploaded={(file: any, fid: string) => {
                props.onBadgeMultipleFieldUpdate({
                  ["badge_logo_file"]: file,
                  ["badge_image_fid"]: fid
                })
              }}
            />
          </Box>
          {props.badge.badge_for === BADGE_FOR.INFLUENCER && <Box className="infulencerSelectionBox" marginBottom="52px">
            <Typography
              sx={{
                fontFamily: "Barlow",
                fontWeight: "600",
                letterSpacing: "0.1em",
                fontSize: "20px",
                color: "#000000",
                fontStyle: "normal",
                textAlign: "left",
                marginBottom: "19px",
              }}
            >
              Select Influencer
            </Typography>
            <Box display="flex" marginBottom="52px">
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
          </Box>}
          <Box className="badgeTrigger" marginBottom="52px">
            <Typography
              sx={{
                fontFamily: "Barlow",
                fontWeight: "600",
                letterSpacing: "0.1em",
                fontSize: "20px",
                color: "#000000",
                fontStyle: "normal",
                textAlign: "left",
                marginBottom: "19px",
              }}
            >
              TRIGGER
            </Typography>
            <Box display="flex" gap="31px" marginBottom="52px">
              {props.badgeEventList.badgeEvents.map((data, index) => {
                if (
                  props.badge.badge_for === BADGE_FOR.CONSUMER ||
                  (props.badge.badge_for === BADGE_FOR.INFLUENCER &&
                    (data.eventType === BADGE_EVENT_TYPE.REGISTRATION ||
                      data.eventType === BADGE_EVENT_TYPE.PURCHASE))
                ) {
                  return (
                    <OptionBtn
                      title={data.eventType}
                      buttonWidth="142px"
                      selected={
                        props.badge.badge_event_name === data.getEventType()
                      }
                      onClick={(e: any) => {
                        onBadgeEventSelected(data)
                      }}
                    />
                  )
                }
              })}
            </Box>
            {props.badge.badge_event_name === BADGE_EVENT_TYPE.REFERRAL &&
              renderReferralFields()}
            {props.badge.badge_event_name === BADGE_EVENT_TYPE.REGISTRATION &&
              renderRegistrationFields()}
            {props.badge.badge_event_name === BADGE_EVENT_TYPE.PURCHASE &&
              renderPurchaseFields()}
          </Box>
          <Box className="customDatePicker">
            <Box sx={{ maxWidth: "100%", width: "100%" }}>
              <Typography
                variant="h2"
                sx={{
                  textAlign: "left",
                  fontFamily: "Barlow",
                  fontSize: "20px",
                  letterSpacing: "0.1em",
                  fontWeight: "600",
                  fontStyle: "normal",
                  marginBottom: "18px",
                }}
              >
                Start Date
              </Typography>
              <BasicDatePicker
                onChange={(date: any) => {
                  setStartDate(date)
                }}
                value={startDate}
              />
              <Typography marginTop="8px">Start Date</Typography>
            </Box>

            <Typography
              variant="h2"
              sx={{
                fontFamily: "Barlow",
                fontWeight: "600",
                letterSpacing: "0.1em",
                fontSize: "25px",
                color: "#000000",
                fontStyle: "normal",
                textAlign: "left",
                margin: "29px 0 42px",
              }}
            >
              To
            </Typography>

            <Box sx={{ maxWidth: "100%", width: "100%" }}>
              <Typography
                variant="h2"
                sx={{
                  textAlign: "left",
                  fontFamily: "Barlow",
                  fontSize: "20px",
                  letterSpacing: "0.1em",
                  fontWeight: "600",
                  fontStyle: "normal",
                  marginBottom: "18px",
                }}
              >
                End Date
              </Typography>

              <BasicDatePicker
                onChange={(date: any) => {
                  setEndDate(date)
                }}
                value={endDate}
              />
              <Typography marginTop="8px"> End Date </Typography>
            </Box>
          </Box>
        </Box>
      </Box>
      <Box sx={{ display: "flex", marginTop: "25px" }}>
        <SimpleBtn
          label={props.badge && props.badge.badge_id ? "BACK" : "PREVIOUS"}
          onClick={() => {
            props.onPreviousTapped()
          }}
        />
        <Box sx={{ marginLeft: "50px" }}>
          <PrimaryBtn
            label="FINALIZE"
            buttonWidth="180px"
            onClick={(e: any) => {
              props.onNextTapped()
            }}
            loading={props.isLoading}
            disabled={!isFormValidated()}
          />
        </Box>
      </Box>
    </Box>
  )
}
export default withRouter(BadgeDataPreview)
