import {
  Checkbox,
  FormControlLabel,
  FormGroup,
  Typography,
} from "@mui/material"
import { Box } from "@mui/system"
import Brand from "../../../core/models/Brand"
import linkicon from "../../../statics/svgs/linkicon.svg"
import Navigation from "../../../Navigation"
import withRouter from "../../../withRouter"
import { NavigationProps } from "../../../Navigation.types"

type BrandSectionProps = {
  router: NavigationProps
  brands: Brand[]
  handleBrandSelected(brand: Brand): void
}

function BrandSection(props: BrandSectionProps) {
  const { brands } = props

  const renderTotalSelectedBrands = () => {
    return brands.filter((b: Brand) => b.isSelected == true).length ===
      brands.length
      ? "All Brands"
      : `${brands.filter((b: Brand) => b.isSelected == true).length} Brands`
  }

  return (
    <Box className="brandsBox">
      {brands.length == 0 && (
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            marginTop: "37px",
            cursor: "pointer",
          }}
        >
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Typography
              sx={{
                fontFamily: "Barlow",
                fontWeight: "400",
                letterSpacing: "0.1em",
                fontSize: "16px",
                color: "#000",
                lineHeight: "38px",
                fontStyle: "normal",
                marginTop: "-5px",
              }}
            >
              No Brand Linked yet. Please add Brand to create deal
            </Typography>
          </Box>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
            onClick={(e: any) => {
              Navigation.toSetup(props.router,{panel:1})
            }}
          >
            <Typography
              sx={{
                fontFamily: "Bebas",
                fontWeight: "400",
                letterSpacing: "0.1em",
                fontSize: "22px",
                lineHeight: "26px",
                marginLeft: "10px",
                color: "#4A4A4A",
                fontStyle: "normal",
              }}
            >
              CREATE BRAND
            </Typography>
            <img
              src={linkicon}
              style={{
                marginLeft: "11px",
                marginTop: "0",
                width: "29px",
                height: "13px",
              }}
            />
          </Box>
        </Box>
      )}
      <Box className="brandsCheckBoxes" marginTop="25px">
        <Typography
          sx={{
            fontFamily: "Barlow",
            fontWeight: "500",
            letterSpacing: "0.1em",
            fontSize: "20px",
            lineHeight: "24px",
            marginBottom: "20px",
            color: "#000",
            fontStyle: "normal",
          }}
        >
          Brands
        </Typography>
        <FormGroup className="customCheckBoxes">
          {/* <FormControlLabel
            control={
              <Checkbox
                name="All Brands"
                checked={
                  !props.brand.some((brands: any) => brands?.isChecked !== true)
                }
                onChange={props.handleBrands}
              />
            }
            label="All Brands"
          /> */}
          {brands.map((brand: Brand, index: number) => (
            <FormControlLabel
              control={
                <Checkbox
                  key={index}
                  name={brand.name}
                  checked={brand.isSelected}
                  onChange={() => {
                    props.handleBrandSelected(brand)
                  }}
                />
              }
              label={brand.name}
            />
          ))}
        </FormGroup>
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
          {renderTotalSelectedBrands()}
        </Typography>
      </Box>
    </Box>
  )
}
export default withRouter(BrandSection)
