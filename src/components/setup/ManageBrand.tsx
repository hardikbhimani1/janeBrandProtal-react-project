import { Typography } from "@mui/material"
import { Box } from "@mui/system"
import linkicon from "../../statics/svgs/linkicon.svg"
import NoBrand from "../../statics/svgs/NoBrand.svg"
import TableComponenet from "./tableComponent/TableComponent"
import BrandList from "../../core/models/BrandList"
import { useState, useEffect } from "react"
import Brand from "../../core/models/Brand"
import BrandService from "../../services/BrandService"
import { ApiError } from "../../core/webservice/ApiError"
import { NavigationProps } from "../../Navigation.types"
import withRouter from "../../withRouter"

interface IProps {
  router: NavigationProps
  reloadBrandList: boolean
  onBrandListLoaded(bList: BrandList): void
  onEditBrandTapped(brand: Brand): void;
  onCreateBrandTapped(): void;
}

function ManageBrand(props: IProps) {
  const defBrandList = new BrandList()
  defBrandList.initWithDefault()
  const [brandList, setBrandList] = useState<BrandList>(defBrandList)
  const [isDataLoading, setIsDataLoading] = useState(true)

  useEffect(() => {
    fetchBrandList(brandList.currentPage)
  }, [])

  useEffect(() => {
    if (props.reloadBrandList) {
      fetchBrandList(0)
    }
  }, [props.reloadBrandList])

  const handleOnEditBrandTapped = (brand: Brand) => {
    props.onEditBrandTapped(brand)
  }

  const handleOnPageChange = (page: number) => {
    fetchBrandList(page)
  }

  const handleOnBrandStatusUpdated = (brand: Brand) => {
    const newBrandList = brandList.updateBrandObject(brand)
    setBrandList(newBrandList)
    props.onBrandListLoaded(newBrandList)
  }

  const fetchBrandList = (page: number) => {
    setIsDataLoading(true)
    BrandService.getBrandList(10, page)
      .then((newBrandList: BrandList) => {
        setBrandList(newBrandList)
        props.onBrandListLoaded(newBrandList)
        setIsDataLoading(false)
        console.log("Brand List =>" + JSON.stringify(newBrandList))
      })
      .catch((apiError: ApiError) => {
        setIsDataLoading(false)
      })
  }

  return (
    <>
      <TableComponenet
        brandList={brandList}
        isDataLoading={isDataLoading}
        onEditBrandTapped={handleOnEditBrandTapped}
        onPageChange={handleOnPageChange}
        onBrandStatusUpdated={handleOnBrandStatusUpdated}
        onBrandListChanged={(newBadgeList: BrandList) => {
          setBrandList(newBadgeList)
        }}
      />
      {brandList.brands.length == 0 && !isDataLoading && (
        <>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              marginTop: "40px",
              cursor: "pointer",
              justifyContent: "center",
            }}
          >
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
              onClick={(e: any) => {
                props.onCreateBrandTapped()
              }}
            >
              <Typography
                sx={{
                  fontFamily: "Barlow",
                  fontWeight: "400",
                  letterSpacing: "0.1em",
                  fontSize: "20px",
                  color: "#4A4A4A",
                  lineHeight: "24px",
                  fontStyle: "normal",
                  marginTop: "-5px",
                }}
              >
                You haven’t created any brands yet, but let’s
              </Typography>
              <Typography
                sx={{
                  fontFamily: "Bebas",
                  fontWeight: "400",
                  letterSpacing: "0.1em",
                  fontSize: "22px",
                  lineHeight: "24px",
                  marginLeft: "8px",
                  color: "#4A4A4A",
                  fontStyle: "normal",
                }}
              >
                GET STARTED
              </Typography>
            </Box>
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

          <Box
            sx={{ margin: "86px auto 0px", width: "100%", maxWidth: "394px" }}
          >
            <img src={NoBrand} width="100%" />
          </Box>
        </>
      )}
    </>
  )
}
export default withRouter(ManageBrand)
