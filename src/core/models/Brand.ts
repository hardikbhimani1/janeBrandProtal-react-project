import TextUtils from "../utils/TextUtils"


export type IBrandImage = {
  und: {
    fid: string,
    full_url?: string
  }[]
}

export type IBrandUndValue = {
  und: {
    value: string,
  }[]
}
export interface IBrand {
  brand_id: string
  brand_title: string | undefined
  brand_name: string | undefined
  brand_description: string | undefined
  brand_logo_file: undefined,
  brand_logo_url: string
  brand_image: string[] | undefined
  field_brand_logo: IBrandImage | undefined
  is_active: boolean
  vid: string
  uid: string
  nid: string
}

export interface IBrandResponse {
  vid: string
  uid: string
  nid: string
  title: string
  type: string
  body: IBrandUndValue
  field_brand_logo: IBrandImage | null | undefined,
  status: string
}

export type IBrandCreateOrUpdate = Omit<
  IBrand,
  "attached_badge_event"
>

export type IBrandCreate = Omit<
  IBrand,
  "brand_id" | "brand_logo_url"
>

export type IBrandUpdate = Omit<
  IBrand,
  "brand_logo_url"
>

export default class Brand {
  private mId: string
  public get id() {
    return this.mId
  }

  private mVid: string
  public get vid() {
    return this.mVid
  }

  private mUid: string
  public get uid() {
    return this.mUid
  }

  private mName: string
  public get name() {
    return this.mName
  }

  private mIsSelected: boolean
  public get isSelected() {
    return this.mIsSelected
  }

  private mIndex: number
  public get index() {
    return this.mIndex
  }

  private mLogoUrl: string
  public get logoUrl() {
    return this.mLogoUrl
  }

  private mLogoFileId: string
  public get logoFileId() {
    return this.mLogoFileId
  }

  private mDescription: string
  public get description() {
    return this.mDescription
  }

  private mIsActive: boolean
  public get isActive() {
    return this.mIsActive
  }

  private mIsLoaderActive: boolean
  public get isLoaderActive() {
    return this.mIsLoaderActive;
  }
  public setIsLoaderActive(flag: boolean) {
    this.mIsLoaderActive = flag;
  }

  public constructor() {
    this.mIsSelected = false
    this.mIsLoaderActive = false
  }

  public setIsActive(active: boolean) {
    this.mIsActive = active
  }

  public init(responseJson: IBrand) {
    this.mId = responseJson.brand_id
    this.mName = (responseJson.brand_title) ? responseJson.brand_title : ""
    if (TextUtils.isEmpty(this.mName)) {
      this.mName = (responseJson.brand_name) ? responseJson.brand_name : ""
    }

    this.mLogoUrl = null
    if (responseJson.brand_image && Array.isArray(responseJson.brand_image) && responseJson.brand_image.length > 0) {
      this.mLogoUrl = responseJson.brand_image[0]
    }
    this.mDescription = (responseJson.brand_description) ? responseJson.brand_description : ""
    this.mIsActive = (responseJson.is_active) ? responseJson.is_active : false
    this.mVid = responseJson.vid
  }

  public setIsChecked(isChecked: boolean) {
    this.mIsSelected = isChecked
  }

  public setIndex(i: number) {
    this.mIndex = i
  }

  public static list(arrayOfBrands: any): Brand[] {
    let finalArray: Brand[] = []
    if (arrayOfBrands.length > 0) {
      let allBrandObj = new Brand()
      allBrandObj.init({
        brand_id: "0",
        brand_title: "All Brands",
        brand_name: "All Brands",
        brand_description: null,
        brand_logo_file: null,
        brand_logo_url: "",
        brand_image: [],
        is_active: true,
        field_brand_logo: undefined,
        vid: undefined,
        uid: undefined,
        nid: "0",
      })
      finalArray.push(allBrandObj)
    }
    for (let brand of arrayOfBrands) {
      let brandObj = new Brand()
      brandObj.init(brand)
      finalArray.push(brandObj)
    }
    finalArray.forEach((b, i) => {
      b.setIndex(i)
    })
    return finalArray
  }

  public static withList(arrayOfBrands: any): Brand[] {
    let finalArray: Brand[] = []
    for (let brand of arrayOfBrands) {
      let brandObj = new Brand()
      brandObj.init(brand)
      finalArray.push(brandObj)
    }
    finalArray.forEach((b, i) => {
      b.setIndex(i)
    })
    return finalArray
  }

  public initWithDetails(responseJson: IBrandResponse) {
    this.mId = responseJson.nid
    this.mVid = responseJson.vid
    this.mUid = responseJson.uid
    this.mName = responseJson.title
    this.mDescription = undefined
    if (responseJson.body && responseJson.body.und && Array.isArray(responseJson.body.und) && responseJson.body.und.length > 0) {
      this.mDescription = responseJson.body.und[0].value
    }

    this.mLogoUrl = undefined
    if (responseJson.field_brand_logo && responseJson.field_brand_logo.und && Array.isArray(responseJson.field_brand_logo.und) && responseJson.body.und.length > 0) {
      this.mLogoFileId = responseJson.field_brand_logo.und[0].fid
      this.mLogoUrl = responseJson.field_brand_logo.und[0].full_url
    }

    this.mIsActive = (responseJson.status === "1") ? true : false
  }

  public static initWithDetails(brandJsonObj: IBrandResponse): Brand {
    let brand: Brand = undefined
    if (brandJsonObj && brandJsonObj.nid) {
      brand = new Brand()
      brand.initWithDetails(brandJsonObj)
    }
    return brand
  }

  public getBrand(): IBrand {
    let brandObj: IBrand = {
      brand_id: this.mId,
      brand_title: this.mName,
      brand_name: this.mName,
      brand_description: this.mDescription,
      brand_logo_file: undefined,
      brand_logo_url: this.mLogoUrl,
      brand_image: undefined,
      field_brand_logo: (this.mLogoFileId) ? { und: [{ fid: this.mLogoFileId }] } : undefined,
      is_active: this.mIsActive,
      vid: this.mVid,
      uid: this.mUid,
      nid: this.mId
    }
    return brandObj
  }

  public static getSelectedBrandArray(idsOfBrands: string[]): Brand[] {
    let finalArray: Brand[] = [];
    for (let bId of idsOfBrands) {
        let brandObj = new Brand();
        brandObj.init({
          brand_id: bId,
          brand_title: "",
          brand_name: "",
          brand_description: null,
          brand_logo_file: null,
          brand_logo_url: "",
          brand_image: [],
          is_active: true,
          field_brand_logo: undefined,
          vid: undefined,
          uid: undefined,
          nid: "0",
        });
        brandObj.setIsChecked(true)
        finalArray.push(brandObj);
    }
    finalArray.forEach((c,i) => {
        c.setIndex(i)
    })
    return finalArray
}
}
