import Badge from './Badge';
import Brand from "./Brand";

export default class BadgeList {

  private mCurrentPage: number;
  public get currentPage() {
    return this.mCurrentPage;
  }

  private mPerPageItems: number;
  public get perPageItems() {
    return this.mPerPageItems;
  }

  private mCurrentPageItems: number;
  public get currentPageItems() {
    return this.mCurrentPageItems;
  }

  private mTotalItems: number;
  public get totalItems() {
    return this.mTotalItems;
  }

  private mActiveBadgesCount: number;
  public get activeBadgesCount() {
    return this.mActiveBadgesCount;
  }

  private mTotalPagesCount: number;
  public get totalPagesCount() {
    return this.mTotalPagesCount;
  }

  private mBadges: Badge[];
  public get badges() {
    return this.mBadges;
  }

  public constructor() { }

  public initWithDefault() {
    this.mCurrentPage = 0
    this.mPerPageItems = 10
    this.mCurrentPageItems = 0
    this.mTotalItems = 0
    this.mActiveBadgesCount = 0
    this.mTotalPagesCount = 0
    this.mBadges = []
  }

  public init(itemsResult: any, previousBadgeList: BadgeList) {
    this.mCurrentPage = itemsResult.page
    this.mPerPageItems = itemsResult.per_page
    this.mCurrentPageItems = itemsResult.page_count
    this.mTotalItems = itemsResult.total_records
    this.mActiveBadgesCount = itemsResult.active_badge_count
    this.mTotalPagesCount = this.getPagesCount()

    let records = (itemsResult.records && Array.isArray(itemsResult.records)) ? itemsResult.records : []

    let finalBadges: Badge[] = []
    const previousBadges: Badge[] = []
    // const previousDeals = (previousDealList && previousDealList.deals.length > 0) ? previousDealList.deals : []
    const newBadges = Badge.list(records)
    if (this.mCurrentPage !== 0) {
      finalBadges = finalBadges.concat(previousBadges)
    }
    finalBadges = finalBadges.concat(newBadges)
    this.mBadges = finalBadges
  }

  public static initWithResult(result: any, previousBadgeList: BadgeList): BadgeList | undefined {
    let badgeList: BadgeList = undefined
    badgeList = new BadgeList()
    badgeList.init(result, previousBadgeList)
    return badgeList
  }

  private getPagesCount() {
    // we suppose that if we have 0 items we want 1 empty page
    return this.mTotalItems < this.mPerPageItems ? 1 : Math.ceil(this.mTotalItems / this.mPerPageItems);
  };

  public updateBadgeObject(newBadgeObj: Badge) {
    const bList = { ...this }
    let cActiveBadgeCount = bList.mActiveBadgesCount
    if (newBadgeObj) {
      const dealFound = this.mBadges.find((badge) => badge.id === newBadgeObj.id)
      if (dealFound) {
        const indexToBeUpdated = this.mBadges.indexOf(dealFound)
        if (indexToBeUpdated !== -1) {
          this.mBadges[indexToBeUpdated] = newBadgeObj
          if (newBadgeObj.isActive) {
            cActiveBadgeCount += 1
          } else {
            cActiveBadgeCount -= 1
          }
        }
      }
    }
    bList.mActiveBadgesCount = cActiveBadgeCount
    const newBadgeList = Object.assign(new BadgeList(), bList)
    console.log(JSON.stringify(newBadgeList))
    return newBadgeList
  }

  public isLoaderActive(newBadgeObj: Badge, isLoaderActive: boolean) {
    const bList = { ...this }
    if (newBadgeObj) {
      newBadgeObj.setIsLoaderActive(isLoaderActive)
      const dealFound = this.mBadges.find((badge) => badge.id === newBadgeObj.id)
      if (dealFound) {
        const indexToBeUpdated = this.mBadges.indexOf(dealFound)
        if (indexToBeUpdated !== -1) {
          this.mBadges[indexToBeUpdated] = newBadgeObj
        }
      }
    }
    const newBadgeList = Object.assign(new BadgeList(), bList)
    console.log(JSON.stringify(newBadgeList))
    return newBadgeList
  }
}