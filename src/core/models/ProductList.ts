import Deal, { IDealRequest } from "./Deal"
import DropdownItem from "./DropdownItem"
import Product from "./Product"

export default class ProductList {

  private mCurrentPage: number
  public get currentPage() {
    return this.mCurrentPage
  }

  private mPerPageItems: number
  public get perPageItems() {
    return this.mPerPageItems
  }

  private mCurrentPageItems: number
  public get currentPageItems() {
    return this.mCurrentPageItems
  }

  private mTotalItems: number
  public get totalItems() {
    return this.mTotalItems
  }

  private mCurrentPageCounts: number
  public get currentPageCounts() {
    return this.mCurrentPageCounts
  }

  private mTotalPagesCount: number
  public get totalPagesCount() {
    return this.mTotalPagesCount
  }

  private mProducts: Product[]
  public get products() {
    return this.mProducts
  }

  private mIsMultiSelect: boolean
  public get isMultiSelect() {
    return this.mIsMultiSelect
  }

  public constructor() {}

  public initWithDefault() {
    this.mCurrentPage = 0
    this.mPerPageItems = 10
    this.mCurrentPageItems = 0
    this.mTotalItems = 0
    this.mCurrentPageCounts = 0
    this.mTotalPagesCount = 0
    this.mProducts = []
    this.mIsMultiSelect = false
  }

  public init(itemsResult: any, deal: IDealRequest | undefined) {
    this.mIsMultiSelect = false
    this.mCurrentPage = itemsResult.page
    this.mPerPageItems = itemsResult.per_page
    this.mCurrentPageItems = itemsResult.page_count
    this.mTotalItems = itemsResult.total_records
    this.mCurrentPageCounts = itemsResult.current_page_records
    this.mTotalPagesCount = this.getPagesCount()

    let records =
      itemsResult.records && Array.isArray(itemsResult.records)
        ? itemsResult.records
        : []

    let finalProducts: Product[] = []
    const previousProducts: Product[] = []
    const newProducts = Product.list(records)
    if (this.mCurrentPage !== 0) {
      finalProducts = finalProducts.concat(previousProducts)
    }
    finalProducts = finalProducts.concat(newProducts)
    this.mProducts = finalProducts
    this.selectUnSelectProduct(deal)
  }

  public static initWithResult(
    result: any,
    deal: IDealRequest | undefined
  ): ProductList | undefined {
    let pList: ProductList = undefined
    pList = new ProductList()
    pList.init(result, deal)
    return pList
  }

  private getPagesCount() {
    // we suppose that if we have 0 items we want 1 empty page
    return this.mTotalItems < this.mPerPageItems
      ? 1
      : Math.ceil(this.mTotalItems / this.mPerPageItems)
  }

  public getDropDownDataArr() {
    let arr: DropdownItem[] = []
    this.mProducts.forEach((deal) => {
      arr.push(new DropdownItem(deal.productId, deal.customName))
    })
    return arr
  }

  public updateProductObject(newProductObj: Product, isSelected: boolean) {
    const pList = { ...this }
    if (newProductObj) {
      // unselect all
      const cSelectedProducts = this.mProducts.filter(
        (product) => product.isSelected === true
      )
      if (cSelectedProducts && cSelectedProducts.length > 0) {
        cSelectedProducts.forEach((p) => {
          const indexToBeUpdated = this.mProducts.indexOf(p)
          if (indexToBeUpdated !== -1) {
            p.setIsSelected(false)
            this.mProducts[indexToBeUpdated] = p
          }
        })
      }

      // select product
      const productFound = this.mProducts.find(
        (product) => product.productId === newProductObj.productId && product.weight === newProductObj.weight
      )
      if (productFound) {
        const indexToBeUpdated = this.mProducts.indexOf(productFound)
        if (indexToBeUpdated !== -1) {
          newProductObj.setIsSelected(isSelected)
          this.mProducts[indexToBeUpdated] = newProductObj
        }
      }
    }
    const newProductList = Object.assign(new ProductList(), pList)
    console.log(JSON.stringify(newProductList))
    return newProductList
  }

  public getSelectedProducts() {
    let selectedProducts: Product[] = []
    selectedProducts = this.mProducts.filter(
      (product) => product.isSelected === true
    )
    return selectedProducts
  }

  public getSelectedProductCount() {
    let selectedCount = 0
    const arrOfSelectedProducts = this.getSelectedProducts()
    if (arrOfSelectedProducts && arrOfSelectedProducts.length > 0) {
      selectedCount = arrOfSelectedProducts.length
    }
    return selectedCount
  }

  public selectUnSelectProduct(deal: IDealRequest | undefined) {
    if (
      deal &&
      deal.products &&
      deal.products.length > 0 &&
      this.mProducts.length > 0
    ) {
      deal.products.forEach((p) => {
        // find product
        const productFound = this.mProducts.find(
          (product) =>
            product.productId === Number(p.product_id) &&
            product.weight === p.price_id
        )
        if (productFound) {
          const indexToBeUpdated = this.mProducts.indexOf(productFound)
          if (indexToBeUpdated !== -1) {
            // select product
            productFound.setIsSelected(true)
            this.mProducts[indexToBeUpdated] = productFound
          }
        }
      })
    }
  }
}
