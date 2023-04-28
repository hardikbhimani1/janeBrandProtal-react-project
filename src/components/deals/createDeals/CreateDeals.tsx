import "./createDeal.scss"
import "./customToggleBtn.scss"
import {
  Box,
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Checkbox,
  FormControlLabel,
  FormGroup,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from "@mui/material"
import { InversBtn } from "../../common/button/InversBtn"
import { PrimaryBtn } from "../../common/button/PrimaryBtn"
import PageHeading from "../../common/pageHeading/PageHeading"
import PreviewPanel from "./PreviewPanel"
import AddIcon from "@mui/icons-material/Add"
import { InputField } from "../../common/inputfield/InputField"
import UploadLogo from "../../setup/UploadLogo"
import { useEffect, useState } from "react"
import CustomSwitch from "../../common/customSwitch/CustomSwitch"
import InputArea from "../../common/inputfield/InputTextArea"
import BrandSection from "./BrandSection"
import CategoriesSection from "./CategoriesSection"
import ProductSection from "./ProductSection"
import DealService from "../../../services/DealService"
import { ApiError } from '../../../core/webservice/ApiError';
import Brand from '../../../core/models/Brand';
import Category from "../../../core/models/Category"
import Store from "../../../core/models/Store"
import Deal, { IDealRequest } from "../../../core/models/Deal"
import DealUtils from '../../../core/utils/DealUtils';
import BasicDatePicker from "../../common/customeDatePicker/CustomeDatePicker"
import dayjs, { Dayjs } from "dayjs"
import withRouter from "../../../withRouter"
import Navigation from "../../../Navigation"
import { useParams } from "react-router-dom"
import { hideMessage, showApiErrorMessage, showMessage } from '../../common/customToast/CustomToast';
import { IProductType } from '../../../core/models/Product';
import Product from '../../../core/models/Product';
import DealDetailsSkeleton from "../../common/skeletonLoader/DealDetailsSkeleton"
import GeneralUtils from "../../../core/utils/GeneralUtils"

function CreateDeals(props: any) {
  const { id } = useParams()
  const [dealID, setDealID] = useState(
    !isNaN(Number(id)) ? Number(id) : undefined
  )

  const [panel, setPanel] = useState<string | false>("panel1")
  const [dealImageFile, setDealImageFile] = useState(null)
  const [loading, setLoading] = useState<boolean>(false)
  const [isDataLoading, setIsDataLoading] = useState<boolean>(true)
  const [isCategoryOrBrandChanged, setIsCategoryOrBrandChanged] = useState<boolean>(false)

  const [locations, setLocations] = useState<Store[]>([])

  const [brands, setBrands] = useState<Brand[]>([])
  const [categories, setCategories] = useState<Category[]>([])

  const [startDate, setStartDate] = useState<Dayjs | null>(null)
  const [endDate, setEndDate] = useState<Dayjs | null>(null)

  const [selectedTab, setSelectedTab] = useState("BRANDS")
  const [imageWidth, setImageWidth] = useState(undefined)
  const [imageHeight, setImageHeight] = useState(undefined)
  const [isStartDateEditable, setIsStartDateEnabled] = useState(true)

  const [deal, setDeal] = useState<IDealRequest>({
    deal_id: undefined,
    deal_title: "",
    is_active: true,
    discount_type: "fixed",
    discount_value: "",
    discount_percentage: "",
    categories: [],
    brands: [],
    products: [],
    stores: [],
    deal_start_time: "",
    deal_end_time: "",
    terms_and_conditions: "",
    additional_details: "",
    deal_image_fid:""
  })

  /* component did mount */
  useEffect(() => {
    getInitialData()
  }, [])

  useEffect(() => {
    setDealID(!isNaN(Number(id)) ? Number(id) : undefined)
  }, [id])

  /* hook category change event */
  useEffect(() => {
    if (isCategoryOrBrandChanged) {
      setIsCategoryOrBrandChanged(false)
      fetchStoreList()
    }
  }, [isCategoryOrBrandChanged])

  useEffect(() => {
    console.log(JSON.stringify(deal))
  }, [deal])

  useEffect(() => {
    upDealMultipleFields({
      ["deal_start_time"]: (startDate && startDate.isValid()) ? startDate.format('YYYY-MM-DD') : undefined,
      ["deal_end_time"]: (endDate && endDate.isValid()) ? endDate.format('YYYY-MM-DD') : undefined
    })
  },[startDate,endDate])

  const upDealField = (field: string, value: any) => {
    setDeal({ ...deal, [field]: value })
  }

  const upDealMultipleFields = (items: any) => {
    setDeal({ ...deal, ...items })
  }

  const upDealArrayFields = (b: string[], c: string[], s: string[]) => {
    deal.brands = b
    deal.categories = c
    deal.stores = s
    setDeal({ ...deal, brands: b, categories: c, stores: s })
  }

  const upProducts = (p: IProductType[]) => {
    deal.products = p
    setDeal({ ...deal, products: p})
  }

  /* accordion change event */
  const handleChange =
    (panel: string) => (event: React.SyntheticEvent, newExpanded: boolean) => {
      setPanel(newExpanded ? panel : false)
    }

  /* handle on discount type selected/deselected */
  const handleDiscountType = (
    event: React.MouseEvent<HTMLElement>,
    newDiscountType: string | null
  ) => {
    if (newDiscountType !== null) {
      upDealField("discount_type", newDiscountType)
    }
  }

  /* handle on brand selected/deselected */
  const handleBrandSelected = (selectedBrand: Brand) => {
    deselectAllCategories()
    deselectAllProducts()
    const updatedBrands = DealUtils.selectOrUnselectBrand(selectedBrand, [
      ...brands,
    ])
    setBrands(updatedBrands)
    setIsCategoryOrBrandChanged(true)
  }

  /* handle on category selected/deselected */
  const handleCategorySelected = (selectedCategory: Category) => {
    deselectAllBrands()
    deselectAllProducts()
    const updatedCategories = DealUtils.selectOrUnselectCategory(
      selectedCategory,
      [...categories]
    )
    setCategories(updatedCategories)
    setIsCategoryOrBrandChanged(true)
  }

  /* handle on product selected/deselected */
  const handleOnProductsSelected = (products: Product[]) => {
    deselectAllBrands()
    deselectAllCategories()
    let productTypesArr: IProductType[] = []
    products.forEach(ptype => {
      productTypesArr.push(ptype.getProductType())
    });
    upProducts(productTypesArr)
  }

  /* handle on location selected/deselected */
  const handleLocationSelected = (selectedLocation: Store) => {
    const updatedLocations = DealUtils.selectOrUnselectStore(selectedLocation, [
      ...locations,
    ])
    setLocations(updatedLocations)
  }

  const deselectAllBrands = () => {
    let selectedBrands = DealUtils.getSelectedBrands(brands)
    if(selectedBrands && selectedBrands.length > 0) {
      const updatedBrands = DealUtils.unSelectAllBrands([...brands])
      setBrands(updatedBrands)
      setIsCategoryOrBrandChanged(true)
    }
  }

  const deselectAllCategories = () => {
    let selectedCategories = DealUtils.getSelectedCategories(categories)
    if(selectedCategories && selectedCategories.length > 0) {
      const updatedCategories = DealUtils.unSelectAllCategories([...categories])
      setCategories(updatedCategories)
      setIsCategoryOrBrandChanged(true)
    }
  }

  const deselectAllProducts = () => {
    upProducts([])
  }

  const handleBrandCategoryProductsTab = (
    event: React.MouseEvent<HTMLElement>,
    tabValue: string | null
  ) => {
    if (tabValue !== null) {
      setSelectedTab(tabValue)
    }
  }

  const getInitialData = () => {
    setIsDataLoading(true)
    if(dealID) {
      Promise.all([
        DealService.getDealDetails(`${dealID}`),
        DealService.getBrandList(),
      ])
      .then((_results) => {
        const dealResult: Deal = _results[0]
        const masterBrands = _results[1]
        let rBrands = masterBrands
        const dealCategories = dealResult.getSelectedCategoryArray()
        const dealBrands = dealResult.getSelectedBrandArray()
        const finalBrandsList = (dealBrands && dealBrands.length > 0) ? dealBrands : DealUtils.selectAllBrands(masterBrands)
        Promise.all([
          DealService.getCategoryList(),
          DealService.getStoreList(dealCategories,finalBrandsList),
        ])
          .then((_results) => {
            setIsDataLoading(false)
            let rCategories = _results[0]
            let rStores = _results[1]
            let tabTitle = "BRANDS"
            if (dealResult) {
              const dealReq = dealResult.getDealRequest()
              console.log('dealReq :'+JSON.stringify(dealReq))
              setDeal(dealReq)
              setStartDate(dayjs(dealReq.deal_start_time))
              setEndDate(dayjs(dealReq.deal_end_time))

              let sIsStartDateEnabled = true
              //(dayjs(dealReq.deal_start_time).isBefore(dayjs(), 'date') || dayjs(dealReq.deal_start_time).isSame(dayjs(), 'date'))
              if(dealReq.is_active) {
                sIsStartDateEnabled = false
              }
              setIsStartDateEnabled(sIsStartDateEnabled)

              rCategories = DealUtils.updateSelectedCategories(
                dealReq.categories,
                _results[0]
              )
              rBrands = DealUtils.updateSelectedBrands(dealReq.brands, masterBrands)
              rStores = DealUtils.updateSelectedStores(dealReq.stores, _results[1])
    
              const isBrandsSelected = (dealReq.brands && dealReq.brands.length > 0) ? true : false
              const isCategoriesSelected = (dealReq.categories && dealReq.categories.length > 0) ? true : false
              const isProductsSelected = (dealReq.products && dealReq.products.length > 0) ? true : false
              if(isBrandsSelected) {
                tabTitle = "BRANDS"
              } else if(isCategoriesSelected) {
                tabTitle = "CATEGORIES"
              } else if(isProductsSelected) {
                tabTitle = "PRODUCTS"
              }
            }
            setCategories(rCategories)
            setBrands(rBrands)
            setLocations(rStores)
            setSelectedTab(tabTitle)
          })
          .catch((apiError: ApiError) => {
            console.error(apiError)
            setIsDataLoading(false)
          })
      })
      .catch((apiError: ApiError) => {
        console.error(apiError)
        setIsDataLoading(false)
      })

      // DealService.getDealDetails(`${dealID}`)
      // .then((dealResult: Deal) => {
      //   const dealCategories = dealResult.getSelectedCategoryArray()
      //   const dealBrands = dealResult.getSelectedBrandArray()
      //   Promise.all([
      //     DealService.getCategoryList(),
      //     DealService.getBrandList(),
      //     DealService.getStoreList(dealCategories,dealBrands),
      //   ])
      //     .then((_results) => {
      //       setIsDataLoading(false)
      //       let rCategories = _results[0]
      //       let rBrands = _results[1]
      //       let rStores = _results[2]
      //       let tabTitle = "BRANDS"
      //       if (dealResult) {
      //         const dealReq = dealResult.getDealRequest()
      //         console.log('dealReq :'+JSON.stringify(dealReq))
      //         setDeal(dealReq)
      //         setStartDate(dayjs(dealReq.deal_start_time))
      //         setEndDate(dayjs(dealReq.deal_end_time))
      //         rCategories = DealUtils.updateSelectedCategories(
      //           dealReq.categories,
      //           _results[0]
      //         )
      //         rBrands = DealUtils.updateSelectedBrands(dealReq.brands, _results[1])
      //         rStores = DealUtils.updateSelectedStores(dealReq.stores, _results[2])
    
      //         const isBrandsSelected = (dealReq.brands && dealReq.brands.length > 0) ? true : false
      //         const isCategoriesSelected = (dealReq.categories && dealReq.categories.length > 0) ? true : false
      //         const isProductsSelected = (dealReq.products && dealReq.products.length > 0) ? true : false
      //         if(isBrandsSelected) {
      //           tabTitle = "BRANDS"
      //         } else if(isCategoriesSelected) {
      //           tabTitle = "CATEGORIES"
      //         } else if(isProductsSelected) {
      //           tabTitle = "PRODUCTS"
      //         }
      //       }
      //       setCategories(rCategories)
      //       setBrands(rBrands)
      //       setLocations(rStores)
      //       setSelectedTab(tabTitle)
      //     })
      //     .catch((apiError: ApiError) => {
      //       console.error(apiError)
      //       setIsDataLoading(false)
      //     })
      // })
      // .catch((apiError: ApiError) => {
      //   console.error(apiError)
      //   setIsDataLoading(false)
      // })
    } else {
      DealService.getBrandList().then((rBrands: Brand[]) => {
        const merchantBrandsList = DealUtils.selectAllBrands(rBrands)
        Promise.all([
          DealService.getCategoryList(),
          DealService.getStoreList(categories,merchantBrandsList),
        ])
          .then((_results) => {
            setIsDataLoading(false)
            let rCategories = _results[0]
            let rStores = _results[1]
            let tabTitle = "BRANDS"
            setCategories(rCategories)
            setBrands(rBrands)
            setLocations(rStores)
            setSelectedTab(tabTitle)
          })
          .catch((apiError: ApiError) => {
            console.error(apiError)
            setIsDataLoading(false)
          })
      }).catch((apiError: ApiError) => {
          console.error(apiError)
          setIsDataLoading(false)
      })
    }
  }

  const fetchStoreList = () => {
    let currentSelectedLocations = DealUtils.getSelectedLocations(locations)
    let selectedBrandsList: Brand[] = []
    if(DealUtils.getSelectedBrands(brands).length > 0) {
      selectedBrandsList = brands
    } else {
      selectedBrandsList = DealUtils.selectAllBrands(brands)
    }
    Promise.all([DealService.getStoreList(categories,selectedBrandsList)])
      .then((_results) => {
        console.log(JSON.stringify(_results[0]))
        let rStores = _results[0]
        if (currentSelectedLocations.length > 0) {
          rStores = DealUtils.updateSelectedStores(
            currentSelectedLocations,
            _results[0]
          )
        }
        setLocations(rStores)
      })
      .catch((apiError: ApiError) => {
        console.error(apiError)
      })
  }

  const saveButtonTapped = (e: any) => {
    let selectedBrands: string[] = []
    let selectedCategories: string[] = []
    let selectedLocations: string[] = []
    selectedBrands = DealUtils.getSelectedBrands(brands)
    selectedCategories = DealUtils.getSelectedCategories(categories)

    console.log(startDate)
    console.log(endDate)

    selectedLocations = DealUtils.getSelectedLocations(locations)
    upDealArrayFields(selectedBrands, selectedCategories, selectedLocations)

    const validationError = DealUtils.isFormValidated(deal,selectedBrands,selectedCategories,locations)
    if(validationError) {
      showApiErrorMessage(validationError)
      return
    }
    console.log("createOrUpdateDeal =>",JSON.stringify(deal))

    hideMessage()
    setLoading(true)
    DealService.createOrUpdateDeal(deal)
      .then((createdDealObj) => {
        console.log("createOrUpdateDeal created successfully")
        setLoading(false)
        Navigation.toDeals(props.router)
        if (deal.deal_id) {
          showMessage('Deal updated successfully.')
        } else {
          showMessage('Deal created successfully.')
        }
      })
      .catch((error: ApiError) => {
        console.error(error)
        setLoading(false)
        showApiErrorMessage(error)
      })
  }

  const handleOnSwitchChanged = (dealReq: IDealRequest, checked: boolean) => {
    upDealField("is_active",checked)
  }

  if (isDataLoading) {
    return (
      <DealDetailsSkeleton  />
    )
  }

  return (
    <Box className="createDeals" sx={{ display: "flex" }}>
      <Box
        className="leftContent"
        sx={{
          maxWidth: "1133px",
          marginRight: "82px",
          width: "100%",
        }}
      >
        <Box
          className="dealTop"
          sx={{
            display: "flex",
            width: "100%",
            justifyContent: "space-between",
            marginBottom: "56px",
          }}
        >
          {<PageHeading label={deal.deal_id ? "UPDATE DEAL" : "CREATE NEW DEAL"} />}
          <Box
            className="dealActions"
            sx={{
              display: "flex",
              gap: "40px",
              justifyContent: "space-between",
            }}
          >
            <InversBtn
              buttonWidth="150px"
              label="CANCEL"
              onClick={() => Navigation.toDeals(props.router)}
            />
            <PrimaryBtn
              buttonWidth="180px"
              label="SAVE"
              disabled={false} //!disableSaveBtn()
              onClick={saveButtonTapped}
              loading={loading}
            />
          </Box>
        </Box>

        <Accordion
          className="customizeAccordion"
          onChange={handleChange("panel1")}
          expanded={panel === "panel1"}
        >
          <AccordionSummary
            expandIcon={<AddIcon />}
            aria-controls="panel1a-content"
            id="panel1a-header"
            className="accordionHeader"
          >
            <Box>
              <Typography className="accordionTitle">BASIC INFO</Typography>
              {panel !== "panel1" && (
                <Typography className="accordionSubTitle">
                  What will be the name of the deal and discount details.
                </Typography>
              )}
            </Box>
          </AccordionSummary>
          <AccordionDetails className="accordionBody">
            <Box
              display={"flex"} 
              marginBottom="16px"
              gap="70px"
            >
              <Box sx={{ width:"calc(48% - 70px)" }} className="basicInfoLeft">
                <Typography
                  sx={{
                    fontFamily: "Bebas",
                    letterSpacing: "0.1em",
                    fontWeight: "400",
                    fontSize: "25px",
                    color: "#000",
                    marginBottom: "65px",
                  }}
                >
                  What do you want this deal to be called?
                </Typography>
                <InputField
                  fieldLabel="DEAL NAME"
                  placeholder="Sweet deal on weed"
                  value={deal.deal_title}
                  onChange={(val: any) => {
                    upDealField("deal_title", val)
                  }}
                />
              </Box>
              <Box sx={{width:"calc(52%)"}}  className="basicInfoRight">
                <Typography
                  sx={{
                    fontFamily: "Bebas",
                    letterSpacing: "0.1em",
                    fontWeight: "400",
                    fontSize: "25px",
                    color: "#000",
                    marginBottom: "43px",
                  }}
                >
                  What kind of discount do you want to offer?
                </Typography>
                <Box display="flex" alignItems="baseline" className="discountType">
                  <Box>
                    <ToggleButtonGroup
                      value={deal.discount_type}
                      exclusive
                      onChange={handleDiscountType}
                      aria-label="text alignment"
                      className="customToggleBtn"
                    >
                      <ToggleButton value="fixed" aria-label="centered">
                        FIXED
                      </ToggleButton>
                      <ToggleButton value="percentage" aria-label="centered">
                        PERCENT
                      </ToggleButton>
                    </ToggleButtonGroup>
                    <Typography
                      sx={{
                        fontFamily: "Bebas",
                        letterSpacing: "0.1em",
                        fontWeight: "400",
                        fontSize: "20px",
                        color: "#000",
                        marginTop: "9px",
                      }}
                    >
                      DISCOUNT TYPE
                    </Typography>
                  </Box>
                  <Box width="145px" sx={{ marginLeft: "32px" }}>
                    <InputField
                      fieldType={deal.discount_type === "fixed" ? "currency" : "percentage"}
                      fieldLabel="DISCOUNT"
                      value={deal.discount_type === "fixed"
                      ? deal.discount_value
                      : deal.discount_percentage}
                      onChange={(val: any) => {
                        if (deal.discount_type === "fixed") {
                          if (val === undefined || val === null) {
                            upDealField("discount_value", undefined)
                          } else {
                            upDealField("discount_value", `${val}`)
                          }
                        } else {
                          if (val === undefined || val === null) {
                            upDealField("discount_percentage", undefined)
                          } else {
                            upDealField("discount_percentage", `${val}`)
                          }
                        }
                      }} 
                    />
                    {/* <InputField
                      placeholder={
                        deal.discount_type === "fixed" ? "$0.0" : "0.0%"
                      }
                      value={
                        deal.discount_type === "fixed"
                          ? deal.discount_value
                          : deal.discount_percentage
                      }
                      onChange={(val: any) => {
                        if (deal.discount_type === "fixed") {
                          upDealField("discount_value", val)
                        } else {
                          upDealField("discount_percentage", val)
                        }
                      }}
                    />
                    <Typography
                      sx={{
                        fontFamily: "Bebas",
                        letterSpacing: "0.1em",
                        fontWeight: "400",
                        fontSize: "20px",
                        color: "#000",
                        marginTop: "9px",
                      }}
                    >
                      DISCOUNT
                    </Typography> */}
                  </Box>
                </Box>
              </Box>
            </Box>
            <Box display="flex" justifyContent="flex-end">
              <PrimaryBtn
                disabled={DealUtils.isStep1Validated(deal) ? true : false}
                onClick={() => setPanel("panel2")}
                buttonWidth="150px"
                label="NEXT"
              />
            </Box>
          </AccordionDetails>
        </Accordion>

        <Accordion
          className="customizeAccordion"
          onChange={handleChange("panel2")}
          expanded={panel === "panel2"}
        >
          <AccordionSummary
            expandIcon={<AddIcon />}
            aria-controls="panel1a-content"
            id="panel1a-header"
            className="accordionHeader"
          >
            <Box>
              <Typography className="accordionTitle">
                CATEGORIES & PRODUCTS
              </Typography>
              <Typography className="accordionSubTitle">
                What categories/subcategories or product SKUs do you want to
                discount?
              </Typography>
            </Box>
          </AccordionSummary>
          <AccordionDetails className="accordionBody">
            <ToggleButtonGroup
              value={selectedTab}
              exclusive
              onChange={handleBrandCategoryProductsTab}
              aria-label="inputValue"
              className="customToggleBtn addBorder"
            >
              <ToggleButton value="BRANDS" aria-label="inputValue">
                BRANDS
              </ToggleButton>
              <ToggleButton value="CATEGORIES" aria-label="inputValue">
                CATEGORIES
              </ToggleButton>
              <ToggleButton value="PRODUCTS" aria-label="inputValue">
                PRODUCTS
              </ToggleButton>
            </ToggleButtonGroup>
            {selectedTab === "BRANDS" && (
              <BrandSection
                brands={brands}
                handleBrandSelected={handleBrandSelected}
              />
            )}
            {selectedTab === "CATEGORIES" && (
              <CategoriesSection
                categories={categories}
                handleCategorySelected={handleCategorySelected}
              />
            )}
            {selectedTab === "PRODUCTS" && (
              <ProductSection
                deal={deal}
                brands={brands}
                onProductsSelected={(products) => {
                  handleOnProductsSelected(products)
                }}
              />
            )}
          </AccordionDetails>
          <Box display="flex" justifyContent="flex-end">
            <PrimaryBtn
              buttonWidth="150px"
              label="NEXT"
              disabled={DealUtils.isStep2Validated(deal,DealUtils.getSelectedBrands(brands),DealUtils.getSelectedCategories(categories)) ? true : false}
              onClick={() => {
                setPanel("panel3")
              }}
            />
          </Box>
        </Accordion>

        <Accordion
          className="customizeAccordion"
          onChange={handleChange("panel3")}
          expanded={panel === "panel3"}
        >
          <AccordionSummary
            expandIcon={<AddIcon />}
            aria-controls="panel1a-content"
            id="panel1a-header"
            className="accordionHeader"
          >
            <Box>
              <Typography className="accordionTitle">LOCATIONS</Typography>
              <Typography className="accordionSubTitle">
                Which store locations do you want to have this deal?
              </Typography>
            </Box>
          </AccordionSummary>
          <AccordionDetails className="accordionBody">
            <Box marginBottom="26px">
              <FormGroup className="customCheckBoxes">
                {locations.map((location, index) => (
                  <FormControlLabel
                    control={
                      <Checkbox
                        key={index}
                        name={location.name}
                        checked={location.isSelected}
                        onChange={() => {
                          handleLocationSelected(location)
                        }}
                      />
                    }
                    label={location.name}
                  />
                ))}
              </FormGroup>
            </Box>
            <Box display="flex" justifyContent="flex-end">
              <PrimaryBtn
                buttonWidth="150px"
                label="NEXT"
                onClick={() => {
                  setPanel("panel4")
                }}
                disabled={DealUtils.isStep3Validated(deal,locations) ? true : false}
              />
            </Box>
          </AccordionDetails>
        </Accordion>

        <Accordion
          className="customizeAccordion"
          onChange={handleChange("panel4")}
          expanded={panel === "panel4"}
        >
          <AccordionSummary
            expandIcon={<AddIcon />}
            aria-controls="panel1a-content"
            id="panel1a-header"
            className="accordionHeader"
          >
            <Box>
              <Typography className="accordionTitle">TIMING</Typography>
              <Typography className="accordionSubTitle">
                When do you want this deal to begin and end?
              </Typography>
            </Box>
          </AccordionSummary>
          <AccordionDetails className="accordionBody">
            <Box
              className="customDatePicker"
              sx={{ display: "flex", gap: "52px", marginBottom: "26px" }}
            >
              <Box sx={{ maxWidth: "458px", width: "100%" }}>
                <BasicDatePicker
                  onChange={(date: any) => {
                    setStartDate(date)
                  }}
                  value={startDate}
                  minDate={dayjs()}
                  disabled={!isStartDateEditable}
                />
                <Typography>START DATE</Typography>
              </Box>
              <Box sx={{ maxWidth: "458px", width: "100%" }}>
                <BasicDatePicker
                  onChange={(date: any) => {
                    setEndDate(date)
                  }}
                  value={endDate}
                  minDate={dayjs()}
                />
                <Typography>END DATE</Typography>
              </Box>
            </Box>
            <Box display="flex" justifyContent="flex-end">
              <PrimaryBtn
                buttonWidth="150px"
                label="NEXT"
                disabled={DealUtils.isStep4Validated(deal) ? true : false}
                onClick={() => {
                  setPanel("panel5")
                  //   setDealSideBarObj({
                  //     ...dealSideBarObj,
                  //     startDate: `${
                  //       startDate.getMonth() + 1
                  //     }/${startDate.getDate()}/${startDate.getFullYear()}`,
                  //     endDate: `${
                  //       endDate.getMonth() + 1
                  //     }/${endDate.getDate()}/${endDate.getFullYear()}`,
                  // startDate: `${startDate.month() + 1}/${startDate.date()}/${startDate.year()}`,
                  // endDate: `${endDate.month() + 1}/${endDate.date()}/${endDate.year()}`,
                  //   })
                }}
              />
            </Box>
          </AccordionDetails>
        </Accordion>

        <Accordion
          className="customizeAccordion"
          onChange={handleChange("panel5")}
          expanded={panel === "panel5"}
        >
          <AccordionSummary
            expandIcon={<AddIcon />}
            aria-controls="panel1a-content"
            id="panel1a-header"
            className="accordionHeader"
          >
            <Box>
              <Typography className="accordionTitle">IMAGE</Typography>
              <Typography className="accordionSubTitle">
                Upload an image to represent this deal. It will be used in
                promotional spaces in your site/app.{" "}
              </Typography>
            </Box>
          </AccordionSummary>
          <AccordionDetails className="accordionBody">
            <Box display="flex" sx={{ marginBottom: "26px", gap: "36px" }}>
              <Box
                className="dealImgUpload"
                sx={{ width: "301px", marginBottom: "2px", height: "137px" }}
              >
                <UploadLogo
                  remoteImageUrl={deal.image_url}
                  selectedFile={dealImageFile}
                  onFileSelected={(file: any) => {
                    setDealImageFile(file)
                  }}
                  onFileRemoved={() => {
                    setDealImageFile(undefined)
                    upDealMultipleFields({
                      ["deal_image_fid"]:undefined,
                      ["image_url"]:undefined
                    })
                  }}
                  onFileUploaded={(file: any, fid: string) => {
                    setDealImageFile(file)
                    upDealField("deal_image_fid",fid)
                  }}
                  onFileDimensionsReceived={(w,h) => {
                    setImageWidth(w)
                    setImageHeight(h)
                  }}
                />
              </Box>
              {dealImageFile != null && (
                <Box
                  sx={{
                    width: "272px",
                    marginTop: "30px",
                  }}
                >
                  <Typography
                    sx={{
                      fontFamily: "Barlow",
                      letterSpacing: "0.1em",
                      fontWeight: "600",
                      fontSize: "17px",
                      color: "#000",
                    }}
                  >
                    {dealImageFile ? dealImageFile.name : ''}
                  </Typography>
                  <Typography
                    sx={{
                      fontFamily: "Barlow",
                      letterSpacing: "0.1em",
                      fontWeight: "400",
                      fontSize: "17px",
                      color: "#000",
                    }}
                  >
                    {dealImageFile && imageWidth && imageHeight ? `${imageWidth}px x ${imageHeight}px` : ''}
                  </Typography>
                  <Typography
                    sx={{
                      fontFamily: "Barlow",
                      letterSpacing: "0.1em",
                      fontWeight: "400",
                      fontSize: "17px",
                      color: "#000",
                    }}
                  >
                    {dealImageFile ? GeneralUtils.formatBytes(dealImageFile.size) : ''}
                  </Typography>
                </Box>
              )}
            </Box>
            <Box display="flex" justifyContent="flex-end">
              <PrimaryBtn
                buttonWidth="150px"
                onClick={() => {
                  //   setDealSideBarObj({
                  //     ...dealSideBarObj,
                  //     imageSrc: imgObj,
                  //   })
                  setPanel("panel7")
                }}
                disabled={DealUtils.isStep5Validated(deal) ? true : false}
                label="NEXT"
              />
            </Box>
          </AccordionDetails>
        </Accordion>

        {/* <Accordion className="customizeAccordion"
                  onChange={handleChange("panel6")}
                  expanded={panel === 'panel6'}>
                  <AccordionSummary
                      expandIcon={<AddIcon />}
                      aria-controls="panel1a-content"
                      id="panel1a-header"
                      className="accordionHeader"
                  >
                      <Box>
                          <Typography className="accordionTitle">BUDGET</Typography>
                          <Typography className="accordionSubTitle">What is the total budget you’re willing to allocate to this deal?
                              The deal will automically end when this budget is exhausted before the end date.</Typography>
                      </Box>
                  </AccordionSummary>
                  <AccordionDetails className="accordionBody">
                      <Box marginBottom="26px">
                          <Box sx={{ maxWidth: "458px", width: "100%", marginBottom: "9px" }}>
                              <InputField placeholder="Budget"
                                  value={dealSideBarObj.budget}
                                  onChange={(e: any) => {
                                      setDealSideBarObj({
                                          ...dealSideBarObj,
                                          budget: e.target.value,
                                      })
                                  }}
                              />
                          </Box>
                          <Typography sx={{
                              fontFamily: "Bebas",
                              letterSpacing: "0.1em",
                              fontWeight: "400",
                              fontSize: "20px",
                              color: "#000",
                          }}>
                              TOTAL BUDGET
                          </Typography>
                      </Box>
                      <Box display="flex" justifyContent="flex-end">
                          <PrimaryBtn
                              disabled={dealSideBarObj.budget == ""}
                              onClick={() => setPanel("panel7")}
                              buttonWidth="150px" label="NEXT" />
                      </Box>
                  </AccordionDetails>
              </Accordion> */}

        <Accordion
          className="customizeAccordion"
          onChange={handleChange("panel7")}
          expanded={panel === "panel7"}
        >
          <AccordionSummary
            expandIcon={<AddIcon />}
            aria-controls="panel1a-content"
            id="panel1a-header"
            className="accordionHeader"
          >
            <Box>
              <Typography className="accordionTitle">
                CUSTOM TERMS & CONDITIONS
              </Typography>
              <Typography className="accordionSubTitle">
                Are there any non-standard terms & conditions that you would
                like to add to this deal?
              </Typography>
            </Box>
          </AccordionSummary>
          <AccordionDetails className="accordionBody">
            <Box marginBottom="26px">
              <InputArea
                rows={3}
                placeholder="Enter terms & conditions "
                value={deal.terms_and_conditions}
                onChange={(e: any) => {
                  upDealField("terms_and_conditions", e.target.value)
                }}
              />
            </Box>
            <Box display="flex" justifyContent="flex-end">
              <PrimaryBtn
                buttonWidth="150px"
                onClick={() => setPanel("panel8")}
                disabled={DealUtils.isStep6Validated(deal) ? true : false}
                label="NEXT"
              />
            </Box>
          </AccordionDetails>
        </Accordion>

        <Accordion
          className="customizeAccordion"
          onChange={handleChange("panel8")}
          expanded={panel === "panel8"}
        >
          <AccordionSummary
            expandIcon={<AddIcon />}
            aria-controls="panel1a-content"
            id="panel1a-header"
            className="accordionHeader"
          >
            <Box>
              <Typography className="accordionTitle">
                ADDITIONAL DETAILS
              </Typography>
              <Typography className="accordionSubTitle">
                Are there any additional details or notes or this deal that
                you would like to specify?
              </Typography>
            </Box>
          </AccordionSummary>
          <AccordionDetails className="accordionBody">
            <Box marginBottom="26px">
              <InputArea
                rows={3}
                placeholder="This will be an online store"
                value={deal.additional_details}
                onChange={(e: any) => {
                  upDealField("additional_details", e.target.value)
                }}
              />
            </Box>
            <Box display="flex" justifyContent="flex-end">
              <PrimaryBtn
                buttonWidth="150px"
                disabled={DealUtils.isStep7Validated(deal) ? true : false}
                onClick={() => setPanel("panel9")}
                label="NEXT"
              />
            </Box>
          </AccordionDetails>
        </Accordion>
      </Box>
      <Box
        className="rightContent"
        sx={{
          maxWidth: "334px",
          width: "100%",
        }}
      >
        <Box
          className="dealPublish"
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: "56px",
          }}
        >
          <PageHeading label="PUBLISH" />
          <Box marginTop="-18px">
            <CustomSwitch 
              dealType={deal} 
              onSwitchChange={handleOnSwitchChanged}
            />
          </Box>
        </Box>
        <Box
          className="dealPreview"
          sx={{
            width: "100%",
            minHeight: "960px",
            background: "#FFFFFF",
            border: "1px solid #000000",
            borderRadius: "4px",
            padding: "28px",
          }}
        >
          <PreviewPanel
            deal={deal}
            brands={brands}
            categories={categories}
            locations={locations}
            product={[]}
            img={dealImageFile}
          />
        </Box>
      </Box>
    </Box>
  )
}
export default withRouter(CreateDeals)
