import dayjs from "dayjs"
import Brand from '../models/Brand';
import Category from '../models/Category';
import { IDealRequest } from "../models/Deal"
import Store from '../models/Store';
import { ApiError } from "../webservice/ApiError"
import TextUtils from './TextUtils';

export default class DealUtils {
  public static selectOrUnselectBrand(selectedBrand: Brand, sBrands: Brand[]) {
    if (selectedBrand.id === "0") {
      const isChecked = !selectedBrand.isSelected
      sBrands.forEach((b: Brand) => {
        b.setIsChecked(isChecked)
      })
      return sBrands
    } else {
      const isChecked = !selectedBrand.isSelected
      selectedBrand.setIsChecked(isChecked)
      sBrands[selectedBrand.index] = selectedBrand

      let otherBrands = sBrands.filter(
        (b: Brand) => b.id !== "0" && b.isSelected === true
      )
      if (otherBrands.length > 0) {
        if (otherBrands.length === sBrands.length - 1) {
          // all selected
          let allBrandItems = sBrands.filter(
            (b: Brand) => b.id === "0" && b.isSelected === false
          )
          if (allBrandItems.length > 0) {
            let allBrandItem = allBrandItems[0]
            allBrandItem.setIsChecked(true)
            sBrands[allBrandItem.index] = allBrandItem
          }
        } else {
          let allBrandItems = sBrands.filter(
            (b: Brand) => b.id === "0" && b.isSelected === true
          )
          if (allBrandItems.length > 0) {
            let allBrandItem = allBrandItems[0]
            allBrandItem.setIsChecked(false)
            sBrands[allBrandItem.index] = allBrandItem
          }
        }
      } else {
        let allBrandItems = sBrands.filter(
          (b: Brand) => b.id === "0" && b.isSelected === true
        )
        if (allBrandItems.length > 0) {
          let allBrandItem = allBrandItems[0]
          allBrandItem.setIsChecked(false)
          sBrands[allBrandItem.index] = allBrandItem
        }
      }
      return sBrands
    }
  }

  public static unSelectAllBrands(sBrands: Brand[]) {
    sBrands.forEach((b: Brand) => {
      b.setIsChecked(false)
    })
    return sBrands
  }

  public static selectOrUnselectCategory(
    selectedCategory: Category,
    sCategories: Category[]
  ) {
    if (selectedCategory.id === "0") {
      const isChecked = !selectedCategory.isSelected
      sCategories.forEach((b: Category) => {
        b.setIsChecked(isChecked)
      })
      return sCategories
    } else {
      const isChecked = !selectedCategory.isSelected
      selectedCategory.setIsChecked(isChecked)
      sCategories[selectedCategory.index] = selectedCategory

      let otherBrands = sCategories.filter(
        (c: Category) => c.id !== "0" && c.isSelected === true
      )
      if (otherBrands.length > 0) {
        if (otherBrands.length === sCategories.length - 1) {
          // all selected
          let allCategoryItems = sCategories.filter(
            (c: Category) => c.id === "0" && c.isSelected === false
          )
          if (allCategoryItems.length > 0) {
            let allCategoryItem = allCategoryItems[0]
            allCategoryItem.setIsChecked(true)
            sCategories[allCategoryItem.index] = allCategoryItem
          }
        } else {
          let allCategoryItems = sCategories.filter(
            (c: Category) => c.id === "0" && c.isSelected === true
          )
          if (allCategoryItems.length > 0) {
            let allCategoryItem = allCategoryItems[0]
            allCategoryItem.setIsChecked(false)
            sCategories[allCategoryItem.index] = allCategoryItem
          }
        }
      } else {
        let allCategoryItems = sCategories.filter(
          (c: Category) => c.id === "0" && c.isSelected === true
        )
        if (allCategoryItems.length > 0) {
          let allCategoryItem = allCategoryItems[0]
          allCategoryItem.setIsChecked(false)
          sCategories[allCategoryItem.index] = allCategoryItem
        }
      }
      return sCategories
    }
  }

  public static unSelectAllStores(sStores: Store[]) {
    sStores.forEach((s: Store) => {
      s.setIsChecked(false)
    })
    return sStores
  }

  public static unSelectAllCategories(sCategories: Category[]) {
    sCategories.forEach((c: Category) => {
      c.setIsChecked(false)
    })
    return sCategories
  }

  public static selectOrUnselectStore(selectedStore: Store, sStores: Store[]) {
    if (selectedStore.id === "0") {
      const isChecked = !selectedStore.isSelected
      sStores.forEach((s: Store) => {
        s.setIsChecked(isChecked)
      })
      return sStores
    } else {
      const isChecked = !selectedStore.isSelected
      selectedStore.setIsChecked(isChecked)
      sStores[selectedStore.index] = selectedStore

      let otherBrands = sStores.filter(
        (s: Store) => s.id !== "0" && s.isSelected === true
      )
      if (otherBrands.length > 0) {
        if (otherBrands.length === sStores.length - 1) {
          // all selected
          let allStoreItems = sStores.filter(
            (s: Store) => s.id === "0" && s.isSelected === false
          )
          if (allStoreItems.length > 0) {
            let allStoreItem = allStoreItems[0]
            allStoreItem.setIsChecked(true)
            sStores[allStoreItem.index] = allStoreItem
          }
        } else {
          let allStoreItems = sStores.filter(
            (s: Store) => s.id === "0" && s.isSelected === true
          )
          if (allStoreItems.length > 0) {
            let allStoreItem = allStoreItems[0]
            allStoreItem.setIsChecked(false)
            sStores[allStoreItem.index] = allStoreItem
          }
        }
      } else {
        let allStoreItems = sStores.filter(
          (s: Store) => s.id === "0" && s.isSelected === true
        )
        if (allStoreItems.length > 0) {
          let allStoreItem = allStoreItems[0]
          allStoreItem.setIsChecked(false)
          sStores[allStoreItem.index] = allStoreItem
        }
      }
      return sStores
    }
  }

  public static updateSelectedCategories(
    arrayOfCategoryIds: string[],
    sCategories: Category[]
  ) {
    if (arrayOfCategoryIds && arrayOfCategoryIds.length > 0) {
      if (sCategories.length - 1 === arrayOfCategoryIds.length) {
        // all selected
        sCategories.forEach((c: Category) => {
          c.setIsChecked(true)
        })
        return sCategories
      } else {
        // not all selected, few selected
        sCategories.forEach((c: Category) => {
          if (arrayOfCategoryIds.includes(c.id)) {
            c.setIsChecked(true)
          } else {
          }
        })
        return sCategories
      }
    }
    return sCategories
  }

  public static updateSelectedBrands(
    arrayOfBrandIds: string[],
    sBrands: Brand[]
  ) {
    if (arrayOfBrandIds && arrayOfBrandIds.length > 0) {
      if (sBrands.length - 1 === arrayOfBrandIds.length) {
        // all selected
        sBrands.forEach((b: Brand) => {
          b.setIsChecked(true)
        })
        return sBrands
      } else {
        // not all selected, few selected
        sBrands.forEach((b: Brand) => {
          if (arrayOfBrandIds.includes(b.id)) {
            b.setIsChecked(true)
          }
        })
        return sBrands
      }
    }
    return sBrands
  }

  public static updateSelectedStores(
    arrayOfStoreIds: string[],
    sStores: Store[]
  ) {
    if (arrayOfStoreIds && arrayOfStoreIds.length > 0) {
      if (sStores.length - 1 === arrayOfStoreIds.length) {
        // all selected
        sStores.forEach((s: Store) => {
          s.setIsChecked(true)
        })
        return sStores
      } else {
        // not all selected, few selected
        sStores.forEach((s: Store) => {
          if (arrayOfStoreIds.includes(s.id)) {
            s.setIsChecked(true)
          }
        })
        return sStores
      }
    }
    return sStores
  }

  public static getSelectedBrands(sBrands: Brand[]) {
    let finalArray: string[] = []
    let selectedBrands = sBrands.filter(
      (b: Brand) => b.id !== "0" && b.isSelected === true
    )
    if (selectedBrands.length > 0) {
      finalArray = selectedBrands.map((b) => b.id)
    }
    return finalArray
  }

  public static selectAllBrands(sBrands: Brand[]) {
    let finalArray: Brand[] = []
    const newArr = [...sBrands]
    newArr.forEach(b => {
      const newBrand = Object.assign(new Brand(), b)
      newBrand.setIsChecked(true)
      finalArray.push(newBrand)
    });    
    return finalArray
  }

  public static getSelectedCategories(sCategories: Category[]) {
    let finalArray: string[] = []
    let selectedCategories = sCategories.filter(
      (c: Category) => c.id !== "0" && c.isSelected === true
    )
    if (selectedCategories.length > 0) {
      finalArray = selectedCategories.map((c) => c.id)
    }
    return finalArray
  }

  public static getSelectedLocations(sStores: Store[]) {
    let finalArray: string[] = []
    let selectedStores = sStores.filter(
      (s: Store) => s.id !== "0" && s.isSelected === true
    )
    if (selectedStores.length > 0) {
      finalArray = selectedStores.map((s) => s.id)
    }
    return finalArray
  }

  public static checkIfDealAvailableOrNot(deal: IDealRequest): ApiError {
    if (!deal) {
      return new ApiError(500, "Deal type object not available.")
    }
    return undefined
  }

  public static isStep1Validated(deal: IDealRequest): ApiError {
    let error: ApiError = undefined

    error = this.checkIfDealAvailableOrNot(deal)
    if (error) return error

    if (
      !deal.deal_title ||
      (deal.deal_title && TextUtils.isEmpty(deal.deal_title))
    ) {
      error = new ApiError(500, "Deal title is empty.")
      return error
    }

    if (
      !deal.discount_type ||
      (deal.discount_type && TextUtils.isEmpty(deal.discount_type))
    ) {
      error = new ApiError(500, "Deal discount type is empty.")
      return error
    }

    if (
      deal.discount_type === "fixed" &&
      !TextUtils.isGreaterThenZero(deal.discount_value)
    ) {
      error = new ApiError(500, "Please provide discount value.")
      return error
    }

    if (
      deal.discount_type === "percentage" &&
      !TextUtils.isGreaterThenZero(deal.discount_percentage)
    ) {
      error = new ApiError(500, "Please provide proper discount value.")
      return error
    }

    return error
  }

  public static isStep2Validated(deal: IDealRequest,brands: string[],categories: string[]): ApiError {
    let error: ApiError = undefined

    error = this.checkIfDealAvailableOrNot(deal)
    if (error) return error

    const isBrandsSelected = (brands && brands.length > 0) ? true : false
    const isCategoriesSelected = (categories && categories.length > 0) ? true : false
    const isProductsSelected = (deal.products && deal.products.length > 0) ? true : false

    if (!isBrandsSelected && !isCategoriesSelected && !isProductsSelected) {
        error = new ApiError(500, "Please select Brands or Categories or Products.")
        return error
    }

    return error
  }

  public static isStep3Validated(deal: IDealRequest,locations: Store[]): ApiError {
    let error: ApiError = undefined

    error = this.checkIfDealAvailableOrNot(deal)
    if (error) return error

    const isLocSelected = (locations.filter((data) => data.isSelected === true).length <= 0) ? false : true
    
    if (deal.stores.length === 0 && !isLocSelected) {
      error = new ApiError(500, "Please select at least one location.")
      return error
    }

    console.log('isLocSelected :'+isLocSelected)
    console.log('deal.stores.length :'+deal.stores.length)

    return error
  }

  public static isStep4Validated(deal: IDealRequest): ApiError {
    let error: ApiError = undefined

    error = this.checkIfDealAvailableOrNot(deal)
    if (error) return error

    if(!deal.deal_start_time) {
        error = new ApiError(500, "Deal start date is empty.")
        return error
    }

    if(!deal.deal_end_time) {
        error = new ApiError(500, "Deal end date is empty.")
        return error
    }

    if(!dayjs(deal.deal_start_time).isValid()) {
        error = new ApiError(500, "Deal start date is not valid.")
        return error
    }

    if(!dayjs(deal.deal_end_time).isValid()) {
        error = new ApiError(500, "Deal end date is not valid.")
        return error
    }

    return error
  }

  public static isStep5Validated(deal: IDealRequest): ApiError {
    let error: ApiError = undefined

    error = this.checkIfDealAvailableOrNot(deal)
    if (error) return error

    if (!deal.deal_image_fid || (deal.deal_image_fid && TextUtils.isEmpty(deal.deal_image_fid))) {
      error = new ApiError(500, "Please upload image for the deal.")
      return error
    }

    return error
  }

  public static isStep6Validated(deal: IDealRequest): ApiError {
    let error: ApiError = undefined

    error = this.checkIfDealAvailableOrNot(deal)
    if (error) return error

    // if (!deal.terms_and_conditions || (deal.terms_and_conditions && TextUtils.isEmpty(deal.terms_and_conditions))) {
    //   error = new ApiError(500, "Deal terms and conditions are empty.")
    //   return error
    // }

    return error
  }

  public static isStep7Validated(deal: IDealRequest): ApiError {
    let error: ApiError = undefined

    error = this.checkIfDealAvailableOrNot(deal)
    if (error) return error

    if (!deal.additional_details || (deal.additional_details && TextUtils.isEmpty(deal.additional_details))) {
      error = new ApiError(500, "Please provide additional details.")
      return error
    }

    return error
  }

  public static isFormValidated(deal: IDealRequest,brands: string[],categories: string[],locations: Store[]): ApiError {
    let error: ApiError = undefined

    // Deal Title + Discount Type
    error = this.isStep1Validated(deal)

    // Brands/Categories/Products
    if(!error) {
        error = this.isStep2Validated(deal,brands,categories)
    }

    // Locations
    if(!error) {
        error = this.isStep3Validated(deal,locations)
    }

    // Start and End Time
    if(!error) {
        error = this.isStep4Validated(deal)
    }

    // Deal Image
    if(!error) {
        error = this.isStep5Validated(deal)
    }

    // Additional Details
    if(!error) {
        error = this.isStep7Validated(deal)
    }

    console.log(error)

    return error
  }


  private constructor() {}
}
