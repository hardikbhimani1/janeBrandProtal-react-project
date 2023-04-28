import WebServiceUtils from "../core/webservice/WebServiceUtils"
import { ApiError } from "../core/webservice/ApiError"
import Strings from "../core/utils/Strings"
import TextUtils from "../core/utils/TextUtils"
import SessionManager from "../auth/SessionManager"
import ApiNames from "./ApiNames"
import BadgeList from "../core/models/BadgeList"
import Badge from '../core/models/Badge';
import InfluencerList from "../core/models/InfluencerList"
import DealList from "../core/models/DealList"
import { IBadgeCreate, IBadgeUpdate } from "../core/models/Badge"
import BadgeEventList from '../core/models/BadgeEventList';

export default class BadgeService {

  public static async getEventList() {
    //https://beam.zvaro.com/brand_portal/get_badge_events.json

    const config = {
      headers: {
        "Content-Type": "application/json",
        "accept": "application/json",
      },
    }

    const response = await WebServiceUtils.post(
      {},
      config,
      process.env.REACT_APP_LOQ8_BASE_URL + "/" + ApiNames.GET_BADGE_EVENTS
    )

    if (response.success) {
      const httpStatus =
        response.response && response.response.status
          ? response.response.status
          : 500
      try {
        if (response.data && httpStatus === 200) {
          const beList: BadgeEventList = BadgeEventList.initWithResult(
            response.data
          )

          console.log("Badge Event Listing =>" + JSON.stringify(response.data))
          return Promise.resolve(beList)
        } else {
          return Promise.reject(new ApiError(500, Strings.DEFAULT_ERROR_MSG))
        }
      } catch (error) {
        return Promise.reject(error)
      }
    }
    return WebServiceUtils.handleNetworkError(response)
  }

  public static async searchInfluencer(searchText: string) {
    // https://beam.zvaro.com/mobile/brand_portal/influencer_users_list.json

    const config = {
      headers: {
        "Content-Type": "application/json",
        "accept": "application/json",
      },
    }

    const response = await WebServiceUtils.post(
      {
        input: searchText,
      },
      config,
      process.env.REACT_APP_LOQ8_BASE_URL + "/" + ApiNames.SEARCH_INFLUENCER
    )

    if (response.success) {
      const httpStatus =
        response.response && response.response.status
          ? response.response.status
          : 500
      try {
        if (response.data && httpStatus === 200) {
          const influencerList: InfluencerList = InfluencerList.initWithResult(
            response.data
          )
          console.log("Influencer List =>" + JSON.stringify(response.data))
          return Promise.resolve(influencerList)
        } else {
          return Promise.reject(new ApiError(500, Strings.DEFAULT_ERROR_MSG))
        }
      } catch (error) {
        return Promise.reject(error)
      }
    }
    return WebServiceUtils.handleNetworkError(response)
  }

  public static async searchBrandDeal(searchText: string) {
    // https://beam.zvaro.com/mobile/brand_portal/brands_deal_list.json

    const config = {
      headers: {
        "Content-Type": "application/json",
        "accept": "application/json",
      },
    }

    const response = await WebServiceUtils.post(
      {
        deal_title: searchText,
      },
      config,
      process.env.REACT_APP_LOQ8_BASE_URL + "/" + ApiNames.SEARCH_BRAND_DEAL
    )

    if (response.success) {
      const httpStatus =
        response.response && response.response.status
          ? response.response.status
          : 500
      try {
        if (response.data && httpStatus === 200) {
          const dealList: DealList = DealList.initWithSearchedDealsResult(
            response.data
          )
          console.log("Searched Deals List =>" + JSON.stringify(response.data))
          return Promise.resolve(dealList)
        } else {
          return Promise.reject(new ApiError(500, Strings.DEFAULT_ERROR_MSG))
        }
      } catch (error) {
        return Promise.reject(error)
      }
    }
    return WebServiceUtils.handleNetworkError(response)
  }

  public static async getBadgeList(pageSize: number, page: number) {
    //https://beam.zvaro.com/mobile/badge_list/1441231.json?page=0&items_per_page=10

    const config = {
      headers: {
        "Content-Type": "application/json",
        "accept": "application/json",
      },
    }

    const itemsPerPage = 10
    const drupalUserID = SessionManager.shared().drupalUserId
    let apiEndPoint = TextUtils.formatString(ApiNames.BADGES_LIST, drupalUserID)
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
          const badgeList: BadgeList = BadgeList.initWithResult(
            response.data,
            undefined
          )

          console.log("Badge Listing =>" + JSON.stringify(response.data))
          return Promise.resolve(badgeList)
        } else {
          return Promise.reject(new ApiError(500, Strings.DEFAULT_ERROR_MSG))
        }
      } catch (error) {
        return Promise.reject(error)
      }
    }
    return WebServiceUtils.handleNetworkError(response)
  }

  public static async getBadgeDetails(badgeID: string) {
    // https://beam.zvaro.com/mobile/brand_portal/badge_detail.json

    const config = {
      headers: {
        "Content-Type": "application/json",
        "accept": "application/json",
      },
    }

    const response = await WebServiceUtils.post(
      {
        badge_id: badgeID,
      },
      config,
      process.env.REACT_APP_LOQ8_BASE_URL + "/" + ApiNames.BADGE_DETAIL
    )

    if (response.success) {
      const httpStatus =
        response.response && response.response.status
          ? response.response.status
          : 500
      try {
        if (response.data && response.data.badge_id && httpStatus === 200) {
          const badge = Badge.initWithDetails(response.data)
          console.log("Badge Details =>" + JSON.stringify(badge))
          return Promise.resolve(badge)
        } else {
          return Promise.reject(new ApiError(500, Strings.DEFAULT_ERROR_MSG))
        }
      } catch (error) {
        return Promise.reject(error)
      }
    }
    return WebServiceUtils.handleNetworkError(response)
  }

  public static async createOrUpdateBadge(
    badgeCreate: IBadgeCreate,
    badgeUpdate: IBadgeUpdate
  ) {
    return new Promise((resolve,reject) => {
      this.createOrUpdateBadgeAPI(badgeCreate,badgeUpdate)
      .then((result) => {
        const postObject = badgeCreate ? badgeCreate : badgeUpdate
        resolve(result)
        /*if(postObject.badge_logo_file) {
          this.attachBadgeImage(result.badge_id, postObject.badge_logo_file)
          .then((resultImage) => {
            console.log("Badge logo uploaded.")
            resolve(result)
          })
          .catch((apiError: ApiError) => {
            reject(apiError)
          })
        } else {
          resolve(result)
        }*/
      }).catch((apiError: ApiError) => {
        reject(apiError)
      })
    })    
  }

  public static async createOrUpdateBadgeAPI(badgeCreate: IBadgeCreate,badgeUpdate: IBadgeUpdate) {
    const config = {
      headers: {
        "Content-Type": "application/json",
        "accept": "application/json",
      },
    }

    const postObject = badgeCreate ? badgeCreate : badgeUpdate

    const response = await WebServiceUtils.post(
      postObject,
      config,
      process.env.REACT_APP_LOQ8_BASE_URL +
        "/" +
        ApiNames.CREATE_OR_UPDATE_BADGE
    )

    if (response.success) {
      const httpStatus =
        response.response && response.response.status
          ? response.response.status
          : 500
      try {
        if (response.data && response.data.badge_id && httpStatus === 200) {
          console.log("Badge created/updated successfully.")
          const badgeId = response.data.badge_id
          return Promise.resolve(response.data)
        } else {
          if(response.data && response.data.error_message && !TextUtils.isEmpty(response.data.error_message)) {
            const eCode = response.data.error_code ? response.data.error_code : 500
            return Promise.reject(
              new ApiError(eCode, response.data.error_message)
            );
          } else {
            return Promise.reject(new ApiError(500, Strings.DEFAULT_ERROR_MSG))
          }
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
    if (fileName != "" && !allowedExtensions.exec(fileName)) {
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

  public static async publishOrUnPublishBadge(badgeUpdate: IBadgeUpdate) {

    if(!badgeUpdate || (badgeUpdate && !badgeUpdate.badge_id)) {
      return Promise.reject(
        new ApiError(500, 'Badge id is not available')
      );
    }

    const config = {
        headers: {
          'Content-Type': 'application/json',
          'accept': 'application/json'
        }
    }

    const postBody = {
      badge_id: badgeUpdate.badge_id,
      is_active: !badgeUpdate.is_active
    }

    const response = await WebServiceUtils.post(
        postBody,
        config,
        process.env.REACT_APP_LOQ8_BASE_URL + '/' + ApiNames.CREATE_OR_UPDATE_BADGE
    );

    if (response.success) {
      const httpStatus = (response.response && response.response.status) ? response.response.status : 500;
      try {
        if (
          response.data && response.data.badge_id && httpStatus === 200
        ) {
            let badge = Badge.initWithDetails(response.data)
            console.log('Badge Details =>'+JSON.stringify(badge))
            return Promise.resolve(badge);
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
