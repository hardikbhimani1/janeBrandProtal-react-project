import { OutlinedInput, Typography } from "@mui/material";
import { Box } from "@mui/system";
import CloseIcon from "@mui/icons-material/Close";
import SearchIcon from "@mui/icons-material/Search";
import { useState, useEffect } from "react";
import { useDebounce } from "../../../core/utils/useDebounce";
import ProductService from "../../../services/ProductService";
import Product, {
  IProductReqestBody,
  IProductType,
} from "../../../core/models/Product";
import ProductList from "../../../core/models/ProductList";
import { ApiError } from "../../../core/webservice/ApiError";
import { IDealRequest } from "../../../core/models/Deal";
import Brand from "../../../core/models/Brand";
import Loader from "../../common/loader/Loader";
import SkeletonLoader, { SkeletonType } from "../../common/skeletonLoader/SkeletonLoader";

interface IProps {
  deal: IDealRequest;
  brands: Brand[];
  onProductsSelected(products: Product[]): void;
}

function ProductSection(props: IProps) {
  const [search, setSearch] = useState("");
  const debouncedText = useDebounce(search, 500);

  const defProductList = new ProductList();
  defProductList.initWithDefault();
  const [productList, setProductList] = useState<ProductList>(defProductList);
  const [isDataLoading, setIsDataLoading] = useState(true);
  const [selectedProduct, setSelectedProduct] = useState<Product>(undefined);

  useEffect(() => {
    fetchProducts();
    const sProduct = Product.productWithType(props.deal);
    setSelectedProduct(sProduct);
  }, []);

  useEffect(() => {
    setSearch(debouncedText);
  }, [debouncedText]);

  useEffect(() => {
    fetchProducts();
  }, [debouncedText]);

  const getBrandNamesArr = () => {
    let brandNames: string[] = [];
    if (props.brands && props.brands.length > 0) {
      brandNames = props.brands.map((b) => b.name);
      brandNames.shift();
    }
    return brandNames;
  };

  const fetchProducts = () => {
    setIsDataLoading(true);
    const brandNames: string[] = getBrandNamesArr();
    const body: IProductReqestBody = {
      page: 0,
      pageSize: 100,
      brands: brandNames,
      store_ids: [],
      product_ids: [],
      query: `${debouncedText}`,
      client: "JANE-STAGING",
    };
    ProductService.getProductList(body, props.deal)
      .then((pList) => {
        setIsDataLoading(false);
        setProductList(pList);
      })
      .catch((apiError: ApiError) => {
        setIsDataLoading(false);
        console.log(apiError.message);
      });
  };

  const handleOnProductTapped = (product: Product, isSelected: boolean) => {
    setSelectedProduct(isSelected ? product : undefined);
    const newProductList = productList.updateProductObject(product, isSelected);
    setProductList(newProductList);
    props.onProductsSelected(newProductList.getSelectedProducts());
  };

  return (
    <Box className="productsBox" display="flex" gap="62px">
      <Box
        className="productsBoxLeft"
        sx={{
          maxWidth: "442px",
          width: "100%",
        }}
      >
        <Box sx={{borderRight: "1px solid #CDCDCD", paddingRight:"62px"}}>
          <Typography
            sx={{
              fontFamily: "Barlow",
              fontWeight: "500",
              letterSpacing: "0.1em",
              fontSize: "20px",
              lineHeight: "24px",
              color: "#000",
              fontStyle: "normal",
              marginBottom: "22px",
              marginTop: "24px",
            }}
          >
            {`Search By SKU`}
          </Typography>
          <OutlinedInput
            id="outlined-adornment-weight"
            value={search}
            onChange={(e: any) => setSearch(e.target.value)}
            endAdornment={<SearchIcon />}
            sx={{ width: "375px", height: "35px", marginBottom: "13px" }}
          />
          {isDataLoading ? <Box><SkeletonLoader boxCount={8}  varient={SkeletonType.BOX} height={40} /></Box>:
          <Box
            className="productSearchResult"
            sx={{
              maxHeight: "300px",
              height:"300px",
              overflowY: "auto",
              maxWidth: "390px",
              width: "100%",
              paddingRight: "18px",
              scrollbarWidth: "thin",
            }}
          >
            {productList.products.map((product, index: number) => {
              return (
                <Typography
                className={product.isSelected && "active"}
                  sx={{
                    fontFamily: "Barlow",
                    fontWeight: "500",
                    letterSpacing: "0.1em",
                    fontSize: "16px",
                    lineHeight: "38px",
                    color: "#000",
                    fontStyle: "normal",
                    cursor: "pointer",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    position:"relative", 
                      "&.active": {
                        background:"#E1E1E1",
                        padding:"0 5px",
                        borderRadius:"4px",
                      } 
                  }}
                  key={index}
                  id={product.productId.toString()}
                  onClick={(e) => {
                    handleOnProductTapped(product, true);
                  }}
                >
                  {product.customName}
                </Typography>
              );
            })}
          </Box>}
        </Box>
        <Typography
          sx={{
            fontFamily: "Barlow",
            fontWeight: "500",
            letterSpacing: "0.1em",
            fontSize: "16px",
            lineHeight: "21px",
            marginTop: "30px",
            color: "#000",
            fontStyle: "normal",
            background: "#E1E1E1",
            padding: "11px 22px",
            width: "100%",
            maxWidth: "373px",
            borderRadius: "4px",
          }}
        >
          <b>Selected:</b>
          {` ${productList.getSelectedProductCount()} product`}
        </Typography>
      </Box>
      <Box
        className="productsBoxRight"
        sx={{
          maxWidth: "400px",
          width: "100%",
        }}
      >
        <Typography
          sx={{
            fontFamily: "Barlow",
            fontWeight: "500",
            letterSpacing: "0.1em",
            fontSize: "20px",
            lineHeight: "24px",
            marginBottom: "23px",
            color: "#000",
            fontStyle: "normal",
            marginTop: "24px",
          }}
        >
          Selected SKUS
        </Typography>
        {selectedProduct && (
          <Box
            className="selectedProduct"
            sx={{
              maxWidth: "538px",
              width: "100%",
              background: "#E1E1E1",
              borderRadius: "4px",
              border: "0.6875px solid rgba(175, 175, 175, 0.98)",
              padding: "0 0 0 19px",
              alignItems: "center",
              display: "flex",
              justifyContent: "space-between",
            }}
          >
            <Typography
              sx={{
                fontFamily: "Barlow",
                fontWeight: "400",
                letterSpacing: "0.1em",
                fontSize: "12px",
                lineHeight: "14px",
                color: "#000",
                fontStyle: "normal",
              }}
            >
              {selectedProduct.customName}
            </Typography>
            <Box
              padding="4px 13px 1px"
              textAlign="right"
              onClick={(e) => {
                handleOnProductTapped(selectedProduct, false);
              }}
              sx={{ cursor: "pointer" }}
            >
              <CloseIcon />
            </Box>
          </Box>
        )}
      </Box>
    </Box>
  );
}
export default ProductSection;
