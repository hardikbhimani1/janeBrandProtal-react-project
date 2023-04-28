import RecentTransferDetail from "./RecentTransferDetail";
import { PaginationFilters } from './Filters';

export default class RecentTransferList {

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

    private mTotalPagesCount: number;
    public get totalPagesCount() {
      return this.mTotalPagesCount;
    }

    private mRecentTransfers: RecentTransferDetail[];
    public get recentTransfers() {
      return this.mRecentTransfers;
    }

    public constructor() {}

    public initWithDefault() {
        this.mCurrentPage = 0
        this.mPerPageItems = 10
        this.mCurrentPageItems = 0
        this.mTotalItems = 0
        this.mTotalPagesCount = 0
        this.mRecentTransfers = []
    }

    public init(itemsResult: any, previousList: RecentTransferList, paginationFilters: PaginationFilters) {
        this.mCurrentPage = paginationFilters.page
        this.mPerPageItems = paginationFilters.limit
        this.mCurrentPageItems = itemsResult.data.length
        this.mTotalItems = itemsResult.total
        this.mTotalPagesCount = this.getPagesCount()
        const records = (itemsResult.data && Array.isArray(itemsResult.data)) ? itemsResult.data : []

        let finalRecords: RecentTransferDetail[] = []
        const previousRecords = (previousList && previousList.recentTransfers.length > 0) ? previousList.recentTransfers : []
        const newRecords = RecentTransferDetail.withList(records)
        if(this.mCurrentPage !== 0) {
            finalRecords = finalRecords.concat(previousRecords)
        }
        finalRecords = finalRecords.concat(newRecords)
        this.mRecentTransfers = finalRecords
    }

    public static initWithResult(result: any, previousList: RecentTransferList, paginationFilters: PaginationFilters): RecentTransferList|undefined {
        let rtList: RecentTransferList = undefined
        rtList = new RecentTransferList()
        rtList.init(result,previousList,paginationFilters)
        return rtList
    }

    private getPagesCount() {
      // we suppose that if we have 0 items we want 1 empty page
      return this.mTotalItems < this.mPerPageItems ? 1 : Math.ceil(this.mTotalItems / this.mPerPageItems);
    };

}
