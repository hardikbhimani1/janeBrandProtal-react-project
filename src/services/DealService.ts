import WebServiceUtils from "../core/webservice/WebServiceUtils";
import { ApiError } from "../core/webservice/ApiError";
import Strings from "../core/utils/Strings";
import TextUtils from "../core/utils/TextUtils";
import SessionManager from '../auth/SessionManager';
import ApiNames from "./ApiNames";
import DrupalBrandUser from '../core/models/DrupalBrandUser';
import Category from '../core/models/Category';
import Brand from "../core/models/Brand";
import Store from "../core/models/Store";
import Deal, { IDealRequest } from "../core/models/Deal";
import DealUtils from "../core/utils/DealUtils";
import DealList from '../core/models/DealList';

export default class DealService {
    public static async getCategoryList() {

        const config = {
            headers: {
              'Content-Type': 'application/json',
              'accept': 'application/json'
            }
        }

        const response = await WebServiceUtils.post(
            {},
            config,
            process.env.REACT_APP_LOQ8_BASE_URL + '/' + ApiNames.CATEGORY_LIST
        );
    
        if (response.success) {
          const httpStatus = (response.response && response.response.status) ? response.response.status : 500;
          try {
            if (
              response.data && httpStatus === 200 && Array.isArray(response.data)
            ) {
                const categoryList = Category.list(response.data)
                return Promise.resolve(categoryList);
            } else {
                return Promise.reject(
                    new ApiError(500, Strings.DEFAULT_ERROR_MSG)
                );
            }
          } catch (error) { 
              return Promise.reject(error);
          }
        }
        return WebServiceUtils.handleNetworkError(response);
    }

    public static async getBrandList() {

        const config = {
            headers: {
              'Content-Type': 'application/json',
              'accept': 'application/json'
            }
        }

        const response = await WebServiceUtils.post(
            {},
            config,
            process.env.REACT_APP_LOQ8_BASE_URL + '/' + ApiNames.BRAND_LIST
        );
    
        if (response.success) {
          const httpStatus = (response.response && response.response.status) ? response.response.status : 500;
          try {
            if (
              response.data && httpStatus === 200 && Array.isArray(response.data)
            ) {
                const brandList = Brand.list(response.data)
                return Promise.resolve(brandList);
            } else {
                return Promise.reject(
                    new ApiError(500, Strings.DEFAULT_ERROR_MSG)
                );
            }
          } catch (error) { 
              return Promise.reject(error);
          }
        }
        return WebServiceUtils.handleNetworkError(response);
    }

    public static async getStoreList(selectedCategories: Category[],selectedBrands: Brand[]) {
        const config = {
            headers: {
              'Content-Type': 'application/json',
              'accept': 'application/json'
            }
        }

        let arrOfCategoryIds: string[] = []
        if(selectedCategories.length > 0) {
          arrOfCategoryIds = DealUtils.getSelectedCategories(selectedCategories)
        }

        let arrOfBrandIds: string[] = []
        if(selectedBrands.length > 0) {
          arrOfBrandIds = DealUtils.getSelectedBrands(selectedBrands)
        }

        const response = await WebServiceUtils.post(
            {
              categories: arrOfCategoryIds,
              brands: arrOfBrandIds
            },
            config,
            process.env.REACT_APP_LOQ8_BASE_URL + '/' + ApiNames.STORE_LIST //+ '?parameters[type]=store&sort=nid&direction=DESC'
        );
    
        if (response.success) {
          const httpStatus = (response.response && response.response.status) ? response.response.status : 500;
          try {
            if (
              response.data && httpStatus === 200 && Array.isArray(response.data)
            ) {
                const storeList = Store.list(response.data)
                return Promise.resolve(storeList);
            } else {
                return Promise.reject(
                    new ApiError(500, Strings.DEFAULT_ERROR_MSG)
                );
            }
          } catch (error) { 
              return Promise.reject(error);
          }
        }
        return WebServiceUtils.handleNetworkError(response);
    }

    public static async createOrUpdateDeal(dealRequest: IDealRequest) {
      const config = {
          headers: {
            'Content-Type': 'application/json',
            'accept': 'application/json'
          }
      }

      const response = await WebServiceUtils.post(
          dealRequest,
          config,
          process.env.REACT_APP_LOQ8_BASE_URL + '/' + ApiNames.CREATE_OR_UPDATE_DEAL
      );
  
      if (response.success) {
        const httpStatus = (response.response && response.response.status) ? response.response.status : 500;
        try {
          if (
            response.data && response.data.deal_id && httpStatus === 200
          ) {
              console.log('Deal created successfully.')
              //const storeList = Store.list(response.data)
              return Promise.resolve(response.data);
          } else {
              if(response.data && response.data.error_message && !TextUtils.isEmpty(response.data.error_message)) {
                const eCode = response.data.error_code ? response.data.error_code : 500
                return Promise.reject(
                  new ApiError(eCode, response.data.error_message)
              );
              } else {
                return Promise.reject(
                  new ApiError(500, Strings.DEFAULT_ERROR_MSG)
                );
              }
          }
        } catch (error) { 
            return Promise.reject(error);
        }
      }
      return WebServiceUtils.handleNetworkError(response);
  }

  /**
     * Upload file.
     * @returns {string} - file id of uploaded document
  */
  public static async attachDealImage(dealId: string, file: any) {

    //https://beam.zvaro.com/mobile/node/175/attach_file
    var fileName = file.name;
    var allowedExtensions = /(\.jpeg|\.jpg|\.JPG|\.JPEG|\.gif|\.GIF|\.png|\.PNG|\.ico|\.ICO)$/;
    if (fileName != "" && !allowedExtensions.exec(fileName)) {
      return Promise.reject(
        new ApiError(400, Strings.INVALID_FILE_ERROR)
      );
    }

    const apiUrl = process.env.REACT_APP_LOQ8_BASE_URL + '/' + `node/${dealId}/attach_file.json`
    console.log(file)
    await WebServiceUtils.validatePartnerAuthToken();
    const response = await WebServiceUtils.multipartPost(
      file,
      apiUrl,
      'files[file1]',
      'field_image'
    );

    if (
      response.success &&
      response.data
    ) {
      try {
        console.log(JSON.stringify(response.data))
        // const fileObj = response.data[0]
        // const fileId = fileObj.file
        return Promise.resolve(true);
      } catch (error) { }
    }
    return WebServiceUtils.handleNetworkError(response);
  }

  public static async getDealList(previousDealList:DealList, pageSize: number,page: number) {

    //https://beam.zvaro.com/mobile/offers-list/1441233.json?page=0&items_per_page=10

    const config = {
        headers: {
          'Content-Type': 'application/json',
          'accept': 'application/json'
        }
    }

    const itemsPerPage = 10;
    const drupalUserID = SessionManager.shared().drupalUserId
    let apiEndPoint = TextUtils.formatString(
      ApiNames.DEALS_LIST,
      drupalUserID
    )
    apiEndPoint = apiEndPoint + `?page=${page}&items_per_page=${itemsPerPage}`

    const response = await WebServiceUtils.get(
        config,
        process.env.REACT_APP_LOQ8_BASE_URL + '/' + apiEndPoint
    );

    if (response.success) {
      const httpStatus = (response.response && response.response.status) ? response.response.status : 500;
      try {
        if (
          response.data && httpStatus === 200
        ) {
          
          let dealList: DealList = DealList.initWithResult(
            response.data,
            previousDealList
          );
          
            console.log('Deal Listing =>'+JSON.stringify(response.data))
            return Promise.resolve(dealList);
        } else {
            return Promise.reject(
                new ApiError(500, Strings.DEFAULT_ERROR_MSG)
            );
        }
      } catch (error) { 
          return Promise.reject(error);
      }
    }
    return WebServiceUtils.handleNetworkError(response);
  }

  public static async getDealDetails(dealID: string) {

    //https://beam.zvaro.com/mobile/brand_portal/deal_detail.json

    const config = {
        headers: {
          'Content-Type': 'application/json',
          'accept': 'application/json'
        }
    }

    const response = await WebServiceUtils.post(
        {
          deal_id: dealID
        },
        config,
        process.env.REACT_APP_LOQ8_BASE_URL + '/' + ApiNames.DEAL_DETAILS
    );

    if (response.success) {
      const httpStatus = (response.response && response.response.status) ? response.response.status : 500;
      try {
        if (
          response.data && response.data.deal_id && httpStatus === 200
        ) {
            let deal = Deal.initWithDetails(response.data)
            console.log('Deal Details =>'+JSON.stringify(deal))
            return Promise.resolve(deal);
        } else {
            return Promise.reject(
                new ApiError(500, Strings.DEFAULT_ERROR_MSG)
            );
        }
      } catch (error) { 
          return Promise.reject(error);
      }
    }
    return WebServiceUtils.handleNetworkError(response);
  }

  public static async publishOrUnPublishDeal(dealRequest: IDealRequest) {

    if(!dealRequest || (dealRequest && !dealRequest.deal_id)) {
      return Promise.reject(
        new ApiError(500, 'Deal id is not available')
      );
    }

    const config = {
        headers: {
          'Content-Type': 'application/json',
          'accept': 'application/json'
        }
    }

    const postBody = {
      deal_id: dealRequest.deal_id,
      is_active: !dealRequest.is_active
    }

    const response = await WebServiceUtils.post(
        postBody,
        config,
        process.env.REACT_APP_LOQ8_BASE_URL + '/' + ApiNames.CREATE_OR_UPDATE_DEAL
    );

    if (response.success) {
      const httpStatus = (response.response && response.response.status) ? response.response.status : 500;
      try {
        if (
          response.data && response.data.deal_id && httpStatus === 200
        ) {
            let deal = Deal.initWithDetails(response.data)
            console.log('Deal Details =>'+JSON.stringify(deal))
            return Promise.resolve(deal);
        } else {
            return Promise.reject(
                new ApiError(500, Strings.DEFAULT_ERROR_MSG)
            );
        }
      } catch (error) { 
          return Promise.reject(error);
      }
    }
    return WebServiceUtils.handleNetworkError(response);
}

}