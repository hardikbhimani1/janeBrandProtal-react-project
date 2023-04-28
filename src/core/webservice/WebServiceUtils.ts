import axios, { AxiosInstance } from "axios";
import { ApiError } from "./ApiError";
import Strings from "../utils/Strings";
import TextUtils from "./../utils/TextUtils";
import SessionManager from "../../auth/SessionManager";
import ApisNames from '../../services/ApiNames';
import LoginService from '../../services/LoginService';
import Navigation from "../../Navigation";

class WebServiceUtils {
  public static NETWORK_ERROR_STATUS_CODE = 0;
  public static async get(
    config = {},
    url = process.env.REACT_APP_GRAPH_QL_URL
  ) {
    let response;
    let success;

    try {
      response = await WebServiceUtils.getAxioInstance().get(url, config);
      success = true;
    } catch (e: any) {
      response = e.response;
      success = false;
    }

    const fatal = !response;
    const data = fatal ? null : response.data;
    const headers = fatal ? null : response.headers;

    return { fatal, data, headers, success, response };
  }

  public static async post(
    body = {},
    config = {},
    url = process.env.REACT_APP_GRAPH_QL_URL
  ) {
    let response;
    let success;

    try {
      response = await WebServiceUtils.getAxioInstance().post(
        url,
        body,
        config
      );
      success = true;
    } catch (e: any) {
      response = e.response;
      success = false;
    }

    const fatal = !response;
    const data = fatal ? null : response.data;
    const headers = fatal ? null : response.headers;

    return { fatal, data, headers, success, response };
  }

  public static async put(
    body = {},
    config = {},
    url = process.env.REACT_APP_GRAPH_QL_URL
  ) {
    let response;
    let success;

    try {
      response = await WebServiceUtils.getAxioInstance().put(
        url,
        body,
        config
      );
      success = true;
    } catch (e: any) {
      response = e.response;
      success = false;
    }

    const fatal = !response;
    const data = fatal ? null : response.data;
    const headers = fatal ? null : response.headers;

    return { fatal, data, headers, success, response };
  }

  public static async multipartPost(
    file: any,
    url = '',
    fileKey = 'files[file1]',
    fieldNameVal = 'field_image'
  ) {
    let response;
    let success;

    try {
      const config = {
        headers: {
            'content-type': 'multipart/form-data'
        }
      }
      console.log(file)
      const formData = new FormData();
      formData.append(fileKey,file)
      if(fieldNameVal && fieldNameVal.length > 0) {
        formData.append('field_name',fieldNameVal)
      }
      response = await WebServiceUtils.getAxioInstance().post(
        url,
        formData,
        config
      );
      success = true;
    } catch (e: any) {
      response = e.response;
      success = false;
    }

    const fatal = !response;
    const data = fatal ? null : response.data;
    const headers = fatal ? null : response.headers;

    return { fatal, data, headers, success, response };
  }

  public static async multipartPostScala(
    file: any,
    url = ''
  ) {
    let response;
    let success;

    try {
      const config = {
        headers: {
            'content-type': 'multipart/form-data'
        }
      }
      const formData = new FormData();
      formData.append('file',file)
      response = await WebServiceUtils.getAxioInstance().post(
        url,
        formData,
        config
      );
      success = true;
    } catch (e: any) {
      response = e.response;
      success = false;
    }

    const fatal = !response;
    const data = fatal ? null : response.data;
    const headers = fatal ? null : response.headers;

    return { fatal, data, headers, success, response };
  }

  public static handleNetworkError(serviceResponse: {
    fatal: boolean;
    data: any;
    headers: any;
    success: boolean;
    response: any;
  }) {
    if (!serviceResponse.fatal) {
      const err = serviceResponse.data;
      let errorCode = serviceResponse.response.status;
      if (err) {
        let errMsg;
        if (Array.isArray(err)) {
          errMsg = err.length === 1 ? err[0].message : undefined;
        } else if (err.errors) {
          errMsg = err.errors.length > 0 ? err.errors[0].message : undefined;
        } else if(err && err.errorCode && err.errorMessage && !TextUtils.isEmpty(err.errorMessage)) {
          errorCode = err.errorCode
          errMsg = err.errorMessage
        } else if(err && err.error && err.error.errorCode && err.error.errorMessage && !TextUtils.isEmpty(err.error.errorMessage)) {
          errorCode = err.error.errorCode
          errMsg = err.error.errorMessage
        }

        if (!TextUtils.isEmpty(errMsg)) {
          return Promise.reject(
            new ApiError(errorCode, errMsg)
          );
        }
      }

      if (serviceResponse.response) {
        const respData = serviceResponse.response.data
        if (respData && (typeof respData === 'string' || respData instanceof String)) {
          return Promise.reject(
            new ApiError(errorCode, respData as string)
          );
        }
      
        if (errorCode === 401) {
          return Promise.reject(
            new ApiError(errorCode, Strings.UNAUTHORIZED_ERROR)
          );
        }

        const errorMsg = serviceResponse.response.statusText;
        if (errorCode > -1 && errorMsg) {
          return Promise.reject(new ApiError(errorCode, errorMsg));
        }
      }
    }

    if (!serviceResponse.response) {
      return Promise.reject(
        new ApiError(
          WebServiceUtils.NETWORK_ERROR_STATUS_CODE,
          Strings.NETWORK_ERROR
        )
      );
    } else {
      return Promise.reject(new ApiError(-1, ""));
    }
  }

  public static async validatePartnerAuthToken() {
    try{
      if(!SessionManager.shared().isTokenAvailable()) {
        return Promise.reject(
          new ApiError(400, Strings.BEARER_TOKEN_NOT_AVAILABLE_ERROR)
        );
      }
    }catch(e) {

    }
  }

  public static memRefreshToken() {
    return new Promise((resolve) => {
      LoginService.refreshToken()
        .then((data) => {
          SessionManager.shared().saveRefreshTokenDetails(data)
          resolve(data.accessToken);
        })
        .catch((refreshError) => {
          resolve(undefined);
        })
    });
  }

  private static axiosInstance = axios.create({});

  private static getAxioInstance(): AxiosInstance {
    // Request interceptor for API calls
    this.axiosInstance.interceptors.request.use(config => {
      let urlConfig = config.url!;
      var dictHeader = {};
      const isWalletAPI = urlConfig.includes(process.env.REACT_APP_LOQ8_BASE_URL) ? false : true
      const imgUploadUrl = process.env.REACT_APP_LOQ8_BASE_URL + '/' + ApisNames.UPLOAD_IMAGE
      console.log('isWalletAPI :'+isWalletAPI)
      if(isWalletAPI && SessionManager.shared().isTokenAvailable()) {
        dictHeader['Authorization'] = `Bearer ${
          SessionManager.shared().accessToken
        }`;
        // config.headers = { 'Authorization' : `Bearer ${
        //   SessionManager.shared().accessToken
        // }` };

        // config.headers.Authorization = `Bearer ${
        //   SessionManager.shared().accessToken
        // }`;
      }
      if(urlConfig.includes(process.env.REACT_APP_LOQ8_BASE_URL + '/' + ApisNames.REGISTER_OR_LOGIN_BRAND)) {
        dictHeader['Authorization'] = `Bearer ${
          SessionManager.shared().accessToken
        }`;
      } else if(urlConfig.includes(process.env.REACT_APP_LOQ8_BASE_URL)) {
        dictHeader["X-CSRF-Token"] = SessionManager.shared().drupalUserToken;
        dictHeader["X-Cookie"] = SessionManager.shared().drupalUserSession;
      }
      if(urlConfig.includes("walletOauth2/restore") || urlConfig.includes("walletOauth2/token")) {
        dictHeader['Content-Type'] = 'application/x-www-form-urlencoded';
        //   config.headers = {
        //     'Content-Type' : 'application/x-www-form-urlencoded'
        // };
      } else if(urlConfig.includes("/files")) {

      }
      else {
        dictHeader['Content-Type'] = 'application/json; charset=UTF-8';

        if(urlConfig.includes('/attach_file.json')) {
          dictHeader['Content-Type'] = 'multipart/form-data';
        }

        if(urlConfig.includes(imgUploadUrl)) {
          dictHeader['Content-Type'] = 'multipart/form-data';
        }
        //   config.headers = {
        //     'Content-Type' : 'application/json; charset=UTF-8'
        // };
      }
      // config.headers.Accept = "application/json";
      // dictHeader['Accept'] = "application/json";
      // config.headers = {
      //   Accept: "application/json"
      // };
      config.headers = dictHeader;
      // console.log("header+++++");
      // console.log(config);
      return config;
    });

    // Response interceptor for API calls
    // Response interceptor for API calls
    this.axiosInstance.interceptors.response.use(response => {
      return response;
    },
      async error => {
        console.log(error.response.config)

        const originalRequest = error.config;
        let isWalletAPI = true
        if(error.response.config.url) {
          const url = error.response.config.url
          isWalletAPI = url.includes(process.env.REACT_APP_LOQ8_BASE_URL) ? false : true
        }

        if(!isWalletAPI && (error.response.status === 401 || error.response.status === 403)) {
          // Drupal session expired or access denied for anonymous user (403)
          console.log('Logout and clear the session of drupal.')
          Navigation.forceLogout()
          return Promise.reject(error);
        }

        const isInvalidScalaToken = false//(isWalletAPI && error.response.status === 400) ? true : false

        if (error.response.status !== 401 && !isInvalidScalaToken) {
          return Promise.reject(error);
        }

        // If Otp verify API and 401
        if(error.response.config.url.includes("walletOauth2/token")) {
          return Promise.reject(error);
        }

        // refresh_token api
        const access_token = await WebServiceUtils.memRefreshToken()
        if(access_token) {
          originalRequest.headers['Authorization'] = 'Bearer ' + access_token
          return this.axiosInstance(originalRequest);
        } else {
          // logout
          console.log('Logout and clean the records. --- 2')
          Navigation.forceLogout()
        }
        
        // Reject promise if usual error
        return Promise.reject(error);
    });
    return this.axiosInstance;
  }
}

export default WebServiceUtils;
