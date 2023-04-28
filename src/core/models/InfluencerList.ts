import TextUtils from "../utils/TextUtils"
import DropdownItem from "./DropdownItem"
import Influencer, { IInfluencer } from './Influencer';

export default class InfluencerList {
  private mTotalItems: number
  public get totalItems() {
    return this.mTotalItems
  }

  private mInfluencers: Influencer[]
  public get influencers() {
    return this.mInfluencers
  }

  public constructor() {}

  public initWithDefault() {
    this.mTotalItems = 0
    this.mInfluencers = []
  }

  public init(itemsResult: any) {
    this.mInfluencers = []
    if (itemsResult && Array.isArray(itemsResult)) {
      this.mInfluencers = Influencer.list(itemsResult)
    }
    this.mTotalItems = this.mInfluencers.length
  }

  public static initWithResult(result: any): InfluencerList | undefined {
    let iList: InfluencerList = undefined
    iList = new InfluencerList()
    iList.init(result)
    return iList
  }

  public getDropDownDataArr() {
    let arr: DropdownItem[] = []
    this.mInfluencers.forEach(influencer => {
      const nameVal = (!TextUtils.isEmpty(influencer.name)) ? influencer.name : ""
      const mobVal = (!TextUtils.isEmpty(influencer.mobile)) ? influencer.mobile : ""
      const emailVal = (!TextUtils.isEmpty(influencer.email)) ? influencer.email : ""
      let displayVal = ''

      if(!TextUtils.isEmpty(nameVal) && !TextUtils.isEmpty(mobVal)) {
        displayVal = nameVal + ` (${mobVal})`
      } else if(!TextUtils.isEmpty(mobVal)) {
        displayVal = mobVal
      } else if(!TextUtils.isEmpty(nameVal) && !TextUtils.isEmpty(emailVal)) {
        displayVal = nameVal + ` (${emailVal})`
      } else if(!TextUtils.isEmpty(emailVal)) {
        displayVal = emailVal
      } else if(!TextUtils.isEmpty(nameVal)) {
        displayVal = nameVal
      }
      arr.push(new DropdownItem(influencer.id,displayVal))
    });
    return arr
  }

  public static toInfluencerTypeList(arr: Influencer[]) {
    let iTypesList: IInfluencer[] = []
    arr.forEach(influencer => {
      iTypesList.push(influencer.getInfluencer())
    });
    return iTypesList
  }

  public static toInfluencerIDList(arr: Influencer[]) {
    let infIDList: string[] = []
    arr.forEach(influencer => {
      infIDList.push(influencer.id)
    });
    return infIDList
  }
}
