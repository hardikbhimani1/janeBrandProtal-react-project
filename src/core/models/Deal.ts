import TextUtils from '../utils/TextUtils';
import Product, { IProductType } from './Product';
import Brand from './Brand';
import Category from './Category';
import DateUtils from '../utils/DateUtils';

export type IDealRequest = {
  deal_id: string;
  deal_title: string;
  is_active: boolean;
  discount_type: string;
  discount_value: string;
  discount_percentage: string;
  categories: string[];
  brands: string[];
  products: IProductType[];
  stores: string[];
  deal_start_time: string;
  deal_end_time: string;
  image_url?: string | null | undefined;
  terms_and_conditions: string;
  additional_details: string;
  deal_image_fid: string | undefined
}

export default class Deal {
  private mId: string;
  public get id() {
    return this.mId;
  }

  private mTitle: string;
  public get title() {
    return this.mTitle;
  }

  private mImageUrl: string | undefined;
  public get imgUrl() {
    return this.mImageUrl;
  }

  private mIsActive: boolean;
  public get isActive() {
    return this.mIsActive;
  }

  private mDealStartTime: string;
  public get dealStartTime() {
    return this.mDealStartTime;
  }

  private mDealEndTime: string;
  public get dealEndTime() {
    return this.mDealEndTime;
  }

  private mSelectedBrands: string[];
  public get selectedBrands() {
    return this.mSelectedBrands;
  }

  private mSelectedCategories: string[];
  public get selectedCategories() {
    return this.mSelectedCategories;
  }

  private mSelectedLocations: string[];
  public get selectedLocations() {
    return this.mSelectedLocations;
  }

  private mDiscountType: string;
  public get discountType() {
    return this.mDiscountType;
  }

  private mDiscountValue: string;
  public get discountValue() {
    return this.mDiscountValue;
  }

  private mDiscountPercentage: string;
  public get discountPercentage() {
    return this.mDiscountPercentage;
  }

  private mTermsAndConditions: string;
  public get termsAndConditions() {
    return this.mTermsAndConditions;
  }

  private mDescription: string;
  public get description() {
    return this.mDescription;
  }

  private mFileId: string
  public get fileId() {
    return this.mFileId
  }

  private mProducts: Product[]
  public get products() {
    return this.mProducts
  }
  
  private mIsLoaderActive: boolean
  public get isLoaderActive() {
    return this.mIsLoaderActive;
  }
  
  public setIsLoaderActive(flag: boolean) {
    this.mIsLoaderActive = flag;
  }
  
  public constructor() {
    this.mIsLoaderActive = false
    this.mProducts = []
  }

  public init(responseJson: any) {

  }

  public initWithListObject(responseJson: any) {
    this.mId = responseJson.deal_id
    this.mTitle = responseJson.title
    if (!this.mTitle || TextUtils.isEmpty(this.mTitle)) {
      this.mTitle = responseJson.deal_title
    }
    this.mImageUrl = undefined
    if (responseJson.image && Array.isArray(responseJson.image) && responseJson.image.length > 0) {
      this.mImageUrl = responseJson.image[0]
    }
    this.mIsActive = responseJson.is_active
    this.mDealStartTime = responseJson.deal_start_time
    this.mDealEndTime = responseJson.deal_end_time
    this.mSelectedCategories = []
    this.mSelectedBrands = []
    this.mSelectedLocations = []
    if (responseJson.brands && Array.isArray(responseJson.brands)) {
      this.mSelectedBrands = responseJson.brands
    }
    if (responseJson.categories && Array.isArray(responseJson.categories)) {
      this.mSelectedCategories = responseJson.categories
    }
    if (responseJson.stores && Array.isArray(responseJson.stores)) {
      this.mSelectedLocations = responseJson.stores
    }
    this.mDiscountType = responseJson.discount_type
    this.mDiscountValue = responseJson.discount_value
    this.mDiscountPercentage = responseJson.discount_percentage
    this.mTermsAndConditions = ""
    this.mDescription = ""
  }

  public initWithDealDetailsObject(responseJson: IDealRequest) {
    this.mId = responseJson.deal_id
    this.mTitle = responseJson.deal_title
    this.mIsActive = responseJson.is_active
    this.mDealStartTime = responseJson.deal_start_time
    this.mDealEndTime = responseJson.deal_end_time
    this.mSelectedCategories = []
    this.mSelectedBrands = []
    this.mSelectedLocations = []
    if (responseJson.brands && Array.isArray(responseJson.brands)) {
      this.mSelectedBrands = responseJson.brands
    }
    if (responseJson.categories && Array.isArray(responseJson.categories)) {
      this.mSelectedCategories = responseJson.categories
    }
    if (responseJson.stores && Array.isArray(responseJson.stores)) {
      this.mSelectedLocations = responseJson.stores
    }
    this.mDiscountType = responseJson.discount_type
    this.mDiscountValue = responseJson.discount_value
    this.mDiscountPercentage = responseJson.discount_percentage
    this.mTermsAndConditions = responseJson.terms_and_conditions
    this.mDescription = responseJson.additional_details

    this.mImageUrl = undefined
    if (responseJson.image_url) {
      this.mImageUrl = responseJson.image_url
    }

    this.mFileId = undefined
    if (responseJson.deal_image_fid && responseJson.deal_image_fid.length > 0) {
      const fid = responseJson.deal_image_fid
      if (!TextUtils.isEmpty(fid)) {
        this.mFileId = fid
      }
    }

    this.mProducts = Product.listWithDeal(responseJson)
  }

  public static list(arrayOfDeals: any): Deal[] {
    let finalArray: Deal[] = [];
    if (arrayOfDeals.length > 0) {
      for (let deal of arrayOfDeals) {
        let dealObj = new Deal();
        dealObj.initWithListObject(deal)
        finalArray.push(dealObj);
      }
    }
    return finalArray
  }

  public static initWithDetails(dealJsonObj: IDealRequest): Deal {
    let deal: Deal = undefined;
    if (dealJsonObj && dealJsonObj.deal_id) {
      deal = new Deal();
      deal.initWithDealDetailsObject(dealJsonObj)
    }
    return deal;
  }

  public displayDiscount() {
    if (this.mDiscountType.toLocaleLowerCase() === 'fixed') {
      return `$${this.mDiscountValue}`
    } else {
      return `${this.mDiscountPercentage}%`
    }
  }

  public getDealRequest(): IDealRequest {

    let productTypesArr: IProductType[] = []
    this.products.forEach(p => {
      productTypesArr.push(p.getProductType())
    });

    let dealReq: IDealRequest = {
      deal_id: this.mId,
      deal_title: this.mTitle,
      is_active: this.mIsActive,
      discount_type: this.mDiscountType,
      discount_value: this.mDiscountValue,
      discount_percentage: this.mDiscountPercentage,
      categories: this.mSelectedCategories,
      brands: this.mSelectedBrands,
      products: productTypesArr,
      stores: this.mSelectedLocations,
      deal_start_time: this.mDealStartTime,
      deal_end_time: this.mDealEndTime,
      image_url: this.mImageUrl,
      terms_and_conditions: this.mTermsAndConditions,
      additional_details: this.mDescription,
      deal_image_fid: (this.mFileId) ? this.mFileId : undefined,
    }
    return dealReq
  }

  public getSelectedBrandArray(): Brand[] {
    return Brand.getSelectedBrandArray(this.mSelectedBrands)
  }

  public getSelectedCategoryArray(): Category[] {
    return Category.getSelectedCategoryArray(this.mSelectedCategories)
  }

  public displayDealStartDate() {
    return DateUtils.toAnotherFormat(this.mDealStartTime,'YYYY-MM-DD','MM-DD-YYYY')
  }

  public displayDealEndDate() {
    return DateUtils.toAnotherFormat(this.mDealEndTime,'YYYY-MM-DD','MM-DD-YYYY')
  }
}

/*
{
  "nid": "193",
  "title": "Mint Chocolate Chip (100mg THC)",
  "image": null,
  "is_active": "TRUE",
  "deal_start_time": "2022-12-12",
  "deal_end_time": "2023-12-12",
  "category": [
    "Sleepy",
    "Relieved",
    "Relaxed",
    "Focused",
    "Energized",
    "Aroused",
    "Euphoric",
    "Flower",
    "Pre-Rolls",
    "Concentrates",
    "Edibles",
    "Accessories",
    "Beverages",
    "Pills",
    "Tinctures",
    "Topicals",
    "Extra Strength",
    "Low Dose",
    "Suppositories",
    "Sublinguals",
    "Other"
  ],
  "store": [
    "New York Store",
    "LA Store"
  ],
  "discount_type": "Fixed",
  "discount_value": "2",
  "discount_percentage": "",
  "products": null,
  "brands": null
}
*/