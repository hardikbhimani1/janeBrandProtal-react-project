import { ApiError } from "../webservice/ApiError";
import TextUtils from "./TextUtils";
// import compareVersions from "compare-versions";
import Strings from './Strings';

export default class GeneralUtils {
  private constructor() { }

  public static makeACall(phoneNum: string | undefined) {
    if (!TextUtils.isEmpty(phoneNum)) {
      window.location.href = "tel:" + phoneNum;
    }
  }

  public static isAndroidOS(): boolean {
    let userAgent = navigator.userAgent.toLowerCase();
    return /android/.test(userAgent);
  }

  public static isSafariBrowser(): boolean {
    return /^((?!chrome|android).)*safari/i.test(navigator.userAgent);
  }

  public static toAmount = (value:any, defValue = 0) => {
    return value ? (value / 100).toFixed(2) : defValue;
  }

  public static toTokens = (value:any, defValue = 0) =>
    value && parseFloat(value) ? Number((parseFloat(value) * 100).toFixed(2)) : defValue;

  public static toCoins = (value:number|undefined, defValue = 0) =>
    value ? Number(value * 100) : defValue;

  public static getTransactionIdFromIdentifier(identifier: string): string {
    return identifier
      .replace("-", "")
      .trim()
      .substring(0, 10)
      .toUpperCase();
  }

  public static forceAppUpdateRequired(latestVersion: string, latestBuildVersion: string): boolean {
    var storeAppVersion = latestVersion;
    var currentAppV = process.env.REACT_APP_VERSION
      ? process.env.REACT_APP_VERSION
      : "";
    var storeAppBuildVersion = latestBuildVersion;
    var currentAppBuildV = process.env.REACT_APP_BUILD_VERSION
      ? process.env.REACT_APP_BUILD_VERSION
      : "";

    if (
      !TextUtils.isEmpty(storeAppVersion) &&
      !TextUtils.isEmpty(currentAppV)
    ) {
      // let versionComparator = compareVersions(currentAppV, storeAppVersion);
      // if (versionComparator === -1) {
      //   return true;
      // }
    }

    if (
      !TextUtils.isEmpty(storeAppBuildVersion) &&
      !TextUtils.isEmpty(currentAppBuildV)
    ) {
      // let buildComparator = compareVersions(
      //   currentAppBuildV,
      //   storeAppBuildVersion
      // );
      // if (buildComparator == -1) {
      //   return true;
      // }
    }

    return false;
  }

  public static numberFormatWithLocale(x: string | undefined, withFractionDigits: boolean): string {
    if (x && !TextUtils.isEmpty(x)) {
      const userLocale = "en-US";
      if (withFractionDigits) {
        return new Intl.NumberFormat(userLocale, { minimumFractionDigits: 2 }).format(Number(x))
      }
      return new Intl.NumberFormat(userLocale, {}).format(Number(x))

    }
    if (!x) return "0.00";
    return x;
  }

  public static isValidEmailId(text: string): boolean {
    const regexp = new RegExp(
      /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
    );
  
    return regexp.test(text);
  }

  public static formatBytes(bytes: number, decimals = 2): string {
    if (!+bytes) return '0 Bytes'
    const k = 1024
    const dm = decimals < 0 ? 0 : decimals
    const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return `${parseFloat((bytes / Math.pow(k, i)).toFixed(dm))} ${sizes[i]}`
  }

  public static checkImageValid(fileName: string|null|undefined): ApiError {
    let error: ApiError = undefined
    if(!fileName || TextUtils.isEmpty(fileName)) {
      error = new ApiError(400, 'File name is empty')
      return error
    }
    var allowedExtensions = /(\.jpeg|\.jpg|\.JPG|\.JPEG|\.gif|\.GIF|\.png|\.PNG)$/
    if (fileName != "" && !allowedExtensions.exec(fileName)) {
      error = new ApiError(400, 'Only files with following extensions are allowed: gif | png | jpg | jpeg')
    }
    return error
  }
}
