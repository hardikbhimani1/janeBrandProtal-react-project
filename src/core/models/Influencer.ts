import { IBadge } from "./Badge"
import DropdownItem from "./DropdownItem"

export interface IInfluencer {
  id: string
  name: string
  email: string
  mobile: string
}

export default class Influencer {
  private mId: string
  public get id() {
    return this.mId
  }

  private mName: string
  public get name() {
    return this.mName
  }

  private mEmail: string
  public get email() {
    return this.mEmail
  }

  private mMobile: string
  public get mobile() {
    return this.mMobile
  }

  public constructor() {}

  public initWithDetails(responseJson: IInfluencer) {
    this.mId = responseJson.id
    this.mName = responseJson.name
    this.mEmail = responseJson.email
    this.mMobile = responseJson.mobile
  }

  public static list(arrayOfInfluencers: any): Influencer[] {
    let finalArray: Influencer[] = []
    if (arrayOfInfluencers.length > 0) {
      for (let influencer of arrayOfInfluencers) {
        let influencerObj = new Influencer()
        influencerObj.initWithDetails(influencer)
        finalArray.push(influencerObj)
      }
    }
    return finalArray
  }

  public static initWithBadgeDetails(badgeJsonObj: IBadge): Influencer[] {
    let influencerArr: Influencer[] = []
    if (
      badgeJsonObj &&
      badgeJsonObj.influencers &&
      Array.isArray(badgeJsonObj.influencers)
    ) {
      badgeJsonObj.influencers.forEach(influencer => {
        let influencerObj = new Influencer()
        influencerObj.initWithDetails(influencer)
        influencerArr.push(influencerObj)
      });
    }
    return influencerArr
  }

  public getInfluencer(): IInfluencer {
    let influencerObj: IInfluencer = {
      id: this.mId,
      name: this.mName,
      email: this.mEmail,
      mobile: this.mMobile,
    }
    return influencerObj
  }

  public static getInfluencerFromDropDown(arr: DropdownItem[]): IInfluencer[] {
    let newArr: IInfluencer[] = []
    let iIDs: string[] = []
    if(arr && arr.length > 0) {
      arr.forEach(item => {
        const selectedInfluencer: IInfluencer = {
          id: `${item.id}`, 
          name: item.name, 
          mobile: '', 
          email: ''
        }
        if(!iIDs.includes(selectedInfluencer.id)) {
          iIDs.push(selectedInfluencer.id)
          newArr.push(selectedInfluencer)
        }
      });
    }
    iIDs = []
    return newArr
  }

  public static getInfluencerIDs(arr: DropdownItem[]) {
    let iIDs: string[] = []
    if(arr && arr.length > 0) {
      iIDs = arr.map((item) => item.id as string)
    }
    return iIDs
  }
}
