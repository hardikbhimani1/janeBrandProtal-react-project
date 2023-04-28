import { NavigationProps, NavStateSetup } from '../../Navigation.types';
import withRouter from "../../withRouter"
import CoreLayout from "../common/coreLayout/CoreLayout"
import Accordion from "@mui/material/Accordion"
import AccordionSummary from "@mui/material/AccordionSummary"
import AccordionDetails from "@mui/material/AccordionDetails"
import AddIcon from "@mui/icons-material/Add"
import { Typography } from "@mui/material"
import SetupBrand from "./SetupBrand"
import ManageBrand from "./ManageBrand"
import { Box } from "@mui/system"
import { PrimarySmallBtn } from "../common/button/PrimarySmallBtn"
import { useEffect, useState } from "react"
import NewBrand from "./manageBrands/NewBrand"
import BrandList from "../../core/models/BrandList"
import Brand from "../../core/models/Brand"
import QueryParamUtils, { IQueryParams } from "../../core/utils/QueryParamUtils"
import { ApiError } from '../../core/webservice/ApiError';
import { showApiErrorMessage } from '../common/customToast/CustomToast';
import SkeletonLoader, { SkeletonType } from '../common/skeletonLoader/SkeletonLoader';
import WalletUserManager from '../../core/utils/WalletUserManager';
import "./Setup.scss";

interface IProps {
  router: NavigationProps
}
function Setup(props: IProps) {
  const stateObj = props.router.location.state as NavStateSetup;
  const panelID = stateObj ? `panel${stateObj.panel}` : ""
  const qParams = QueryParamUtils.getQueryParams(props.router.location.search)
  const [filter, setFilter] = useState<IQueryParams>(qParams)
  const [expanded, setExpanded] = useState<string | false>(panelID)
  const handleChange =
    (panel: string) => (event: React.SyntheticEvent, newExpanded: boolean) => {
      setExpanded(newExpanded ? panel : false)
    }

  const defBrandList = new BrandList()
  defBrandList.initWithDefault()
  const [brandList, setBrandList] = useState<BrandList>(defBrandList)

  const [isPopupOpen, setIsPopupOpen] = useState<boolean>(false)
  const [selectedBrand, setSelectedBrand] = useState<Brand>(undefined)

  const [reloadBrandList, setReloadBrandList] = useState(false)

  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    setTimeout(() => {
      setIsLoading(false);
    }, 3000)
  }, [])

  useEffect(() => {
    let nqParams = QueryParamUtils.getQueryParams(props.router.location.search)
    setFilter(nqParams)
  }, [props.router.location.search])

  // useEffect(() => {
  // }, [filter])

  useEffect(() => {
    if (selectedBrand) {
      setIsPopupOpen(true)
    }
  }, [selectedBrand])

  const handleOnBrandListLoaded = (bList: BrandList) => {
    setBrandList(bList)
    setReloadBrandList(false)
  }

  const handleOnCreateBrandTapped = () => {
    setIsPopupOpen(true)
  }

  const handleOnEditBrandTapped = (brand: Brand) => {
    setSelectedBrand(brand)
  }

  const handleOnPopupOpenOrClose = (open: boolean) => {
    setIsPopupOpen(open)
    setSelectedBrand(undefined)
  }

  const renderSetupBrand = () => {
    return (
      <Accordion
        expanded={expanded === "panel0"}
        onChange={handleChange("panel0")}
        className="customizeAccordion"
      >
        <AccordionSummary
          expandIcon={<AddIcon />}
          aria-controls="panel1a-content"
          id="panel1a-header"
          className="accordionHeader"
        >
          <Box display="flex" justifyContent="space-between" width={"100%"}>
            <Box
              display={expanded == "panel1" && "flex"}
              sx={{ alignItems: "baseline" }}
            >
              <Typography className="accordionTitle">LINK YOUR ACCOUNT</Typography>
              {/* {expanded != "panel0" && ( */}
              <Typography className="accordionSubTitle">
                Set up your profile details
              </Typography>
              {/* )} */}
            </Box>
          </Box>

        </AccordionSummary>
        <AccordionDetails className="accordionBody">
          <Typography>
            <SetupBrand
              onUserProfileUpdateSuccess={() => {
                setExpanded("")
                setTimeout(() => {
                  window.location.reload();
                }, 500)
              }}
              onUserProfileUpdateFailed={(apiError: ApiError) => {
                showApiErrorMessage(apiError)
              }}
              onCancelTapped={() => {
                setExpanded("")
              }}
            />
          </Typography>
        </AccordionDetails>
      </Accordion>
    )
  }

  const renderManageBrands = () => {
    return (
      <Accordion
        expanded={expanded === "panel1"}
        onChange={handleChange("panel1")}
        className="customizeAccordion"
      >
        <AccordionSummary
          expandIcon={<AddIcon />}
          aria-controls="panel1a-content"
          id="panel1a-header"
          className="accordionHeader"
        >
          <Box display="flex" justifyContent="space-between" width={"100%"}>
            <Box
              display={expanded == "panel1" && "flex"}
              sx={{ alignItems: "baseline" }}
            >
              <Typography className="accordionTitle">Manage Brands</Typography>
              {expanded != "panel1" && (
                <Typography className="accordionSubTitle">
                  Manage your existing brands
                </Typography>
              )}
              {expanded === "panel1" && (
                <Typography
                  sx={{
                    fontFamily: "Bebas",
                    letterSpacing: "0.1em",
                    marginLeft: "15px",
                    fontWeight: "400",
                    fontSize: "20px",
                    color: "#B8B8B8",
                    textAlign: "left",
                  }}
                >
                  {`${brandList.activeBrandCount} Active, ${brandList.totalItems} Total`}
                </Typography>
              )}
            </Box>
          </Box>
        </AccordionSummary>
        <Box
          style={{
            position: "absolute",
            right: "20px",
            width: "60%",
            top: "8px",
          }}
        >
          <NewBrand
            open={isPopupOpen}
            selectedBrand={selectedBrand}
            onCreateBrandTapped={handleOnCreateBrandTapped}
            onPopupOpenOrClose={handleOnPopupOpenOrClose}
            onCreateOrUpdateBrandSuccess={() => {
              handleOnPopupOpenOrClose(false)
              setReloadBrandList(true)
            }}
          />
        </Box>
        <AccordionDetails className="accordionBody">
          <Typography>
            <ManageBrand
              reloadBrandList={reloadBrandList}
              onBrandListLoaded={handleOnBrandListLoaded}
              onCreateBrandTapped={handleOnCreateBrandTapped}
              onEditBrandTapped={handleOnEditBrandTapped}
            />
          </Typography>
        </AccordionDetails>
      </Accordion>
    )
  }

  return (
    <>
      {isLoading ?
        <>
          <SkeletonLoader varient={SkeletonType.BOX} height={150} />
          <SkeletonLoader varient={SkeletonType.BOX} height={150} />
        </> :
        <>
          {renderSetupBrand()}
          {renderManageBrands()}
        </>
      }
    </>
  )
}

export default withRouter(Setup)
