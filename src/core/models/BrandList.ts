import Brand from './Brand';

export default class BrandList {
    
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

    private mActiveBrandsCount: number;
    public get activeBrandCount() {
      return this.mActiveBrandsCount;
    }

    private mTotalPagesCount: number;
    public get totalPagesCount() {
      return this.mTotalPagesCount;
    }

    private mBrands: Brand[];
    public get brands() {
      return this.mBrands;
    }

    public constructor() {}

    public initWithDefault() {
        this.mCurrentPage = 0
        this.mPerPageItems = 10
        this.mCurrentPageItems = 0
        this.mTotalItems = 0
        this.mActiveBrandsCount = 0
        this.mTotalPagesCount = 0
        this.mBrands = []
    }

    public init(itemsResult: any, previousBrandList: BrandList) {
        this.mCurrentPage = itemsResult.page
        this.mPerPageItems = itemsResult.per_page
        this.mCurrentPageItems = itemsResult.page_count
        this.mTotalItems = itemsResult.total_records
        this.mActiveBrandsCount = itemsResult.active_brand_count
        this.mTotalPagesCount = this.getPagesCount()

        let records = (itemsResult.records && Array.isArray(itemsResult.records)) ? itemsResult.records : []

        let finalBrands: Brand[] = []
        const previousBrands: Brand[] = []
        // const previousDeals = (previousDealList && previousDealList.deals.length > 0) ? previousDealList.deals : []
        const newBrands = Brand.withList(records)
        if(this.mCurrentPage !== 0) {
            finalBrands = finalBrands.concat(previousBrands)
        }
        finalBrands = finalBrands.concat(newBrands)
        this.mBrands = finalBrands
    }

    public static initWithResult(result: any, previousBrandList: BrandList): BrandList|undefined {
        let bList: BrandList = undefined
        bList = new BrandList()
        bList.init(result,previousBrandList)
        return bList
    }

    private getPagesCount() {
      // we suppose that if we have 0 items we want 1 empty page
      return this.mTotalItems < this.mPerPageItems ? 1 : Math.ceil(this.mTotalItems / this.mPerPageItems);
    };

    public updateBrandObject(newBrandObj: Brand) {
      console.log(JSON.stringify(newBrandObj))
      const bList = {...this}
      let cActiveBrandCount = bList.mActiveBrandsCount
      if(newBrandObj) {
        const dealFound = this.mBrands.find((brand) => brand.id === newBrandObj.id)
        if(dealFound) {
          dealFound.setIsActive(newBrandObj.isActive)
          const indexToBeUpdated = this.mBrands.indexOf(dealFound)
          if(indexToBeUpdated !== -1) {
            this.mBrands[indexToBeUpdated] = dealFound
            if(newBrandObj.isActive) {
              cActiveBrandCount += 1
            } else {
              cActiveBrandCount -= 1
            }
          }
        }
      }
      bList.mActiveBrandsCount = cActiveBrandCount
      const newBrandList = Object.assign(new BrandList(), bList)
      console.log(JSON.stringify(newBrandList))
      return newBrandList
    }


    public isLoaderActive(newBrandObj: Brand, isLoaderActive: boolean) {
      const bList = {...this}
      if(newBrandObj) {
        newBrandObj.setIsLoaderActive(isLoaderActive)
        const dealFound = this.mBrands.find((brand) => brand.id === newBrandObj.id)
        if(dealFound) {
          dealFound.setIsActive(newBrandObj.isActive)
          const indexToBeUpdated = this.mBrands.indexOf(dealFound)
          if(indexToBeUpdated !== -1) {
            this.mBrands[indexToBeUpdated] = dealFound
          }
        }
      }
      const newBrandList = Object.assign(new BrandList(), bList)
      console.log(JSON.stringify(newBrandList))
      return newBrandList
    }
}