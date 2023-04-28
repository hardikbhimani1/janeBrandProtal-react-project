import TextUtils from '../utils/TextUtils';
import WalletUserManager from '../utils/WalletUserManager';
import { bagIcon } from '../../components/wallet/icons';

export interface sourceUser{
    id:number
    firstName: null|string,
    lastName: null|string,
    name: null|string,
    logoUrl: null|string,
    isMasterUser: boolean
}
export interface targetUser{
    id:number
    firstName: null|string,
    lastName: null|string,
    name: null|string,
    logoUrl: null|string,
    isMasterUser: boolean
}


export default class RecentTransferDetail {
    private mId: number;
    public get id() {
        return this.mId;
    }

    private mstate: string;
    public get state() {
        return this.mstate;
    }
    
    private mcreatedAt: string;
    public get createdAt() {
        return this.mcreatedAt;
    }
    
    private mtotalAmount: number;
    public get totalAmount() {
        return this.mtotalAmount;
    }
    
    private mwalletOrderType: string;
    public get walletOrderType() {
        return this.mwalletOrderType;
    }

    private msourceUser: sourceUser;
    public get sourceUser() {
        return this.msourceUser;
    }

    private mtargetUser: targetUser;
    public get targetUser() {
        return this.mtargetUser;
    }

    private mIsOutTransfer: boolean;
    public get isOutTransfer() {
        return this.mIsOutTransfer;
    }

    private mPaidToOrReceivedFromName: string;
    public get paidToOrReceivedFromName() {
        return this.mPaidToOrReceivedFromName;
    }

    private mPaidToOrReceivedFromLogoUrl: string;
    public get paidToOrReceivedFromLogoUrl() {
        return this.mPaidToOrReceivedFromLogoUrl;
    }

    public constructor(data: any) {
        this.mId = data.id;
        this.mstate = data.state;
        this.mcreatedAt = data.createdAt;
        this.mtotalAmount = data.totalAmount;
        this.mwalletOrderType = data.walletOrderType;
        this.msourceUser = data.sourceUser;
        this.mtargetUser = data.targetUser;

        const loggedInUserID = WalletUserManager.shared().walletUser.getUserId
        if(data.sourceUser && data.sourceUser.id === loggedInUserID) {
            this.mIsOutTransfer = true
        }

        this.mPaidToOrReceivedFromName = ''
        if(this.mIsOutTransfer) {
            // OUT FROM WALLET
            let name = ''
            let logoUrl = ''
            if(this.mtargetUser && this.mtargetUser.name && !TextUtils.isEmpty(this.mtargetUser.name)) {
                name = this.mtargetUser.name
            } else if(this.mtargetUser && (this.mtargetUser.firstName || this.mtargetUser.lastName)) {
                const nameArr = []
                if(!TextUtils.isEmpty(this.mtargetUser.firstName)) {
                    nameArr.push(this.mtargetUser.firstName)
                }
                if(!TextUtils.isEmpty(this.mtargetUser.lastName)) {
                    nameArr.push(this.mtargetUser.lastName)
                }
                if(nameArr.length > 0) {
                    name = nameArr.join(" ")
                }
            }
            if(this.mtargetUser && this.mtargetUser.logoUrl && !TextUtils.isEmpty(this.mtargetUser.logoUrl)) {
                logoUrl = this.mtargetUser.logoUrl
            }
            this.mPaidToOrReceivedFromName = name
            this.mPaidToOrReceivedFromLogoUrl = logoUrl
        } else {
            // IN TO WALLET
            let name = ''
            let logoUrl = ''
            if(this.msourceUser && this.msourceUser.name && !TextUtils.isEmpty(this.msourceUser.name)) {
                name = this.msourceUser.name
            } else if(this.msourceUser && (this.msourceUser.firstName || this.msourceUser.lastName)) {
                const nameArr = []
                if(!TextUtils.isEmpty(this.msourceUser.firstName)) {
                    nameArr.push(this.msourceUser.firstName)
                }
                if(!TextUtils.isEmpty(this.msourceUser.lastName)) {
                    nameArr.push(this.msourceUser.lastName)
                }
                if(nameArr.length > 0) {
                    name = nameArr.join(" ")
                }
            }
            if(this.msourceUser && this.msourceUser.logoUrl && !TextUtils.isEmpty(this.msourceUser.logoUrl)) {
                logoUrl = this.msourceUser.logoUrl
            }
            this.mPaidToOrReceivedFromName = name
            this.mPaidToOrReceivedFromLogoUrl = logoUrl
        }

    }

    public static withList(arrayOfItems: any): RecentTransferDetail[] {
        let finalArray: RecentTransferDetail[] = []
        for (let item of arrayOfItems) {
          let itemObj = new RecentTransferDetail(item)
          finalArray.push(itemObj)
        }
        return finalArray
    }

    public displayAvtarLogo() {
        if(!TextUtils.isEmpty(this.mPaidToOrReceivedFromLogoUrl)) {
            return this.mPaidToOrReceivedFromLogoUrl
        }
        return bagIcon
    }

    public displayTransactionInfo() {
        let finalStr = ''
        const arr = []
        if(this.mIsOutTransfer) {
            arr.push('Paid to')
        } else {
            arr.push('Received from')
        }
        if(!TextUtils.isEmpty(this.mPaidToOrReceivedFromName)) {
            arr.push(this.mPaidToOrReceivedFromName)
        }
        // if(!TextUtils.isEmpty(this.mwalletOrderType)) {
        //     arr.push(this.mwalletOrderType)
        // }
        if(arr.length > 0) {
            finalStr = arr.join(" ")
        }
        return finalStr
    }
}
