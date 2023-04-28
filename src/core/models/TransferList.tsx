import TransferDetail from "./TransferDetail";

export default class TransferList {

    public tranferList: TransferDetail[] = [];

    // constructor(params?: any) {
    //     if (Array.isArray(params)) {
    //         for (var i = 0; i < params.length; i++) {
    //             let tranferDetail = new TransferDetail(params[i]);
    //             this.tranferList.push(tranferDetail);
    //         }
    //     }
    // }

    public pushDataToInitialList(params: TransferDetail[]) {
        if (Array.isArray(params)) {
            for (var i = 0; i < params.length; i++) {
                let tranferDetail = new TransferDetail(params[i]);
                this.tranferList.push(tranferDetail);
            }
        }
    }

    public appendDataToLastInList(oldObj: TransferDetail[] ,newObj: TransferDetail[]) {
        this.tranferList=oldObj.concat(newObj);
    }

}
