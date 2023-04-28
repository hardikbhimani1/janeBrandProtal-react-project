import { IBadge } from "./Badge"

export type IBadgeEvent = {
  id: string
  name: string
}

export enum BADGE_EVENT_TYPE {
  REFERRAL = "REFERRAL",
  REGISTRATION = "REGISTRATION",
  PURCHASE = "PURCHASE",
  UNKNOWN = "UNKNOWN"
}

export default class BadgeEvent {
  private mId: string
  public get id() {
    return this.mId
  }

  private mName: string
  public get name() {
    return this.mName
  }

  private mEventType: BADGE_EVENT_TYPE
  public get eventType() {
    return this.mEventType
  }

  public constructor() {}

  public getEventType() {
    if(this.mName === 'Referral') return BADGE_EVENT_TYPE.REFERRAL
    if(this.mName === 'Registration Completed') return BADGE_EVENT_TYPE.REGISTRATION
    if(this.mName === 'Transactions') return BADGE_EVENT_TYPE.PURCHASE
    return BADGE_EVENT_TYPE.UNKNOWN
  }

  public initWithDetails(responseJson: IBadgeEvent) {
    this.mId = responseJson.id
    this.mName = responseJson.name
    this.mEventType = this.getEventType()
  }

  public initWithBadgeDetails(responseJson: IBadge) {
    if(responseJson.attached_badge_event) {
      this.mId = responseJson.attached_badge_event.id
      this.mName = responseJson.attached_badge_event.name
    } else if(responseJson.badge_event && responseJson.badge_event_name) {
      this.mId = responseJson.badge_event
      this.mName = responseJson.badge_event_name
    }
    this.mEventType = this.getEventType()
  }

  public static list(arrayOfEvents: any): BadgeEvent[] {
    let finalArray: BadgeEvent[] = []
    if (arrayOfEvents.length > 0) {
      for (let badgeEvent of arrayOfEvents) {
        let badgeEventObj = new BadgeEvent()
        if(badgeEvent.name && ["Referral","Registration Completed","Transactions"].includes(badgeEvent.name)) {
          badgeEventObj.initWithDetails(badgeEvent)
          finalArray.push(badgeEventObj)
        }
      }
    }
    return finalArray
  }

  public static initWithBadgeDetails(badgeJsonObj: IBadge): BadgeEvent {
    let badgeEvent: BadgeEvent = undefined
    if (
      badgeJsonObj &&
      ((badgeJsonObj.badge_event &&
      badgeJsonObj.badge_event_name) ||
      badgeJsonObj.attached_badge_event)
    ) {
      badgeEvent = new BadgeEvent()
      badgeEvent.initWithBadgeDetails(badgeJsonObj)
    }
    return badgeEvent
  }

  public getEventObject() {
    const eObj: IBadgeEvent = {
      id: this.mId,
      name: this.mEventType
    }
    return eObj
  }
}
