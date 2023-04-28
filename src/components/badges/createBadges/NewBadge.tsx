import { Typography, Box } from "@mui/material"
import { useState, useEffect } from "react"
import PageHeading from "../../common/pageHeading/PageHeading"
import CONSUMER from "../../../statics/svgs/CONSUMER.svg"
import INFLUENCER from "../../../statics/svgs/INFLUENCER.svg"
import { PrimaryBtn } from "../../common/button/PrimaryBtn"
import CommonBox from "../commonBox/CommonBox"
import NameAndDesciption from "./NameAndDesciption"
import { NavStateNewBadge, NavigationProps } from "../../../Navigation.types"
import withRouter from "../../../withRouter"
import BadgeImage from "./BadgeImage"
import BadgeEarned from "./BadgeEarned"
import BadgeBenefitEarned from "./BadgeBenefitEarned"
import BadgeDateSet from "./BadgeDateSet"
import BadgeDataPreview from "./BadgeDataPreview"
import { useParams } from "react-router-dom"
import CoreLayout from "../../common/coreLayout/CoreLayout"
import Navigation from "../../../Navigation"
import { IBadgeCreateOrUpdate, BADGE_FOR, CONDITION } from '../../../core/models/Badge';
import TextUtils from "../../../core/utils/TextUtils"
import BadgeService from '../../../services/BadgeService';
import BadgeEventList from '../../../core/models/BadgeEventList';
import { ApiError } from '../../../core/webservice/ApiError';
import BadgeEarnedInfluencer from "./BadgeEarnedInfluencer"
import BadgeUtils from "../../../core/utils/BadgeUtils"
import Badge from '../../../core/models/Badge';
import Loader from "../../common/loader/Loader"
import { hideMessage, showApiErrorMessage, showMessage } from '../../common/customToast/CustomToast';
import CreateBadgeSkeleton from "../../common/skeletonLoader/CreateBadgeSkeleton"
import BadgeDetailsSkeleton from "../../common/skeletonLoader/BadgeDetailsSkeleton"

interface IProps {
  router: NavigationProps
}

function NewBadge(props: IProps) {
  const stateObj = props.router.location.state as NavStateNewBadge;
  const { id } = useParams()
  const [badgeID, setBadgeID] = useState(
    !isNaN(Number(id)) ? Number(id) : undefined
  )
  const [stepID, setStepID] = useState(
    stateObj ? Number(stateObj.stepId) : 1
  )

  const [isLoading, setIsLoading] = useState(false)
  const [isDataLoading, setIsDataLoading] = useState(true)
  const beList = new BadgeEventList()
  beList.initWithDefault()
  const [badgeEventList, setBadgeEventList] = useState<BadgeEventList>(beList)
  const [badge, setBadge] = useState<IBadgeCreateOrUpdate>({
    badge_id: undefined,
    badge_title: "",
    badge_desc: "",
    badge_logo: undefined,
    badge_logo_file: undefined,
    badge_image_fid: undefined,
    badge_for: undefined,
    benefit_type: undefined,
    badge_event: undefined,
    badge_event_name: undefined,
    referee_interaction: undefined,
    no_of_referee_registration: undefined,
    no_of_referee_transaction: undefined,
    no_of_transactions: undefined,
    association: CONDITION.NONE,
    transaction_amount: undefined,
    cashback_amount: undefined,
    benefit_node_id: undefined,
    benefit_node_title: undefined,
    benefit_deal:undefined,
    influencer_ids: [],
    influencers: [],
    consumer_action: undefined,
    influence_enrollment: undefined,
    influence_purchase: undefined,
    influencer_count: undefined,
    transaction_eligibility_amount: undefined,
    validity_start_date: undefined,
    validity_end_date: undefined,
    is_active: true
  })

  useEffect(() => {
    getInitialData()
  }, [])

  useEffect(() => {
    console.log('badge :'+JSON.stringify(badge))
  }, [badge])

  const getInitialData = () => {
    setIsDataLoading(true);
    Promise.all([
      BadgeService.getEventList(),
      badgeID ? BadgeService.getBadgeDetails(`${badgeID}`) : Promise.resolve()
    ])
      .then((_results: any[]) => {
        setIsDataLoading(false);
        if (_results[0]) {
          const eList = _results[0]
          setBadgeEventList(eList)
          console.log("Badge Event List =>" + JSON.stringify(eList))
        }
        if (_results[1]) {
          const resultBadge = _results[1]
          const bg: IBadgeCreateOrUpdate = resultBadge.getBadge()
          console.log("Badge bg :" + JSON.stringify(bg))
          console.log("Badge Details :" + JSON.stringify(resultBadge))
          setBadge({ ...badge, ...bg })
        }
      })
      .catch((apiError: ApiError) => {
        setIsDataLoading(false);
        console.log(apiError.message);
      });
  };

  useEffect(() => {
    const newStateObj = props.router.location.state as NavStateNewBadge;
    setStepID(newStateObj ? Number(newStateObj.stepId) : 1)
  }, [props.router.location.state])

  useEffect(() => {
    setBadgeID(!isNaN(Number(id)) ? Number(id) : undefined)
  }, [id])

  const fetchEventList = () => {
    BadgeService.getEventList()
      .then((resultList: BadgeEventList) => {
        setBadgeEventList(resultList)
        console.log("Badge Event List =>" + JSON.stringify(resultList))
      })
      .catch((apiError: ApiError) => {})
  }

  const fetchBadgeDetails = () => {
    if(!badgeID) return
    BadgeService.getBadgeDetails(`${badgeID}`)
      .then((result: Badge) => {
        const bg: IBadgeCreateOrUpdate = result.getBadge()
        console.log("Badge bg :" + bg)
        console.log("Badge Details :" + JSON.stringify(result))
        setBadge({ ...badge, ...bg })
      })
      .catch((apiError: ApiError) => {

      })
  }

  const updateBadgeField = (field: string, value: any) => {
    console.log("updateBadgeField =>"+field)
    console.log("updateBadgeField =>"+value)
    setBadge({ ...badge, [field]: value })
  }

  const updateBadgeMultipleFields = (items: any) => {
    setBadge({ ...badge, ...items })
  }

  const handleBadgeCreateOrUpdate = () => {

    const error = BadgeUtils.isFormValidated(badge)
    if(error) {
      showApiErrorMessage(error)
      return;
    }
    
    hideMessage()

    if(isLoading) return
    setIsLoading(true)

    const createBadge = (badge.badge_id) ? undefined : badge
    const updateBadge = (badge.badge_id) ? badge : undefined

    console.log('createBadge :'+JSON.stringify(createBadge))
    console.log('updateBadge :'+JSON.stringify(updateBadge))

    BadgeService.createOrUpdateBadge(createBadge, updateBadge)
    .then((result) => {
        setIsLoading(false)
        console.log(JSON.stringify(result))
        if (badge.badge_id) {
          Navigation.back(props.router)
          showMessage('Badge updated successfully.')
        } else {
          Navigation.goBackToBadges({router:props.router,toBeReplaced:true})
          showMessage('Badge created successfully.')
        }
    }).catch((apiError: ApiError) => {
        setIsLoading(false)
        console.log(apiError.message)
        showApiErrorMessage(apiError)
    })
  }

  const handleOnNextTapped = () => {
    if (badgeID) {
    
    } else {
      const nextStep = stepID + 1
      Navigation.toNewBadge({ router: props.router, stepId: nextStep })
    }
  }

  const handleOnPreviousTapped = () => {
    if (badgeID) {
      Navigation.back(props.router)
    } else {
      Navigation.back(props.router)
      //const nextStep = stepID - 1
      //Navigation.toNewBadge({ router: props.router, stepId: nextStep })
    }
  }

  const isFormValidated = () => {
    const error = BadgeUtils.isStep1Validated(badge)
    if(error) {
        return false
    }
    return true
  }

  const renderStep1 = () => {
    return (
      <Box>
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
          Who is this badge for?
        </Typography>
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            gap: "104px",
            marginTop: "137px",
          }}
        >
          <CommonBox
            heading="INFLUENCER"
            imageSrc={INFLUENCER}
            maxBoxWidth="528px"
            onClick={() => {
              updateBadgeField("badge_for",BADGE_FOR.INFLUENCER)
            }}
            imgHeight="267px"
            imgWidth="231px"
            isSelected={badge.badge_for && badge.badge_for === BADGE_FOR.INFLUENCER}
          />
          <CommonBox
            heading="CONSUMER"
            imageSrc={CONSUMER}
            maxBoxWidth="528px"
            onClick={() => {
              updateBadgeField("badge_for",BADGE_FOR.CONSUMER)
            }}
            imgHeight="267px"
            imgWidth="231px"
            isSelected={badge.badge_for && badge.badge_for === BADGE_FOR.CONSUMER}
          />
        </Box>
        <Box
          sx={{
            marginTop: "74px",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <PrimaryBtn
            label="NEXT"
            buttonWidth="150px"
            onClick={() => {
              handleOnNextTapped()
            }}
            disabled={!isFormValidated()}
          />
        </Box>
      </Box>
    )
  }

  const renderStep2 = () => {
    return (
      <NameAndDesciption
        badge={badge}
        onNextTapped={handleOnNextTapped}
        onPreviousTapped={handleOnPreviousTapped}
        onBadgeUpdate={updateBadgeField}
      />
    )
  }

  const renderStep3 = () => {
    return (
      <BadgeImage
        badge={badge}
        setBadgeImgPage={() => {}}
        onNextTapped={handleOnNextTapped}
        onPreviousTapped={handleOnPreviousTapped}
        onBadgeUpdate={updateBadgeField}
        onBadgeMultipleFieldUpdate={updateBadgeMultipleFields}
      />
    )
  }

  const renderStep4 = () => {
    if(badge.badge_for === BADGE_FOR.INFLUENCER) {
        return (
            <BadgeEarnedInfluencer
              badge={badge}
              badgeEventList={badgeEventList}
              onNextTapped={handleOnNextTapped}
              onPreviousTapped={handleOnPreviousTapped}
              onBadgeUpdate={updateBadgeField}
              onBadgeMultipleFieldUpdate={updateBadgeMultipleFields}
            />
          )
    }
    return (
      <BadgeEarned
        badge={badge}
        badgeEventList={badgeEventList}
        setNextScreen={() => {}}
        onNextTapped={handleOnNextTapped}
        onPreviousTapped={handleOnPreviousTapped}
        onBadgeUpdate={updateBadgeField}
        onBadgeMultipleFieldUpdate={updateBadgeMultipleFields}
      />
    ) 
  }

  const renderStep5 = () => {
    return (
      <BadgeBenefitEarned
        badge={badge}
        setNextScreen={() => {}}
        onNextTapped={handleOnNextTapped}
        onPreviousTapped={handleOnPreviousTapped}
        onBadgeUpdate={updateBadgeField}
        onBadgeMultipleFieldUpdate={updateBadgeMultipleFields}
      />
    )
  }

  const renderStep6 = () => {
    return (
      <BadgeDateSet
        badge={badge}
        setNextScreen={() => {}}
        onNextTapped={handleOnNextTapped}
        onPreviousTapped={handleOnPreviousTapped}
        onBadgeUpdate={updateBadgeField}
        onBadgeMultipleFieldUpdate={updateBadgeMultipleFields}
      />
    )
  }

  const renderStep7 = () => {
    return (
      <BadgeDataPreview
        badge={badge}
        badgeEventList={badgeEventList}
        isLoading={isLoading}
        onNextTapped={handleBadgeCreateOrUpdate}
        onPreviousTapped={handleOnPreviousTapped}
        onBadgeUpdate={updateBadgeField}
        onBadgeMultipleFieldUpdate={updateBadgeMultipleFields}
      />
    )
  }

  const renderStep = (sStepId: number) => {
    switch (sStepId) {
      case 1:
        return renderStep1()
      case 2:
        return renderStep2()
      case 3:
        return renderStep3()
      case 4:
        return renderStep4()
      case 5:
        return renderStep5()
      case 6:
        return renderStep6()
      case 7:
        return renderStep7()
      default:
        return null
    }
  }

  return (
    <Box>
      {!isDataLoading && renderStep(stepID)}
      {isDataLoading && stepID == 7 &&(
      <BadgeDetailsSkeleton />
    )}
    {isDataLoading && stepID == 1 &&(
      <CreateBadgeSkeleton />
    )}
    </Box>
  )
}
export default withRouter(NewBadge)
