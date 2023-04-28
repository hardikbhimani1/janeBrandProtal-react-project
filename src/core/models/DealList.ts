import Deal from './Deal';
import DropdownItem from "./DropdownItem";

export default class DealList {
    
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

    private mActiveDealsCount: number;
    public get activeDealsCount() {
      return this.mActiveDealsCount;
    }

    private mTotalPagesCount: number;
    public get totalPagesCount() {
      return this.mTotalPagesCount;
    }

    private mDeals: Deal[];
    public get deals() {
      return this.mDeals;
    }

    public constructor() {
        
    }

    public initWithDefault() {
        this.mCurrentPage = 0
        this.mPerPageItems = 10
        this.mCurrentPageItems = 0
        this.mTotalItems = 0
        this.mActiveDealsCount = 0
        this.mTotalPagesCount = 0
        this.mDeals = []
    }

    public init(itemsResult: any, previousDealList: DealList) {
        this.mCurrentPage = itemsResult.page
        this.mPerPageItems = itemsResult.per_page
        this.mCurrentPageItems = itemsResult.page_count
        this.mTotalItems = itemsResult.total_records
        this.mActiveDealsCount = itemsResult.active_deal_count
        this.mTotalPagesCount = this.getPagesCount()

        let records = (itemsResult.records && Array.isArray(itemsResult.records)) ? itemsResult.records : []

        let finalDeals: Deal[] = []
        const previousDeals: Deal[] = []
        // const previousDeals = (previousDealList && previousDealList.deals.length > 0) ? previousDealList.deals : []
        const newDeals = Deal.list(records)
        if(this.mCurrentPage !== 0) {
            finalDeals = finalDeals.concat(previousDeals)
        }
        finalDeals = finalDeals.concat(newDeals)
        this.mDeals = finalDeals
    }

    public static initWithResult(result: any, previousDealList: DealList): DealList|undefined {
        let dList: DealList = undefined
        dList = new DealList()
        dList.init(result,previousDealList)
        return dList
    }
    
    public static initWithSearchedDealsResult(result: any): DealList|undefined {
      let dList: DealList = undefined
      if(result && Array.isArray(result)) {
        const listResultObj = {
          page:0,
          per_page:0,
          page_count:0,
          total_records: result.length,
          active_deal_count: result.length,
          records: result
        }

        dList = new DealList()
        dList.init(listResultObj,undefined)
      }
      return dList
  }

  private getPagesCount() {
    // we suppose that if we have 0 items we want 1 empty page
    return this.mTotalItems < this.mPerPageItems ? 1 : Math.ceil(this.mTotalItems / this.mPerPageItems);
  };

  public getDropDownDataArr() {
    let arr: DropdownItem[] = []
    this.mDeals.forEach(deal => {
      console.log(JSON.stringify(deal))
      console.log(JSON.stringify(deal.title))
      arr.push(new DropdownItem(deal.id,deal.title))
    });
    return arr
  }

  public updateDealObject(newDealObj: Deal) {
    const dList = {...this}
    let cActiveDealCount = dList.mActiveDealsCount
    if(newDealObj) {
      const dealFound = this.mDeals.find((deal) => deal.id === newDealObj.id)
      if(dealFound) {
        const indexToBeUpdated = this.mDeals.indexOf(dealFound)
        if(indexToBeUpdated !== -1) {
          this.mDeals[indexToBeUpdated] = newDealObj
          if(newDealObj.isActive) {
            cActiveDealCount += 1
          } else {
            cActiveDealCount -= 1
          }
        }
      }
    }
    dList.mActiveDealsCount = cActiveDealCount
    const newDealList = Object.assign(new DealList(), dList)
    console.log(JSON.stringify(newDealList))
    return newDealList
  }

  public isLoaderActive(newDealObj: Deal,isLoaderActive:boolean) {
    const dList = {...this}
    if(newDealObj) {
      newDealObj.setIsLoaderActive(isLoaderActive)
      const dealFound = this.mDeals.find((deal) => deal.id === newDealObj.id)
      if(dealFound) {
        const indexToBeUpdated = this.mDeals.indexOf(dealFound)
        if(indexToBeUpdated !== -1) {
          this.mDeals[indexToBeUpdated] = newDealObj
        }
      }
    }
    const newDealList = Object.assign(new DealList(), dList)
    console.log(JSON.stringify(newDealList))
    return newDealList
  }
}