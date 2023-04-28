import WebServiceUtils from "../core/webservice/WebServiceUtils";
import { ApiError } from "../core/webservice/ApiError";
import Strings from "../core/utils/Strings";
import TextUtils from "../core/utils/TextUtils";
import SessionManager from "../auth/SessionManager";
import ApiNames from "./ApiNames";
import DrupalBrandUser from '../core/models/DrupalBrandUser';
import BrandUserManager from '../core/utils/BrandUserManager';
import { IBrandUser } from '../core/models/DrupalBrandUser';
import WalletServices from "./WalletServices";

export default class DrupalLoginService {
    public static async registerOrLoginMerchant(xcsrfToken: string) {

        const config = {
            headers: {
              'Authorization': `Bearer ${xcsrfToken}`
            }
        }
        console.log(config)
        const response = await WebServiceUtils.post(
            {},
            config,
            process.env.REACT_APP_LOQ8_BASE_URL + '/' + ApiNames.REGISTER_OR_LOGIN_BRAND
        );
    
        if (response.success) {
          const httpStatus = (response.response && response.response.status) ? response.response.status : 500;
          const brandUser = new DrupalBrandUser();
          try {
            if (
              response.data && httpStatus === 200 && !response.data.error_code
            ) {
                brandUser.init(response.data);
                BrandUserManager.shared().setUser(brandUser)
                SessionManager.shared().saveDrupalBrandUser(brandUser);
                return Promise.resolve(brandUser);
            } else {
                //{"error_code":"101","error_message":"This Email is not belong to merchant."}
                if(response.data.error_code) {
                    return Promise.reject(new ApiError(Number(response.data.error_code), response.data.error_message));
                }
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

    public static async getBrandUserProfile() {

        const drupalUserID = SessionManager.shared().drupalUserId
        let apiEndPoint = TextUtils.formatString(ApiNames.BRAND_USER_PRFILE, drupalUserID)

        const response = await WebServiceUtils.get(
            {},
            process.env.REACT_APP_LOQ8_BASE_URL + '/' + apiEndPoint
        );
    
        if (response.success) {
          const httpStatus = (response.response && response.response.status) ? response.response.status : 500;
          const brandUser = new DrupalBrandUser();
          try {
            if (
              response.data && httpStatus === 200 && !response.data.error_code
            ) {
                brandUser.init(response.data);
                BrandUserManager.shared().setUser(brandUser)
                console.log(JSON.stringify(brandUser))
                return Promise.resolve(brandUser);
            } else {
                //{"error_code":"101","error_message":"This Email is not belong to merchant."}
                if(response.data.error_code) {
                    return Promise.reject(new ApiError(Number(response.data.error_code), response.data.error_message));
                }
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

    public static async updateBrandUserProfile(user: IBrandUser) {
        const drupalUserID = SessionManager.shared().drupalUserId
        let apiEndPoint = TextUtils.formatString(ApiNames.BRAND_USER_PRFILE, drupalUserID)

        const putBody = {
            uid: drupalUserID,
            field_business_name: {und:[{value:user.business_name}]},
            field_mobile_number: {und:[{number:user.phone,country_codes:user.country_code}]},
            mail: user.email,
            field_profile_image_custom: {und:[{fid:user.profile_image_fid}]}
        }

        const response = await WebServiceUtils.put(
            putBody,
            {},
            process.env.REACT_APP_LOQ8_BASE_URL + '/' + apiEndPoint
        );
    
        if (response.success) {
          const httpStatus = (response.response && response.response.status) ? response.response.status : 500;
          const brandUser = new DrupalBrandUser();
          try {
            if (
              response.data && httpStatus === 200 && !response.data.error_code
            ) {
                brandUser.init(response.data);
                BrandUserManager.shared().setUser(brandUser)
                return Promise.resolve(brandUser);
            } else {
                //{"error_code":"101","error_message":"This Email is not belong to merchant."}
                if(response.data.error_code) {
                    return Promise.reject(new ApiError(Number(response.data.error_code), response.data.error_message));
                }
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