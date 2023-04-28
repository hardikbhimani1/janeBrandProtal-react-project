export default class Strings {

  /* Header */
  public static HEADER_BRAND_PORTAL_TITLE = "MERCHANT PORTAL"

  /* SideBar menu */
  public static MENU_ITEM_WALLET = "WALLET";
  public static MENU_ITEM_DEALS = "DEALS";
  public static MENU_ITEM_BADGES = "BADGES";
  public static MENU_ITEM_SETUP = "SETUP";

  /* Common */
  public static DOLLAR_SYMBOL = "$";
  public static TOKEN_SYMBOL = "t ";

  /* Error messages */
  public static DEFAULT_ERROR_MSG = "Something went wrong, Please try again.";
  public static NETWORK_ERROR = "Lost internet connection. Please check and try again.";
  public static UNAUTHORIZED_ERROR = "unauthorized";
  public static BEARER_TOKEN_NOT_AVAILABLE_ERROR = "Please include valid access_token value in the Authorization header field as an HTTP bearer authorization scheme.";
  public static MISSING_SEND_OTP_PARAMS_ERROR = "Please provide email."
  public static MISSING_VERIFY_OTP_PARAMS_ERROR = "Please provide email and otp."
  public static INVALID_FILE_ERROR = "Invalid file extention please select another file."
  public static INCORRECT_OR_EXPIRED_OTP_CODE = "Incorrect/expired Verification Code"
  public static RESEND_CODE_SUCCESS = "Code has been resent to your email address"

  /* Setup > Setup Brand */
  public static SETUP_BRAND_NAME_FIELD = "MERCHANT NAME"
  public static SETUP_BRAND_PHONE_FIELD = "PHONE"
  public static SETUP_BRAND_EMAIL_FIELD = "EMAIL"
  public static SETUP_BRAND_LOGO_FIELD = "MERCHANT LOGO"
  public static SETUP_BRAND_NAME_FIELD_PLACEHOLDER = "Merchant Name"
  public static SETUP_BRAND_PHONE_FIELD_PLACEHOLDER = "Phone"
  public static SETUP_BRAND_EMAIL_FIELD_PLACEHOLDER = "Email"

  private constructor() { }
}
