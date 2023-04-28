export interface IStore {
    store_id: string;
    store_title: string;
}

export default class Store {
    private mId: string;
    public get id() {
      return this.mId;
    }
  
    private mName: string;
    public get name() {
      return this.mName;
    }

    private mIsSelected: boolean;
    public get isSelected() {
      return this.mIsSelected;
    }

    private mIndex: number;
    public get index() {
      return this.mIndex;
    }

    public constructor() {
        this.mIsSelected = false
    }

    public init(responseJson: IStore) {
        this.mId = responseJson.store_id;
        this.mName = responseJson.store_title;
    }

    public setIsChecked(isChecked: boolean) {
        this.mIsSelected = isChecked
    }

    public setIndex(i: number) {
        this.mIndex = i
    }

    public static list(arrayOfStores: any): Store[] {
        let finalArray: Store[] = [];
        if(arrayOfStores.length > 0) {
            let allStoreObj = new Store();
            allStoreObj.init({store_id:"0",store_title:"All"});
            finalArray.push(allStoreObj);
        }
        for (let store of arrayOfStores) {
            let storeObj = new Store();
            storeObj.init(store);
            finalArray.push(storeObj);
        }
        finalArray.forEach((s,i) => {
            s.setIndex(i)
        })
        return finalArray
    }
}