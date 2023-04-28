import WebServiceUtils from "../core/webservice/WebServiceUtils"
import { ApiError } from "../core/webservice/ApiError"
import Strings from "../core/utils/Strings"
import TextUtils from "../core/utils/TextUtils"
import SessionManager from "../auth/SessionManager"
import ApiNames from "./ApiNames"
import BrandList from "../core/models/BrandList"

export default class CommonService {
    public static async uploadImage(file: any) {
        //https://beam.zvaro.com/mobile/brand_portal/upload_image_callback.json
        var fileName = file.name
        var allowedExtensions =
          /(\.jpeg|\.jpg|\.JPG|\.JPEG|\.gif|\.GIF|\.png|\.PNG|\.svg|\.SVG)$/
        if (fileName != "" && !allowedExtensions.exec(fileName)) {
          return Promise.reject(new ApiError(400, Strings.INVALID_FILE_ERROR))
        }
    
        const apiUrl =
          process.env.REACT_APP_LOQ8_BASE_URL +
          "/" +
          ApiNames.UPLOAD_IMAGE
        console.log(file)
        await WebServiceUtils.validatePartnerAuthToken()
        const response = await WebServiceUtils.multipartPost(
          file,
          apiUrl,
          "file1",
          ''
        )
    
        if (response.success) {
          try {
            if(response.data &&
                response.data.data && Array.isArray(response.data.data) &&
                response.data.data.length > 0) {
                const fid = response.data.data[0].fid
                console.log('fid :'+fid)
                return Promise.resolve(fid)
            } else {
                return Promise.reject(new ApiError(500, Strings.DEFAULT_ERROR_MSG))
            }
          } catch (error) {
            return Promise.reject(new ApiError(500, Strings.DEFAULT_ERROR_MSG))
          }
        }
        return WebServiceUtils.handleNetworkError(response)
      }
}