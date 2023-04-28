import JsonUtils from "../utils/JsonUtils";

export type IBrandUser = {
  business_name: string
  phone: string
  country_code: string
  email: string
  profile_image_url: string
  profile_image_file: any
  profile_image_fid: string
}

export default class DrupalBrandUser {
  private mSessionId: string;
  public get sessionId(): string {
    return this.mSessionId;
  }

  private mSessionName: string;
  public get sessionName(): string {
    return this.mSessionName;
  }

  private mTokenId: string;
  public get tokenId(): string {
    return this.mTokenId;
  }

  private mUserId: string;
  public get userId(): string {
    return this.mUserId;
  }

  private mBusinessName: string;
  public get businessName(): string {
    return this.mBusinessName;
  }

  private mEmailAddress: string;
  public get emailAddress(): string {
    return this.mEmailAddress;
  }

  private mMobileNumber: string;
  public get mobileNumber(): string {
    return this.mMobileNumber;
  }

  private mProfilePicture: string;
  public get profilePicture(): string {
    return this.mProfilePicture;
  }

  private mProfilePictureFid: string;
  public get profilePictureFid(): string {
    return this.mProfilePictureFid;
  }

  public init(responseJson: any) {
    this.mSessionId = responseJson.sessid;
    this.mSessionName = responseJson.session_name;
    this.mTokenId = responseJson.token;
    this.initWithUserDetails(responseJson);
  }

  private initWithUserDetails(responseJson: any) {
    let userDetails = responseJson.user || responseJson;
    this.mUserId = userDetails.uid;
    this.mBusinessName = JsonUtils.getUndValue(userDetails.field_business_name)!;
    this.mEmailAddress = (userDetails.mail) ? userDetails.mail : '';
    this.mMobileNumber = JsonUtils.getUndNumberValue(userDetails.field_mobile_number)!;
    this.mProfilePictureFid = (userDetails.picture && userDetails.picture.fid) ? userDetails.picture.fid : undefined
    this.mProfilePicture = (userDetails.picture && userDetails.picture.full_url) ? userDetails.picture.full_url : undefined
  }

  public getUser(): IBrandUser {
    const userObj: IBrandUser = {
      business_name: this.mBusinessName,
      phone: this.mMobileNumber,
      country_code: 'US',
      email: this.mEmailAddress,
      profile_image_url: this.mProfilePicture,
      profile_image_file: undefined,
      profile_image_fid: this.mProfilePictureFid
    }
    return userObj
  }
}
