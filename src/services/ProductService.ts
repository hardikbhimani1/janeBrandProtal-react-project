import { IProductReqestBody } from '../core/models/Product';
import Strings from '../core/utils/Strings';
import { ApiError } from '../core/webservice/ApiError';
import WebServiceUtils from '../core/webservice/WebServiceUtils';
import ApisNames from './ApiNames';
import ProductList from '../core/models/ProductList';
import { IDealRequest } from '../core/models/Deal';

export default class ProductService {
    public static async getProductList(productBody: IProductReqestBody,deal: IDealRequest|undefined) {
        const config = {
            headers: {
              'Content-Type': 'application/json',
              'accept': 'application/json'
            }
        }
  
        const response = await WebServiceUtils.post(
            productBody,
            config,
            process.env.REACT_APP_PRODUCT_BASE_URL + '/' + ApisNames.PRODUCT_LIST
        );
    
        if (response.success) {
          const httpStatus = (response.response && response.response.status) ? response.response.status : 500;
          try {
            if (
              response.data && httpStatus === 200
            ) {
              
              let productList: ProductList = ProductList.initWithResult(
                response.data,deal);
                console.log('Product Listing =>'+JSON.stringify(response.data))
              return Promise.resolve(productList);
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