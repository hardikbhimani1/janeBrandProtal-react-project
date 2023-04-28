import {
  Box,
  Typography,
} from "@mui/material"
import { useEffect, useState } from "react"
import { PrimaryBtn } from "../../common/button/PrimaryBtn"
import PageHeading from "../../common/pageHeading/PageHeading"
import BadgeCoreLayout from "../badgeCoreLayout/BadgeCoreLayout"
import { SimpleBtn } from "../../common/button/SimpleBtn"
import CommonBox from "../commonBox/CommonBox"
import CASHBACK from "../../../statics/svgs/cashback.svg"
import NONE from "../../../statics/svgs/none.svg"
import loyaltyPoints from "../../../statics/svgs/loyt.svg"
import brandDiscounts from "../../../statics/svgs/brandDiscounts.svg"
import pointMultplier from "../../../statics/svgs/pointMultplier.svg"
import productDiscount from "../../../statics/svgs/productDiscount.svg"
import { InputField } from "../../common/inputfield/InputField"
import CustomDropDown from "../../common/customDropDown/CustomDropDown"
import { NavigationProps } from "../../../Navigation.types"
import withRouter from "../../../withRouter"
import { BENEFIT_TYPE, IBadgeCreateOrUpdate } from '../../../core/models/Badge';
import BadgeService from "../../../services/BadgeService"
import { ApiError } from "../../../core/webservice/ApiError"
import DealList from '../../../core/models/DealList';
import TextUtils from "../../../core/utils/TextUtils"
import CustomAutoComplete from '../../common/autocomplete/CustomAutoComplete';
import BadgeUtils from "../../../core/utils/BadgeUtils"

interface IProps {
  router: NavigationProps
  badge: IBadgeCreateOrUpdate
  onNextTapped(): void
  onPreviousTapped(): void
  onBadgeUpdate(field: string, value: any): void
  onBadgeMultipleFieldUpdate(items: any): void
}

const data = [
  { name: "Cashback on hybrids", value: "Cashback on hybrids" },
  { name: "B", value: "B" },
]

function BadgeBenefitEarned(props: IProps) {

  const [cashBackActive, setCashBackActive] = useState(false)
  const [noneActive, setNoneActive] = useState(false)
  const [brandDiscountActive, setBrandDiscountActive] = useState(false)

  const dList = new DealList()
  dList.initWithDefault()
  const [dealList, setDealList] = useState<DealList>(dList)

  useEffect(() => {
    setCashBackActive(false)
    setBrandDiscountActive(false)
    setNoneActive(false)
    if(!props.badge.benefit_type || TextUtils.isEmpty(props.badge.benefit_type)) {
      // NO Benefits selected
    } else if(props.badge.benefit_type === BENEFIT_TYPE.CASHBACK){
      setCashBackActive(true)
    } else if(props.badge.benefit_type === BENEFIT_TYPE.BRAND_DEALS){
      setBrandDiscountActive(true)
    } else if(props.badge.benefit_type === BENEFIT_TYPE.NONE){
      setNoneActive(true)
    }
  },[])

  const handleSearchBrandDeals = (val: any) => {
    if(!val || (val && val.length === 0)) {
      setDealList(dList)
      return;
    }
    BadgeService.searchBrandDeal(val)
    .then((result) => {
        setDealList(result)
    })
    .catch((apiError: ApiError) => {

    })
  }

  const isFormValidated = () => {
    const error = BadgeUtils.isStep5Validated(props.badge)
    if(error) {
        return false
    }
    return true
  }

  return (
    <BadgeCoreLayout badge={props.badge}>
      <Box sx={{ minHeight: "785px" }}>
        <PageHeading
          label="NEW BADGE"
          subHeading="Does earning this badge trigger any benefits for the owner?"
        />

        <Box sx={{ display: "flex", gap: "57px", marginTop: "54px", flexWrap:"wrap" }}>
          <Box className="commonBox" maxWidth="335px" alignItems="center">
            <CommonBox
              heading="CASHBACK"
              imageSrc={CASHBACK}
              imgHeight="146px"
              imgWidth="142px"
              isSelected={cashBackActive}
              onClick={() => {

                props.onBadgeMultipleFieldUpdate({
                    ["benefit_type"]:BENEFIT_TYPE.CASHBACK,
                    ["benefit_node_id"]:undefined,
                })

                setCashBackActive(true)
                setNoneActive(false)
                setBrandDiscountActive(false)
              }}
            />
            {cashBackActive && (
              <Box
                className="cashBackInputBox"
                sx={{
                  marginTop: "22px",
                }}
              >
                <InputField
                  fieldType="currency"
                  fieldLabel="CASHBACK AMOUNT"
                  value={props.badge.cashback_amount}
                  onChange={(val: any) => {
                    props.onBadgeUpdate("cashback_amount",val)
                  }}
                />
              </Box>
            )}
          </Box>

          <Box className="commonBox" maxWidth="335px">
            <CommonBox
              heading="BRAND DISCOUNTS"
              imageSrc={brandDiscounts}
              imgHeight="137px"
              imgWidth="186px"
              mTop="30px"
              isSelected={brandDiscountActive}
              onClick={() => {

                props.onBadgeMultipleFieldUpdate({
                    ["benefit_type"]:BENEFIT_TYPE.BRAND_DEALS,
                    ["cashback_amount"]:undefined,
                })

                setCashBackActive(false)
                setNoneActive(false)
                setBrandDiscountActive(true)
              }}
            />
            {brandDiscountActive && (
              <Box
                className="brandDiscountInputBox"
                sx={{
                  marginTop: "22px",
                }}
              >
                <CustomAutoComplete
                  fieldTitle="BRAND DEALS"
                  defaultValue={props.badge.benefit_deal ? props.badge.benefit_deal.deal_title : props.badge.benefit_node_title ? props.badge.benefit_node_title : ""}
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
            )}
          </Box>

          <Box className="commonBox" maxWidth="335px">
            <CommonBox
              heading="NONE"
              imageSrc={NONE}
              mTop="40px"
              imgHeight="93px"
              imgWidth="94px"
              isSelected={noneActive}
              onClick={() => {

                props.onBadgeMultipleFieldUpdate({
                    ["benefit_type"]:BENEFIT_TYPE.NONE,
                    ["benefit_node_id"]:undefined,
                    ["cashback_amount"]:undefined,
                })

                setCashBackActive(false)
                setNoneActive(true)
                setBrandDiscountActive(false)
              }}
            />
          </Box>
          <Box className="commonBox disabled" maxWidth="335px">
            <CommonBox
              heading="LOYALTY POINTS"
              imageSrc={loyaltyPoints}
              mTop="40px"
              imgHeight="120px"
              imgWidth="141px" 
            />
          </Box>
          <Box className="commonBox disabled" maxWidth="335px">
            <CommonBox
              heading="POINTS MULTIPLIER"
              imageSrc={pointMultplier}
              mTop="40px"
              imgHeight="120px"
              imgWidth="170px" 
            />
          </Box>
          <Box className="commonBox disabled" maxWidth="335px">
            <CommonBox
              heading="PRODUCT DISCOUNTS"
              imageSrc={productDiscount}
              mTop="40px"
              imgHeight="137px"
              imgWidth="140px" 
            />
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
            disabled={
              !isFormValidated()
            }
            label="NEXT"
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
export default withRouter(BadgeBenefitEarned)
