import TextUtils from "../utils/TextUtils"
import BadgeEvent from "./BadgeEvent"
import Influencer, { IInfluencer } from "./Influencer"
import { IBadgeEvent } from './BadgeEvent';
import Deal, { IDealRequest } from './Deal';
import InfluencerList from './InfluencerList';
import DateUtils from "../utils/DateUtils";

export enum BADGE_FOR {
  CONSUMER = "consumer",
  INFLUENCER = "influencer",
}

export enum REFREE_INTERACTION {
  REGISTRATION = "registration",
  PURCHASE = "transactions",
  NONE = "",
}
export enum REFERRALDATA {
  REGISTRATION = "Registration",
  PURCHASE = "Purchase"
}
export enum CONDITION {
  AND = "AND",
  OR = "OR",
  NONE = "none",
}

export enum BENEFIT_TYPE {
  CASHBACK = "cashback",
  BRAND_DEALS = "offer_display",
  NONE = "none",
}

export enum CONSUMER_ACTION {
  REGISTRATION = "Enrolment",
  PURCHASE = "Transaction",
  NONE = "none",
  UNKNOWN = "",
}

export enum INFLUENCER_REGISTRATION {
  EVERY = "Every enrolment",
  ON_DEFINED = "On defined enrolment",
  NONE = "",
}

export enum INFLUENCER_PURCHASE {
  EVERY = "Every transaction",
  ON_DEFINED = "On defined transaction",
  NONE = "",
}

export type IBadgeImage = {
  und: {
    fid: string,
  }[]
}

export type IBadge = {
  badge_id: string
  badge_title: string
  badge_desc: string | null
  badge_logo: string | null
  badge_logo_file: any | null | undefined
  badge_image_fid: string|undefined
  badge_for: BADGE_FOR
  benefit_type: BENEFIT_TYPE
  badge_event: string
  badge_event_name: string
  referee_interaction: REFREE_INTERACTION
  no_of_referee_registration: number | null | undefined
  no_of_referee_transaction: number | null | undefined
  no_of_transactions: number | null | undefined
  association: CONDITION
  transaction_amount: number | null | undefined
  cashback_amount: number | null | undefined
  benefit_node_id: string | null | undefined
  benefit_node_title: string | null | undefined
  benefit_deal: IDealRequest | undefined
  influencer_ids: string[] | null | undefined
  influencers: IInfluencer[] | null | undefined
  attached_badge_event: IBadgeEvent | null
  consumer_action: CONSUMER_ACTION
  influence_enrollment: INFLUENCER_REGISTRATION
  influence_purchase: INFLUENCER_PURCHASE
  influencer_count: number | null | undefined
  transaction_eligibility_amount: number | null | undefined
  validity_start_date: string
  validity_end_date: string
  is_active: boolean
}

export type IBadgeCreateOrUpdate = Omit<
  IBadge,
  "attached_badge_event"
>

export type IBadgeCreate = Omit<
  IBadge,
  "badge_id" | "badge_logo" | "badge_event_name" | "attached_badge_event" | "influencers" | "benefit_deal" | "benefit_node_title"
>

export type IBadgeUpdate = Omit<
  IBadge,
  "badge_logo" | "badge_event_name" | "attached_badge_event" | "influencers" | "benefit_deal" | "benefit_node_title"
>

export default class Badge {
  private mId: string
  public get id() {
    return this.mId
  }

  private mTitle: string
  public get title() {
    return this.mTitle
  }

  private mDescription: string
  public get description() {
    return this.mDescription
  }

  private mIsActive: boolean
  public get isActive() {
    return this.mIsActive
  }

  private mLogoUrl: string | null
  public get logoUrl() {
    return this.mLogoUrl
  }

  private mBadgeFor: BADGE_FOR
  public get badgeFor() {
    return this.mBadgeFor
  }

  private mEvent: BadgeEvent
  public get event() {
    return this.mEvent
  }

  private mRefereeInteraction: REFREE_INTERACTION | undefined
  public get refereeInteraction() {
    return this.mRefereeInteraction
  }

  private mNoOfRefereeRegistrations: number | null | undefined
  public get noOfRefereeRegistrations() {
    return this.mNoOfRefereeRegistrations
  }

  private mNoOfRefereeTransactions: number | null | undefined
  public get noOfRefereeTransactions() {
    return this.mNoOfRefereeTransactions
  }

  private mNoOfTransactions: number | null | undefined
  public get noOfTransactions() {
    return this.mNoOfTransactions
  }

  private mCondition: CONDITION
  public get condition() {
    return this.mCondition
  }

  private mTransactionAmount: number | null
  public get transactionAmount() {
    return this.mTransactionAmount
  }

  private mBenefitType: BENEFIT_TYPE
  public get benefitType() {
    return this.mBenefitType
  }

  private mBenefitCashbackAmount: number | null
  public get benefitCashbackAmount() {
    return this.mBenefitCashbackAmount
  }

  private mBenefitDealID: string
  public get benefitDealID() {
    return this.mBenefitDealID
  }

  private mDeal: Deal
  public get deal() {
    return this.mDeal
  }

  private mInfluencers: Influencer[]
  public get influencers() {
    return this.mInfluencers
  }

  private mConsumerAction: CONSUMER_ACTION | undefined
  public get consumerAction() {
    return this.mConsumerAction
  }

  private mInfluencerRegistration: INFLUENCER_REGISTRATION
  public get influencerRegistration() {
    return this.mInfluencerRegistration
  }

  private mInfluencerPurchase: INFLUENCER_PURCHASE
  public get influencerPurchase() {
    return this.mInfluencerPurchase
  }

  private mNoOfInfluencerRegistrations: number | null | undefined
  public get noOfInfluencerRegistrations() {
    return this.mNoOfInfluencerRegistrations
  }

  private mNoOfInfluencerPurchases: number | null | undefined
  public get noOfInfluencerPurchases() {
    return this.mNoOfInfluencerPurchases
  }

  private mInfluencerTransactionAmount: number | null | undefined
  public get influencerTransactionAmount() {
    return this.mInfluencerTransactionAmount
  }

  private mValidityStartDate: string
  public get validityStartDate() {
    return this.mValidityStartDate
  }

  private mValidityEndDate: string
  public get validityEndDate() {
    return this.mValidityEndDate
  }

  private mFileId: string
  public get fileId() {
    return this.mFileId
  }
  private mIsLoaderActive: boolean
  public get isLoaderActive() {
    return this.mIsLoaderActive;
  }
  public setIsLoaderActive(flag: boolean) {
    this.mIsLoaderActive = flag;
  }
  public constructor() { }

  public init(responseJson: any) { 
    this.mIsLoaderActive = false
  }

  public initWithDetails(responseJson: IBadge) {
    this.mId = responseJson.badge_id
    this.mTitle = responseJson.badge_title
    this.mDescription = responseJson.badge_desc
    this.mIsActive = responseJson.is_active
    this.mLogoUrl = responseJson.badge_logo
    this.mBadgeFor = responseJson.badge_for
    this.mEvent = BadgeEvent.initWithBadgeDetails(responseJson)

    this.mRefereeInteraction = undefined
    if (!TextUtils.isEmpty(responseJson.referee_interaction)) {
      if(responseJson.referee_interaction.toLocaleLowerCase() === REFREE_INTERACTION.REGISTRATION) {
        this.mRefereeInteraction = REFREE_INTERACTION.REGISTRATION
      } else if(responseJson.referee_interaction.toLocaleLowerCase() === REFREE_INTERACTION.PURCHASE) {
        this.mRefereeInteraction = REFREE_INTERACTION.PURCHASE
      }
    }

    this.mNoOfRefereeRegistrations = responseJson.no_of_referee_registration
    this.mNoOfRefereeTransactions = responseJson.no_of_referee_transaction

    // incase of empty referee_interaction but no_of_referee_registration/no_of_referee_transaction exists
    if(!this.mRefereeInteraction && (this.mNoOfRefereeRegistrations || this.mNoOfRefereeTransactions)) {
      this.mRefereeInteraction = (this.mNoOfRefereeRegistrations) ? REFREE_INTERACTION.REGISTRATION : REFREE_INTERACTION.PURCHASE
    }

    this.mNoOfTransactions = responseJson.no_of_transactions
    this.mCondition = responseJson.association
    this.mTransactionAmount = responseJson.transaction_amount

    this.mBenefitType = responseJson.benefit_type
    this.mBenefitCashbackAmount = responseJson.cashback_amount
    // this.mBenefitDealID = responseJson.benefit_node_id

    this.mDeal = null
    this.mBenefitDealID = null
    if (responseJson.benefit_deal) {
      this.mDeal = Deal.initWithDetails(responseJson.benefit_deal)
    }

    if (this.mDeal) {
      this.mBenefitDealID = this.mDeal.id
    }

    this.mInfluencers = []
    if (responseJson.influencers) {
      this.mInfluencers = Influencer.initWithBadgeDetails(responseJson)
    }

    this.mConsumerAction = undefined
    if (!TextUtils.isEmpty(responseJson.consumer_action)) {
      this.mConsumerAction = responseJson.consumer_action
    }

    this.mInfluencerRegistration = responseJson.influence_enrollment
    this.mInfluencerPurchase = responseJson.influence_purchase

    this.mNoOfInfluencerRegistrations = null
    this.mNoOfInfluencerPurchases = null
    this.mInfluencerTransactionAmount = null

    if (this.mConsumerAction === CONSUMER_ACTION.REGISTRATION) {
      this.mNoOfInfluencerRegistrations = responseJson.influencer_count
    } else if (this.mConsumerAction === CONSUMER_ACTION.PURCHASE) {
      this.mNoOfInfluencerPurchases = responseJson.influencer_count
      this.mInfluencerTransactionAmount =
        responseJson.transaction_eligibility_amount
    }

    this.mValidityStartDate = responseJson.validity_start_date
    this.mValidityEndDate = responseJson.validity_end_date

    this.mFileId = undefined
    if (responseJson.badge_image_fid && responseJson.badge_image_fid.length > 0) {
      const fid = responseJson.badge_image_fid
      if(!TextUtils.isEmpty(fid)) {
        this.mFileId = fid
      }
    }
  }

  public static list(arrayOfBadges: any): Badge[] {
    let finalArray: Badge[] = []
    if (arrayOfBadges.length > 0) {
      for (let badge of arrayOfBadges) {
        let badgeObj = new Badge()
        badgeObj.initWithDetails(badge)
        finalArray.push(badgeObj)
      }
    }
    return finalArray
  }

  public static initWithDetails(badgeJsonObj: IBadge): Badge {
    let badge: Badge = undefined
    if (badgeJsonObj && badgeJsonObj.badge_id) {
      badge = new Badge()
      badge.initWithDetails(badgeJsonObj)
    }
    return badge
  }

  public getBadge(): IBadge {
    let badgeObj: IBadge = {
      badge_id: this.mId,
      badge_title: this.mTitle,
      badge_desc: this.mDescription,
      is_active: this.mIsActive,
      badge_logo: this.mLogoUrl,
      badge_logo_file: undefined,
      badge_image_fid: (this.mFileId) ? this.mFileId : undefined,
      badge_for: this.mBadgeFor,
      benefit_type: this.mBenefitType,
      badge_event: this.mEvent ? this.mEvent.id : null,
      badge_event_name: this.mEvent ? this.mEvent.getEventType() : null,
      referee_interaction: this.mRefereeInteraction,
      no_of_referee_registration: this.mNoOfRefereeRegistrations,
      no_of_referee_transaction: this.mNoOfRefereeTransactions,
      no_of_transactions: this.mNoOfTransactions,
      association: this.mCondition,
      transaction_amount: this.mTransactionAmount,
      cashback_amount: this.mBenefitCashbackAmount,
      benefit_node_id: this.mBenefitDealID,
      benefit_node_title: this.mDeal ? this.mDeal.title : undefined,
      benefit_deal: this.mDeal ? this.mDeal.getDealRequest() : undefined,
      influencers: InfluencerList.toInfluencerTypeList(this.mInfluencers),
      influencer_ids: InfluencerList.toInfluencerIDList(this.mInfluencers),
      attached_badge_event: this.mEvent.getEventObject(),
      consumer_action: this.mConsumerAction,
      influence_enrollment: this.mInfluencerRegistration,
      influence_purchase: this.mInfluencerPurchase,
      influencer_count:
        this.mConsumerAction === CONSUMER_ACTION.REGISTRATION
          ? this.mNoOfInfluencerRegistrations
          : this.mConsumerAction === CONSUMER_ACTION.PURCHASE
            ? this.mNoOfInfluencerPurchases
            : null,
      transaction_eligibility_amount: this.mInfluencerTransactionAmount,
      validity_start_date: this.mValidityStartDate,
      validity_end_date: this.mValidityEndDate,
    }
    return badgeObj
  }

  public displayBadgeValidityStartDate() {
    return DateUtils.toAnotherFormat(this.mValidityStartDate,'YYYY-MM-DD','MM-DD-YYYY')
  }

  public displayBadgeValidityEndDate() {
    return DateUtils.toAnotherFormat(this.mValidityEndDate,'YYYY-MM-DD','MM-DD-YYYY')
  }
}
