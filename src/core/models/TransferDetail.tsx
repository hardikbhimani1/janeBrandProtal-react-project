export enum TransferStatus {
    DECLINED="DECLINED",
    FAILED="FAILED",
    LOW_BALANCE_PENALTY="LOW_BALANCE_PENALTY",
    COMPLETED="COMPLETED",
    PENDING="PENDING",
    REATTEMPTING="REATTEMPTING",
}
export enum PaymentStatus {
   DEBIT="DEBIT",
   CREDIT="CREDIT"
}
export default class TransferDetail {
    private mId: number;
    public get id() {
        return this.mId;
    }
    private morderTokenNumber: string;
    public get orderTokenNumber() {
        return this.morderTokenNumber;
    }
    private mstate: TransferStatus;
    public get state() {
        return this.mstate;
    }
    private mtransactionType: PaymentStatus;
    public get transactionType() {
        return this.mtransactionType;
    }
    private mcreatedAt: Date;
    public get createdAt() {
        return this.mcreatedAt;
    }
    private mamount: number;
    public get amount() {
        return this.mamount;
    }
    private mattemptNumber: number;
    public get attemptNumber() {
        return this.mattemptNumber;
    }
    private mbankDetails: any;
    public get bankDetails() {
        return this.mbankDetails;
    }
    private mlinkedBankOrder: any;
    public get linkedBankOrder() {
        return this.mlinkedBankOrder;
    }
    public constructor(data: any) {
        this.mId = data.id;
        this.morderTokenNumber = data.orderTokenNumber;
        this.mstate = data.state;
        this.mtransactionType = data.transactionType;
        this.mcreatedAt = data.createdAt;
        this.mamount = data.amount;
        this.mattemptNumber = data.attemptNumber;
        this.mlinkedBankOrder = data.linkedBankOrder;
        this.mbankDetails = data.bankDetails;
    }
}
