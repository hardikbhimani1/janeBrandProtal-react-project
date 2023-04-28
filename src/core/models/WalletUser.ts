import TextUtils from "../utils/TextUtils";

export type IUpdateMerchantWalletUser = {
    id: number;
    stateLicenseFileId?: string;
    cannabisLicenseFileId?: string;
    name?: string;
    logoUrl?: string;
    // loq8UserId: string;
    // businessType: string;
    // licenseNum: string;
    // licenseExpiry: string;
    // ein: string;
    // logoUrl: string;
    // submitForVerification: boolean;
}

export default class WalletUser {

    private accountType: string;
    private balanceTokens: number;
    private bankAccountLinked: boolean;
    private cannabisLicense: string;
    private ein:string;
    private isVirtualWalletUser:boolean;
    private licenseExpiry:string;
    private licenseNum:string;
    private logoUrl:string;
    private loq8UserId:string;
    private name:string;
    private primaryContact:string;
    private state:string;
    private stateLicense:string;
    private usableBalanceTokens:number;
    private userId:number;
    private walletUserRole:string;
    private emailId:string;
    private partnerInfo:any;

    constructor(params:any) {

        // User ID 3072
        if(params["id"]){
            this.userId = params["id"];
        }

        // User ID "3072"
        let uId = params["userId"]
        if (uId && (typeof uId === 'string' || uId instanceof String)) {
            this.userId = Number(params["userId"]);
        }

        // Email ID "kiva@yopmail.com"
        if(!TextUtils.isEmpty(params["emailId"])){
            this.emailId = params["emailId"];
        }

        // Email ID "kiva@yopmail.com"
        if(!TextUtils.isEmpty(params["primaryContact"])){
            this.primaryContact = params["primaryContact"];
        }

        // Balance tokens
        this.balanceTokens = 0
        if(params.hasOwnProperty("balanceTokens")){
            const pBalanceTokens = params["balanceTokens"]
            if(pBalanceTokens && (typeof pBalanceTokens === 'string' || pBalanceTokens instanceof String)) {
                this.balanceTokens = Number(pBalanceTokens);
            }
            if(pBalanceTokens && (typeof pBalanceTokens === 'number' || pBalanceTokens instanceof Number)) {
                this.balanceTokens = Number(pBalanceTokens);
            }    
        }

        // Usable balance tokens
        this.usableBalanceTokens = 0
        if(params.hasOwnProperty("usableBalanceTokens")){
            const pUsableBalanceTokens = params["usableBalanceTokens"]
            if(pUsableBalanceTokens && (typeof pUsableBalanceTokens === 'string' || pUsableBalanceTokens instanceof String)) {
                this.usableBalanceTokens = Number(pUsableBalanceTokens);
            }
            if(pUsableBalanceTokens && (typeof pUsableBalanceTokens === 'number' || pUsableBalanceTokens instanceof Number)) {
                this.usableBalanceTokens = Number(pUsableBalanceTokens);
            }    
        }

        // Name "KIVA INC."
        if(!TextUtils.isEmpty(params["name"])){
            this.name = params["name"];
        }

        // EIN "12-3456789"
        if(!TextUtils.isEmpty(params["ein"])){
            this.ein = params["ein"];
        }

        // License Number "KIVA-123"
        if(!TextUtils.isEmpty(params["licenseNum"])){
            this.licenseNum = params["licenseNum"];
        }

        // License expiry date "29/03/2040"
        if(!TextUtils.isEmpty(params["licenseExpiry"])){
            this.licenseExpiry = params["licenseExpiry"];
        }

        // Cannabis License Image Url.
        if(!TextUtils.isEmpty(params["cannabisLicense"])){
            this.cannabisLicense = params["cannabisLicense"];
        }

        // State License Image Url.
        if(!TextUtils.isEmpty(params["stateLicense"])){
            this.stateLicense = params["stateLicense"];
        }

        // Brand Logo Url
        if(!TextUtils.isEmpty(params["logoUrl"])){
            this.logoUrl = params["logoUrl"];
        }

        // State "ACTIVE"
        if(!TextUtils.isEmpty(params["state"])){
            this.state = params["state"];
        }

        // Is Virtual Wallet User "false" or false
        this.isVirtualWalletUser = false
        if(params.hasOwnProperty("isVirtualWalletUser")){
            const pIsVirtualUser = params["isVirtualWalletUser"]
            if(pIsVirtualUser && (typeof pIsVirtualUser === 'string' || pIsVirtualUser instanceof String)) {
                this.isVirtualWalletUser = (pIsVirtualUser === 'true') ? true : false;
            }
            if(pIsVirtualUser && typeof pIsVirtualUser === 'boolean') {
                this.isVirtualWalletUser = pIsVirtualUser;
            }
        }

        // Is Bank Account Linked "true" or true
        this.bankAccountLinked = false
        if(params.hasOwnProperty("bankAccountLinked")){
            const pBankAccountLinked = params["bankAccountLinked"]
            if(pBankAccountLinked && (typeof pBankAccountLinked === 'string' || pBankAccountLinked instanceof String)) {
                this.bankAccountLinked = (pBankAccountLinked === 'true') ? true : false;
            }
            if(pBankAccountLinked && typeof pBankAccountLinked === 'boolean') {
                this.bankAccountLinked = pBankAccountLinked;
            }
        }

        // Wallet User Role "Merchant"
        if(!TextUtils.isEmpty(params["walletUserRole"])){
            this.walletUserRole = params["walletUserRole"];
        }

        // Loq8 user ID (Not important now for brand portal)
        if(!TextUtils.isEmpty(params["loq8UserId"])){
            this.loq8UserId = params["loq8UserId"];
        }

        // Account Type "WALLET_USER"
        if(!TextUtils.isEmpty(params["accountType"])) {
            this.accountType = params["accountType"];
        }
    }


    public get gAccountType(): string | "" {
        return this.accountType;
    }

    public get getEmailId(): string | undefined {
        if(!TextUtils.isEmpty(this.emailId)){
             return this.emailId;
        }
        return undefined;
    }

    public get getPartnerInfo(): any | undefined {
        if(!TextUtils.isEmpty(this.partnerInfo)){
             return this.partnerInfo;
        }
        return undefined;
    }

      //Get Linked Wallet is enable or disable state
    public get getLinkedWalletEnabled(): boolean | false {
        if(this.isVirtualWalletUser === false){
            return true;
        }
        return false;
    }

    public get getIsVirtualWalletUser(): boolean | false {
        if(this.isVirtualWalletUser === true){
            return true;
        }
        return false;
    }

    public get getBalanceToken(): number | 0 {
        return this.balanceTokens;
    }

    public get getIsBankAccountLinked(): boolean | false {
        if( this.bankAccountLinked === true){
             return true;
        }
        return false;
    }

    public get getCannbisLicenseImage(): string | undefined {
        if(!TextUtils.isEmpty(this.cannabisLicense)){
             return this.cannabisLicense;
        }
        return undefined;
    }

    public get getEin(): string | undefined {
        if(!TextUtils.isEmpty(this.ein)){
             return this.ein;
        }
        return undefined;
    }

    public get getlicenseExpiry(): string | undefined {
        if(!TextUtils.isEmpty(this.licenseExpiry)){
             return this.licenseExpiry;
        }
        return undefined;
    }

    public get getLicenseExpiry(): string | undefined {
        if(!TextUtils.isEmpty(this.licenseExpiry)){
             return this.licenseExpiry;
        }
        return undefined;
    }

    public get getlicenseNumber(): string | undefined {
        if(!TextUtils.isEmpty(this.licenseNum)){
             return this.licenseNum;
        }
        return undefined;
    }

    public get getLogoUrl(): string | undefined {
        if(!TextUtils.isEmpty(this.logoUrl)){
             return this.logoUrl;
        }
        return undefined;
    }

    public get getLoq8UserId(): string | undefined {
        if(!TextUtils.isEmpty(this.loq8UserId)){
             return this.loq8UserId;
        }
        return undefined;
    }

    public get getBrandName(): string | undefined {
        if(!TextUtils.isEmpty(this.name)){
             return this.name;
        }
        return undefined;
    }

    public get getPrimaryContact(): string | undefined {
        if(!TextUtils.isEmpty(this.primaryContact)){
             return this.primaryContact;
        }
        return undefined;
    }

    public get getState(): string | undefined {
        if(!TextUtils.isEmpty(this.state)){
             return this.state;
        }
        return undefined;
    }

    public get getStateLicense(): string | undefined {
        if(!TextUtils.isEmpty(this.stateLicense)){
             return this.stateLicense;
        }
        return undefined;
    }

    public get getUsableBalanceTokens(): number  {
        return this.usableBalanceTokens;
        
    }

    public get getUserId(): number | undefined {
        if(this.userId){
             return this.userId;
        }
        return undefined;
    }

    public get getWalletUserRole(): string | undefined {
        if(!TextUtils.isEmpty(this.walletUserRole)){
             return this.walletUserRole;
        }
        return undefined;
    }

    public isWalletCreated() {
        const isBankAccountLinked = this.bankAccountLinked
        const isVirtualWalletUser = this.isVirtualWalletUser
        const isWalletCreated = (!isBankAccountLinked && !isVirtualWalletUser) ? false : true
        return isWalletCreated
    }

    public loggedInUserEmail() {
        if(!TextUtils.isEmpty(this.getEmailId)) {
            return this.getEmailId
        }
        if(!TextUtils.isEmpty(this.getPrimaryContact)) {
            return this.getPrimaryContact
        }
        return ''
    }


}