import WebServiceUtils from "../core/webservice/WebServiceUtils"
import { ApiError } from "../core/webservice/ApiError"
import Strings from "../core/utils/Strings"
import TextUtils from "../core/utils/TextUtils"
import SessionManager from "../auth/SessionManager"
import ApiNames from "./ApiNames"
import BrandList from "../core/models/BrandList"
import Brand, { IBrandCreateOrUpdate } from '../core/models/Brand';

export default class BrandService {
  public static async getBrandList(pageSize: number, page: number) {
    //https://beam.zvaro.com/mobile/brands-list/1441231.json?page=0&items_per_page=10

    const config = {
      headers: {
        "Content-Type": "application/json",
        "accept": "application/json",
      },
    }

    const itemsPerPage = 10
    const drupalUserID = SessionManager.shared().drupalUserId
    let apiEndPoint = TextUtils.formatString(ApiNames.GET_BRAND_LIST, drupalUserID)
    apiEndPoint = apiEndPoint + `?page=${page}&items_per_page=${itemsPerPage}`

    const response = await WebServiceUtils.get(
      config,
      process.env.REACT_APP_LOQ8_BASE_URL + "/" + apiEndPoint
    )

    if (response.success) {
      const httpStatus =
        response.response && response.response.status
          ? response.response.status
          : 500
      try {
        if (response.data && httpStatus === 200) {
          const brandList: BrandList = BrandList.initWithResult(
            response.data,
            undefined
          )

          console.log("Brand Listing =>" + JSON.stringify(response.data))
          return Promise.resolve(brandList)
        } else {
          return Promise.reject(new ApiError(500, Strings.DEFAULT_ERROR_MSG))
        }
      } catch (error) {
        return Promise.reject(error)
      }
    }
    return WebServiceUtils.handleNetworkError(response)
  }

  public static async createOrUpdateBrand(
    brandCreateOrUpdate: IBrandCreateOrUpdate,
  ) {
    return new Promise((resolve,reject) => {
      this.createOrUpdateBrandAPI(brandCreateOrUpdate)
      .then((result) => {
        if(brandCreateOrUpdate.brand_logo_file) {
          this.attachBadgeImage(result.badge_id, brandCreateOrUpdate.brand_logo_file)
          .then((resultImage) => {
            console.log("Brand logo uploaded.")
            resolve(result)
          })
          .catch((apiError: ApiError) => {
            reject(apiError)
          })
        } else {
          resolve(result)
        }
      }).catch((apiError: ApiError) => {
        reject(apiError)
      })
    })    
  }

  public static async createOrUpdateBrandAPI(brandCreateOrUpdate: IBrandCreateOrUpdate) {
    const config = {
      headers: {
        "Content-Type": "application/json",
        "accept": "application/json",
      },
    }

    let createOrUpdateObj = undefined
    let apiEndPoint = undefined
    let response = undefined
    if(brandCreateOrUpdate.brand_id) {
      apiEndPoint = TextUtils.formatString(ApiNames.UPDATE_BRAND, brandCreateOrUpdate.brand_id)
      createOrUpdateObj = {
        title:brandCreateOrUpdate.brand_title,
        body:{und:[{value:brandCreateOrUpdate.brand_description}]},
        field_brand_logo: brandCreateOrUpdate.field_brand_logo,
        type:"brand",
        nid:brandCreateOrUpdate.brand_id,
        vid:brandCreateOrUpdate.vid,
        uid: brandCreateOrUpdate.uid,
      }
      response = await WebServiceUtils.put(
        createOrUpdateObj,
        config,
        process.env.REACT_APP_LOQ8_BASE_URL +
          "/" + apiEndPoint
      )
    } else {
      apiEndPoint = ApiNames.CREATE_BRAND
      createOrUpdateObj = {
        title:brandCreateOrUpdate.brand_title,
        body:{und:[{value:brandCreateOrUpdate.brand_description}]},
        uid: SessionManager.shared().drupalUserId,
        type:"brand",
        field_brand_logo: brandCreateOrUpdate.field_brand_logo
      }
      response = await WebServiceUtils.post(
        createOrUpdateObj,
        config,
        process.env.REACT_APP_LOQ8_BASE_URL +
          "/" + apiEndPoint
      )
    }

    if (response.success) {
      const httpStatus =
        response.response && response.response.status
          ? response.response.status
          : 500
      try {
        if (response.data && response.data.nid && httpStatus === 200) {
          console.log("Brand created/updated successfully.")
          return Promise.resolve(response.data)
        } else {
          return Promise.reject(new ApiError(500, Strings.DEFAULT_ERROR_MSG))
        }
      } catch (error) {
        return Promise.reject(error)
      }
    }
    return WebServiceUtils.handleNetworkError(response)
  }

  public static async getBrandDetails(brandID: string) {
    // https://beam.zvaro.com/mobile/brand_portal/badge_detail.json

    const config = {
      headers: {
        "Content-Type": "application/json",
        "accept": "application/json",
      },
    }

    const response = await WebServiceUtils.get(
      config,
      process.env.REACT_APP_LOQ8_BASE_URL + "/" + TextUtils.formatString(ApiNames.GET_BRAND_DETAILS, brandID)
    )

    if (response.success) {
      const httpStatus =
        response.response && response.response.status
          ? response.response.status
          : 500
      try {
        if (response.data && response.data && httpStatus === 200) {
          const brand = Brand.initWithDetails(response.data)
          console.log("Brand Details =>" + JSON.stringify(response.data))
          return Promise.resolve(brand)
        } else {
          return Promise.reject(new ApiError(500, Strings.DEFAULT_ERROR_MSG))
        }
      } catch (error) {
        return Promise.reject(error)
      }
    }
    return WebServiceUtils.handleNetworkError(response)
  }

  /**
   * Upload file.
   * @returns {string} - file id of uploaded document
   */
  public static async attachBadgeImage(badgeId: string, file: any) {
    //https://beam.zvaro.com/mobile/node/175/attach_file
    var fileName = file.name
    var allowedExtensions =
      /(\.jpeg|\.jpg|\.JPG|\.JPEG|\.gif|\.GIF|\.png|\.PNG|\.ico|\.ICO)$/
    if (fileName !== "" && !allowedExtensions.exec(fileName)) {
      return Promise.reject(new ApiError(400, Strings.INVALID_FILE_ERROR))
    }

    const apiUrl =
      process.env.REACT_APP_LOQ8_BASE_URL +
      "/" +
      `node/${badgeId}/attach_file.json`
    console.log(file)
    await WebServiceUtils.validatePartnerAuthToken()
    const response = await WebServiceUtils.multipartPost(
      file,
      apiUrl,
      "files[file]",
      "field_batch_logo"
    )

    if (response.success && response.data) {
      try {
        console.log(JSON.stringify(response.data))
        // const fileObj = response.data[0]
        // const fileId = fileObj.file
        return Promise.resolve(true)
      } catch (error) {}
    }
    return WebServiceUtils.handleNetworkError(response)
  }

  public static async publishOrUnPublishBrand(brandCreateOrUpdate: IBrandCreateOrUpdate) {

    if(!brandCreateOrUpdate || (brandCreateOrUpdate && !brandCreateOrUpdate.brand_id)) {
      return Promise.reject(
        new ApiError(500, 'Brand id is not available')
      );
    }

    const config = {
        headers: {
          'Content-Type': 'application/json',
          'accept': 'application/json'
        }
    }

    // "status": "1",

    const statusVal = brandCreateOrUpdate.is_active ? '0' : '1'

    const postBody = {
      nid:brandCreateOrUpdate.brand_id,
      type:"brand",
      status: statusVal,
      vid: brandCreateOrUpdate.vid,
      uid:SessionManager.shared().drupalUserId
    }

    const response = await WebServiceUtils.put(
        postBody,
        config,
        process.env.REACT_APP_LOQ8_BASE_URL + '/' + TextUtils.formatString(ApiNames.UPDATE_BRAND, brandCreateOrUpdate.brand_id)
    );

    if (response.success) {
      const httpStatus = (response.response && response.response.status) ? response.response.status : 500;
      try {
        if (
          response.data && response.data && httpStatus === 200
        ) {
          const brand = Brand.initWithDetails(response.data)
          console.log("Brand Details =>" + JSON.stringify(response.data))
          return Promise.resolve(brand)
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
