import BadgeEvent, { BADGE_EVENT_TYPE } from "./BadgeEvent"

export default class BadgeEventList {
  private mTotalItems: number
  public get totalItems() {
    return this.mTotalItems
  }

  private mBadgeEvents: BadgeEvent[]
  public get badgeEvents() {
    return this.mBadgeEvents
  }

  public constructor() {}

  public initWithDefault() {
    this.mTotalItems = 0
    this.mBadgeEvents = []
  }

  public init(itemsResult: any) {
    this.mBadgeEvents = []
    if (itemsResult && Array.isArray(itemsResult)) {
      this.mBadgeEvents = BadgeEvent.list(itemsResult)
    }
    this.mTotalItems = this.mBadgeEvents.length
  }

  public static initWithResult(result: any): BadgeEventList | undefined {
    let iList: BadgeEventList = undefined
    iList = new BadgeEventList()
    iList.init(result)
    return iList
  }

  public getRegistrationEvent() {
    let bEvent: BadgeEvent = undefined
    if(this.mBadgeEvents.length > 0) {
      bEvent = this.mBadgeEvents.find((item) => item.eventType === BADGE_EVENT_TYPE.REGISTRATION)
    }
    return bEvent
  }

  public getPurchaseEvent() {
    let bEvent: BadgeEvent = undefined
    if(this.mBadgeEvents.length > 0) {
      bEvent = this.mBadgeEvents.find((item) => item.eventType === BADGE_EVENT_TYPE.PURCHASE)
    }
    return bEvent
  }
}
