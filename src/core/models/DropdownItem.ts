import TextUtils from "../utils/TextUtils"
import { IInfluencer } from "./Influencer"
export default class DropdownItem {
    private mId: number|string
    public get id() {
      return this.mId
    }
  
    private mName: string
    public get name() {
      return this.mName
    }

    constructor(sId: number|string, sName: string) {
        this.mId = sId
        this.mName = sName
    }

    public static getSelectedDropDowns(influencers: IInfluencer[]) {
      let arr: DropdownItem[] = []
      if(influencers && influencers.length > 0) {
        influencers.forEach(influencer => {
          arr.push(this.getDropDownObject(influencer))
        });
      }
      return arr
    }

    public static getDropDownObject(influencer: IInfluencer) {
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
      return new DropdownItem(influencer.id,displayVal)
    }
}