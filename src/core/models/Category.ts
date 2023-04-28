
export interface ICategory {
    id: string;
    name: string;
}

export default class Category {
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

    public init(responseJson: ICategory) {
        this.mId = responseJson.id;
        this.mName = responseJson.name;
    }

    public setIsChecked(isChecked: boolean) {
        this.mIsSelected = isChecked
    }

    public setIndex(i: number) {
        this.mIndex = i
    }

    public static list(arrayOfCategories: any): Category[] {
        let finalArray: Category[] = [];
        if(arrayOfCategories.length > 0) {
            let allCategoryObj = new Category();
            allCategoryObj.init({id:"0",name:"All"});
            finalArray.push(allCategoryObj);
        }
        for (let category of arrayOfCategories) {
            let categoryObj = new Category();
            categoryObj.init(category);
            finalArray.push(categoryObj);
        }
        finalArray.forEach((c,i) => {
            c.setIndex(i)
        })
        return finalArray
    }

    public static getSelectedCategoryArray(idsOfCategories: string[]): Category[] {
        let finalArray: Category[] = [];
        for (let cId of idsOfCategories) {
            let categoryObj = new Category();
            categoryObj.init({id:cId,name:""});
            categoryObj.setIsChecked(true)
            finalArray.push(categoryObj);
        }
        finalArray.forEach((c,i) => {
            c.setIndex(i)
        })
        return finalArray
    }
}