import { Typography } from "@mui/material"
import { Box } from "@mui/system"
import uploadedImg from "../../../statics/svgs/uploadedImg.svg"
import CommonHeadingAndSubHeading from "./CommonHeadingAndSubHeading"
import { IDealRequest } from "../../../core/models/Deal"
import Brand from "../../../core/models/Brand"
import Category from "../../../core/models/Category"
import Store from "../../../core/models/Store"
import { IProductType } from "../../../core/models/Product"

type PreviewPanelProps = {
  deal: IDealRequest
  brands: Brand[]
  categories: Category[]
  locations: Store[]
  product: any[]
  img?: any
}

const PreviewPanel = (props: PreviewPanelProps) => {
  const { deal, brands, categories, locations, product } = props
  const selectedBrandsArr = brands.filter(
    (b: Brand) => b.id != "0" && b.isSelected === true
  )
  const selectedCategoriesArr = categories.filter(
    (c: Category) => c.id != "0" && c.isSelected === true
  )
  const selectedProductsArr = deal.products ? deal.products : []
  const selectedStoresArr = locations.filter(
    (s: Store) => s.id != "0" && s.isSelected === true
  )

  let selectedBrandNames = "None"
  let selectedCategoriesNames = "None"
  let selectedProductNames = "None"
  let selectedStoreNames = "None"

  if (selectedBrandsArr.length > 0) {
    selectedBrandNames = selectedBrandsArr
      .map((b: Brand) => {
        return b.name
      })
      .join(", ")
  }

  if (selectedCategoriesArr.length > 0) {
    selectedCategoriesNames = selectedCategoriesArr
      .map((c: Category) => {
        return c.name
      })
      .join(", ")
  }

  if (selectedProductsArr.length > 0) {
    selectedProductNames = selectedProductsArr
      .map((p: IProductType) => {
        return p.product_name
      })
      .join(", ")
  }

  if (selectedStoresArr.length > 0) {
    selectedStoreNames = selectedStoresArr
      .map((s: Store) => {
        return s.name
      })
      .join(", ")
  }

  const getImageSrc = () => {
    if (props.img) {
      return URL.createObjectURL(props.img)
    }
    if (deal && deal.image_url) {
      return deal.image_url
    }
    return uploadedImg
  }

  return (
    <>
      <Typography
        sx={{
          fontFamily: "Bebas",
          letterSpacing: "0.1em",
          fontWeight: "400",
          fontSize: "30px",
          color: "#000",
          textAlign: "center",
          marginTop: "26px",
          wordBreak: "break-word",
        }}
      >
        {`${deal.deal_title}` || ``}
      </Typography>
      <Box
        sx={{
          marginTop: "29px",
          background: "#EFEFEF",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          height: "132px",
        }}
      >
        <img
          src={getImageSrc()}
          width="200px"
          height="132px"
          style={{ objectFit: "contain" }}
        />
      </Box>

      <CommonHeadingAndSubHeading
        heading="CATEGORIES"
        subHeading={selectedCategoriesNames}
      />

      <CommonHeadingAndSubHeading
        heading="PRODUCT"
        subHeading={selectedProductNames}
      />

      <CommonHeadingAndSubHeading
        heading="BRANDS"
        subHeading={selectedBrandNames}
      />

      <CommonHeadingAndSubHeading
        heading="TYPE"
        subHeading={
          `${deal.discount_type === "fixed" ? `FIXED` : `PERCENT`}` || `-`
        }
      />

      <CommonHeadingAndSubHeading
        heading="DISCOUNT"
        subHeading={
          `${
            deal.discount_type === "fixed"
              ? `$${deal.discount_value}`
              : `${deal.discount_percentage}%`
          }` || `$-`
        }
      />

      <CommonHeadingAndSubHeading
        heading="START DATE"
        subHeading={`${deal.deal_start_time ? deal.deal_start_time : `-`}`}
      />

      <CommonHeadingAndSubHeading
        heading="END DATE"
        subHeading={`${deal.deal_end_time ? deal.deal_end_time : `-`}`}
      />

      <CommonHeadingAndSubHeading
        heading="LOCATIONS"
        subHeading={selectedStoreNames}
      />

      {/* <CommonHeadingAndSubHeading heading="BUDGET"
                subHeading={`${props.dealSideBarObj.budget}` || `$-`} /> */}
    </>
  )
}
export default PreviewPanel
