import { Typography } from "@mui/material"
import { Box } from "@mui/system"
import CommonHeadingAndSubHeading from "../../deals/createDeals/CommonHeadingAndSubHeading"
import uploadedImg from "../../../statics/svgs/pioneer.svg"
import { IBadgeCreateOrUpdate, BADGE_FOR, INFLUENCER_REGISTRATION, INFLUENCER_PURCHASE } from '../../../core/models/Badge';
import { BADGE_EVENT_TYPE } from "../../../core/models/BadgeEvent"

interface IProps {
  badge: IBadgeCreateOrUpdate
}

function CommonSideBar(props: IProps) {

  // display trigger value
  let triggerVal = `-`
  if(props.badge.badge_for === BADGE_FOR.CONSUMER) {
    if(props.badge.badge_event_name === BADGE_EVENT_TYPE.REFERRAL) {
      triggerVal = (props.badge.no_of_referee_registration) ? BADGE_EVENT_TYPE.REGISTRATION : (props.badge.no_of_referee_transaction) ? BADGE_EVENT_TYPE.PURCHASE : `-`
    } else {
      triggerVal = (props.badge.badge_event_name) ? props.badge.badge_event_name : `-`
    }
  } else if(props.badge.badge_for === BADGE_FOR.INFLUENCER) {
    if(props.badge.badge_event_name === BADGE_EVENT_TYPE.REGISTRATION) {
      if(props.badge.influence_enrollment && props.badge.influence_enrollment === INFLUENCER_REGISTRATION.EVERY) {
        triggerVal = 'EVERY REGISTRATION'
      } else if(props.badge.influence_enrollment && props.badge.influence_enrollment === INFLUENCER_REGISTRATION.ON_DEFINED) {
        triggerVal = 'ON DEFINED REGISTRATION'
      } 
    } else if(props.badge.badge_event_name === BADGE_EVENT_TYPE.PURCHASE) {
      if(props.badge.influence_purchase && props.badge.influence_purchase === INFLUENCER_PURCHASE.EVERY) {
        triggerVal = 'EVERY PURCHASE'
      } else if(props.badge.influence_purchase && props.badge.influence_purchase === INFLUENCER_PURCHASE.ON_DEFINED) {
        triggerVal = 'ON DEFINED PURCHASE'
      } 
    }
  }


  return (
    <Box>
      <Typography
        sx={{
          fontFamily: "Bebas",
          letterSpacing: "0.1em",
          fontWeight: "400",
          fontSize: "30px",
          color: "#B8B8B8",
          textAlign: "center",
          marginTop: "26px",
          wordBreak: "break-word",
        }}
      >
        {`${props.badge.badge_title}` || `BADGE TITLE`}
      </Typography>
      <Box
        sx={{
          marginTop: "29px",
          background: "#EFEFEF",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          height: "132px",
        }}
      >
        <img
          style={{ height: "120px" }}
          src={
            props.badge.badge_logo_file
              ? URL.createObjectURL(props.badge.badge_logo_file)
              : uploadedImg
          }
        />
      </Box>
      <CommonHeadingAndSubHeading
        heading="BADGE FOR"
        subHeading={`${
          props.badge.badge_for ? props.badge.badge_for.toUpperCase() : `-`
        }`}
      />
      <CommonHeadingAndSubHeading
        heading="DESCRIPTION"
        subHeading={`${props.badge.badge_desc ? props.badge.badge_desc : `-`}`}
      />
      <CommonHeadingAndSubHeading
        heading="EARNED BY"
        subHeading={`${props.badge.badge_event_name ? props.badge.badge_event_name : `-`}`}
      />
      <CommonHeadingAndSubHeading
        heading="TRIGGER"
        subHeading={triggerVal}
      />
      <CommonHeadingAndSubHeading
        heading="BENEFITS"
        subHeading={`${
          props.badge.benefit_type
            ? props.badge.benefit_type.toUpperCase()
            : `-`
        }`}
      />
      <CommonHeadingAndSubHeading
        heading="START DATE"
        subHeading={`${
          props.badge.validity_start_date
            ? props.badge.validity_start_date
            : `-`
        }`}
      />
      <CommonHeadingAndSubHeading
        heading="END DATE"
        subHeading={`${
          props.badge.validity_end_date ? props.badge.validity_end_date : `-`
        }`}
      />
    </Box>
  )
}
export default CommonSideBar
