
export default class ApisNames {

    public static WALLETRESTORE = "restore";
    public static WALLETTOKEN = "token";
    public static REFRESH_TOKEN = "token";

    // drupal
    public static REGISTER_OR_LOGIN_BRAND = "customapplogin/registermerchant.json";
    public static BRAND_USER_PRFILE = "user/{0}.json";
    public static CATEGORY_LIST = "brand_portal/product_category_list.json";
    public static BRAND_LIST = "brand_portal/brand_list.json";
    public static STORE_LIST = "brand_portal/store_list.json";
    public static CREATE_OR_UPDATE_DEAL = "brand_portal/generate_deal.json";
    public static DEALS_LIST = "offers-list/{0}.json";
    public static DEAL_DETAILS = "brand_portal/deal_detail.json"

    public static BADGES_LIST = "badge_list/{0}.json";
    public static BADGE_DETAIL = "brand_portal/badge_detail.json"
    public static SEARCH_INFLUENCER = "brand_portal/influencer_users_list.json"
    public static SEARCH_BRAND_DEAL = "brand_portal/brands_deal_list.json"
    public static GET_BADGE_EVENTS = "brand_portal/get_badge_events.json"
    public static CREATE_OR_UPDATE_BADGE = "brand_portal/generate_badge.json";

    public static GET_BRAND_LIST = "brands-list/{0}.json";
    public static CREATE_BRAND = "entity_node.json";
    public static UPDATE_BRAND = "entity_node/{0}.json";
    public static GET_BRAND_DETAILS = "entity_node/{0}.json";

    public static UPLOAD_IMAGE = "brand_portal/upload_image_callback.json"

    public static PRODUCT_LIST = "brandportal/products";

    public static REQUEST_MONEY_EMAIL = "brandportal/request-money/email";

    private constructor() {
    }
 


}