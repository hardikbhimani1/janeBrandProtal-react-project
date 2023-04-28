import Badge, { BADGE_FOR, BENEFIT_TYPE, CONDITION } from "../models/Badge"
import { ApiError } from "../webservice/ApiError"
import { IBadgeCreateOrUpdate } from "../models/Badge"
import TextUtils from "./TextUtils"
import { BADGE_EVENT_TYPE } from "../models/BadgeEvent"
import dayjs from 'dayjs';

export default class BadgeUtils {

  public static checkIfBadgeAvailableOrNot(
    badge: IBadgeCreateOrUpdate
  ): ApiError {
    if (!badge) {
      return new ApiError(500, "Badge type object not available.")
    }
    return undefined
  }

  public static isStep1Validated(badge: IBadgeCreateOrUpdate): ApiError {
    let error: ApiError = undefined

    error = this.checkIfBadgeAvailableOrNot(badge)
    if (error) return error

    if (
      !badge.badge_for ||
      (badge.badge_for && TextUtils.isEmpty(badge.badge_for))
    ) {
      error = new ApiError(500, "Badge type is empty.")
      return error
    }

    return error
  }

  public static isStep2Validated(badge: IBadgeCreateOrUpdate): ApiError {
    let error: ApiError = undefined

    error = this.checkIfBadgeAvailableOrNot(badge)
    if (error) return error

    if (
      !badge.badge_title ||
      (badge.badge_title && TextUtils.isEmpty(badge.badge_title))
    ) {
      error = new ApiError(500, "Badge title is empty.")
      return error
    }
    return error
  }

  public static isStep3Validated(badge: IBadgeCreateOrUpdate): ApiError {
    let error: ApiError = undefined

    error = this.checkIfBadgeAvailableOrNot(badge)
    if (error) return error

    if (!badge.badge_logo_file && !badge.badge_logo ||
          (badge.badge_logo && TextUtils.isEmpty(badge.badge_logo))) {
      error = new ApiError(500, "Badge image is empty.")
      return error
    }

    console.log('isStep3Validated :'+error)

    return error
  }

  public static isStep4Validated(badge: IBadgeCreateOrUpdate): ApiError {

    let error: ApiError = undefined

    error = this.checkIfBadgeAvailableOrNot(badge)
    if (error) return error


    if(badge.badge_for === BADGE_FOR.CONSUMER) {
        error = this.isStep4AValidated(badge)
    } else {
        error = this.isStep4BValidated(badge)
    }

    return error
  }

  public static isStep4AValidated(badge: IBadgeCreateOrUpdate): ApiError {
    let error: ApiError = undefined

    error = this.checkIfBadgeAvailableOrNot(badge)
    if (error) return error

    if (!badge.badge_event || TextUtils.isEmpty(badge.badge_event)) {
      error = new ApiError(500, "Badge event id is empty.")
      return error
    }

    if (!badge.badge_event_name || TextUtils.isEmpty(badge.badge_event_name)) {
      error = new ApiError(500, "Badge event name is empty.")
      return error
    }

    if (
      badge.badge_event_name === BADGE_EVENT_TYPE.REFERRAL &&
      !badge.no_of_referee_registration &&
      !badge.no_of_referee_transaction
    ) {
      error = new ApiError(
        500,
        "Badge event referral trigger parameters are empty."
      )
      return error
    }

    if (
      badge.badge_event_name === BADGE_EVENT_TYPE.PURCHASE &&
      !badge.no_of_transactions &&
      !badge.transaction_amount
    ) {
      error = new ApiError(
        500,
        "Badge event purchase trigger parameters are empty."
      )
      return error
    }

    if (
      badge.badge_event_name === BADGE_EVENT_TYPE.PURCHASE &&
      badge.association === CONDITION.NONE &&
      badge.no_of_transactions &&
      badge.transaction_amount
    ) {
      error = new ApiError(
        500,
        "Badge event purchase trigger parameters are not valid."
      )
      return error
    }

    if (
      badge.badge_event_name === BADGE_EVENT_TYPE.PURCHASE &&
      (badge.association === CONDITION.AND ||
        badge.association === CONDITION.OR) &&
      (!badge.no_of_transactions || !badge.transaction_amount)
    ) {
      error = new ApiError(
        500,
        "Badge event purchase trigger parameters are empty."
      )
      return error
    }

    return error
  }

  public static isStep4BValidated(badge: IBadgeCreateOrUpdate): ApiError {
    let error: ApiError = undefined

    error = this.checkIfBadgeAvailableOrNot(badge)
    if (error) return error

    if (!badge.badge_event || TextUtils.isEmpty(badge.badge_event)) {
      error = new ApiError(500, "Badge event id is empty.")
      return error
    }

    if (!badge.badge_event_name || TextUtils.isEmpty(badge.badge_event_name)) {
      error = new ApiError(500, "Badge event name is empty.")
      return error
    }

    if (!badge.influencer_ids || (badge.influencer_ids && badge.influencer_ids.length === 0)) {
      error = new ApiError(500, "Please select an influencer.")
      return error
    }

    if (!badge.consumer_action || TextUtils.isEmpty(badge.consumer_action)) {
      error = new ApiError(500, "Consumer action is empty.")
      return error
    }

    if (
      badge.badge_event_name === BADGE_EVENT_TYPE.REGISTRATION &&
      (!badge.influence_enrollment ||
        TextUtils.isEmpty(badge.influence_enrollment))
    ) {
      error = new ApiError(
        500,
        "Badge event registration trigger parameters are empty."
      )
      return error
    }

    if (
      badge.badge_event_name === BADGE_EVENT_TYPE.PURCHASE &&
      (!badge.influence_purchase || TextUtils.isEmpty(badge.influence_purchase))
    ) {
      error = new ApiError(
        500,
        "Badge event purchase trigger parameters are empty."
      )
      return error
    }

    if (
      badge.badge_event_name === BADGE_EVENT_TYPE.REGISTRATION &&
      !badge.influencer_count
    ) {
      error = new ApiError(
        500,
        "Badge event registration trigger parameters are empty."
      )
      return error
    }

    if (
      badge.badge_event_name === BADGE_EVENT_TYPE.PURCHASE &&
      !badge.influencer_count &&
      !badge.transaction_eligibility_amount
    ) {
      error = new ApiError(
        500,
        "Badge event purchase trigger parameters are empty."
      )
      return error
    }

    return error
  }

  public static isStep5Validated(badge: IBadgeCreateOrUpdate): ApiError {
    let error: ApiError = undefined

    error = this.checkIfBadgeAvailableOrNot(badge)
    if (error) return error

    if(!badge.benefit_type || TextUtils.isEmpty(badge.benefit_type)) {
        error = new ApiError(500, "Badge benefit type is empty.")
        return error
    }
    if(badge.benefit_type === BENEFIT_TYPE.CASHBACK && !badge.cashback_amount) {
        error = new ApiError(500, "Badge benefit type cashback amount is empty.")
        return error
    }
    if(badge.benefit_type === BENEFIT_TYPE.BRAND_DEALS && !badge.benefit_node_id) {
        error = new ApiError(500, "Badge benefit type brand deal is empty.")
        return error
    }

    return error
  }

  public static isStep6Validated(badge: IBadgeCreateOrUpdate): ApiError {
    let error: ApiError = undefined

    error = this.checkIfBadgeAvailableOrNot(badge)
    if (error) return error

    if(!badge.validity_start_date) {
        error = new ApiError(500, "Badge validity start date is empty.")
        return error
    }

    if(!badge.validity_end_date) {
        error = new ApiError(500, "Badge validity end date is empty.")
        return error
    }

    if(!dayjs(badge.validity_start_date).isValid()) {
        error = new ApiError(500, "Badge validity start date is not valid.")
        return error
    }

    if(!dayjs(badge.validity_end_date).isValid()) {
        error = new ApiError(500, "Badge validity end date is not valid.")
        return error
    }
  
    return error
  }

  public static isFormValidated(badge: IBadgeCreateOrUpdate): ApiError {
    let error: ApiError = undefined

    error = this.isStep1Validated(badge)

    if(!error) {
        error = this.isStep2Validated(badge)
    }

    if(!error) {
        error = this.isStep3Validated(badge)
    }

    if(!error) {
        error = this.isStep4Validated(badge)
    }

    if(!error) {
        error = this.isStep5Validated(badge)
    }

    if(!error) {
        error = this.isStep6Validated(badge)
    }

    console.log(error)

    return error
  }

  private constructor() {}
}
