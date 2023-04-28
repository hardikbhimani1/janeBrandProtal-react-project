import { IDealRequest } from "./Deal"

export type IProduct = {
  product_id: number
  name: string
  custom_name: string
  weight: string
  brand: string
}

export type IProductType = {
    product_id: string,
    price_id: string,
    product_name: string,
}

export type IProductReqestBody = {
    page: number
    pageSize: number
    brands: string[]
    store_ids: number[]
    product_ids: number[]
    query: string
    client: string
}

export default class Product {
  private mProductId: number
  public get productId() {
    return this.mProductId
  }

  private mName: string
  public get name() {
    return this.mName
  }

  private mCustomName: string
  public get customName() {
    return this.mCustomName
  }

  private mWeight: string
  public get weight() {
    return this.mWeight
  }

  private mBrand: string
  public get brand() {
    return this.mBrand
  }

  private mIsSelected: boolean
  public get isSelected() {
    return this.mIsSelected
  }

  public setIsSelected(pIsSelected: boolean) {
    this.mIsSelected = pIsSelected
  }

  public constructor() {
    this.mIsSelected = false
  }

  public initWithDetails(productJsonObj: IProduct) {
    this.mProductId = productJsonObj.product_id
    this.mName = productJsonObj.name
    this.mCustomName = productJsonObj.custom_name
    this.mWeight = productJsonObj.weight
    this.mBrand = productJsonObj.brand
  }

  public static list(arrayOfProducts: any): Product[] {
    let finalArray: Product[] = [];
    if (arrayOfProducts.length > 0) {
      for (let product of arrayOfProducts) {
        let productObj = new Product();
        productObj.initWithDetails(product)
        finalArray.push(productObj);
      }
    }
    return finalArray
  }

  public getProductType(): IProductType {
    const pType = {
        product_id: `${this.productId}`,
        price_id: this.mWeight,
        product_name: this.mCustomName
    }
    return pType
  }

  public static listWithDeal(deal: IDealRequest): Product[] {
    let finalArray: Product[] = [];
    if (deal.products && deal.products.length > 0) {
      for (let productType of deal.products) {
        let productObj = new Product();
        const p = {
            product_id: Number(productType.product_id),
            name: productType.product_name,
            custom_name: productType.product_name,
            weight: productType.price_id,
            brand: ""
        }
        productObj.initWithDetails(p)
        finalArray.push(productObj);
      }
    }
    return finalArray
  }

  public static productWithType(deal: IDealRequest): Product {
    let finalArray: Product[] = [];
    if (deal.products && deal.products.length > 0) {
      for (let productType of deal.products) {
        let productObj = new Product();
        const p = {
            product_id: Number(productType.product_id),
            name: productType.product_name,
            custom_name: productType.product_name,
            weight: productType.price_id,
            brand: ""
        }
        productObj.initWithDetails(p)
        finalArray.push(productObj);
      }
    }
    return finalArray.length > 0 ? finalArray[0] : undefined
  }

}
