import { BaseResponse } from "../models/BaseResponse";
import TextUtils from "../utils/TextUtils";

export default class YodleeResponse extends BaseResponse {

    private mAction: string = '';
    public get action(): string {
        return this.mAction;
    }

    private mFnToCall: string = '';
    public get fnToCall(): string {
        return this.mFnToCall;
    }

    private mProviderId: Number = -1;
    public get providerId(): Number {
        return this.mProviderId;
    }

    private mProviderName: string = '';
    public get providerName(): string {
        return this.mProviderName;
    }

    private mRequestId: string = '';
    public get requestId(): string {
        return this.mRequestId;
    }

    private mStatus: string = '';
    public get status(): string {
        return this.mStatus;
    }

    private mAdditionalStatus: string = '';
    public get additionalStatus(): string {
        return this.mAdditionalStatus;
    }

    private mProviderAccountId: Number = -1;
    public get providerAccountId(): Number {
        return this.mProviderAccountId;
    }

    private mAccountId: string = '';
    public get accountId(): string {
        return this.mAccountId;
    }

    public isAccountFound(): boolean {
        if(this.mProviderId !== -1 && this.mProviderAccountId !== -1 && !TextUtils.isEmpty(this.mAccountId)) {
            return true;
        }
        return false;
    }

    public accountIDs(): Array<string> {
        let sAccountIDs: Array<string> = [];
        if(this.isAccountFound()) {
            sAccountIDs.push(this.mAccountId);
        }
        return sAccountIDs;
    }

    public init(responseJson: any) {
        super.init(responseJson);
        if(responseJson) {
            this.mAction = responseJson.action || "";
            this.mFnToCall = responseJson.fnToCall || "";

            if(responseJson.sites && Array.isArray(responseJson.sites) && responseJson.sites.length > 0) {
                let sites = responseJson.sites[0];
                this.mProviderId = sites.providerId || -1;
                this.mProviderAccountId = sites.providerAccountId || -1;
                this.mProviderName = sites.providerName || "";
                this.mRequestId = sites.requestId || "";
                this.mStatus = sites.status || "";
                this.mAdditionalStatus = sites.additionalStatus || "";
                this.mAccountId = sites.accountId || "";
            } else {
                this.mStatus = responseJson.status || "";
            }
        }
        
    }
}