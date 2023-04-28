import * as React from "react"
import Dialog from "@mui/material/Dialog"
import DialogActions from "@mui/material/DialogActions"
import DialogTitle from "@mui/material/DialogTitle"
import { InputField } from "../../common/inputfield/InputField"
import { Box, Typography } from "@mui/material"
import UploadLogo from "../UploadLogo"
import LogoUrl from "../LogoUrl"
import { InversBtn } from "../../common/button/InversBtn"
import { PrimaryBtn } from "../../common/button/PrimaryBtn"
import AddIcon from "@mui/icons-material/Add"
import "./NewBrand.scss"
import Brand, { IBrandCreateOrUpdate } from "../../../core/models/Brand"
import TextUtils from "../../../core/utils/TextUtils"
import BrandService from '../../../services/BrandService';
import { ApiError } from '../../../core/webservice/ApiError';
import CommonService from "../../../services/CommonService"
import Loader from "../../common/loader/Loader"
import { showApiErrorMessage, showMessage } from "../../common/customToast/CustomToast"

interface IProps {
  open:boolean
  selectedBrand: Brand
  onCreateBrandTapped():void
  onPopupOpenOrClose(open: boolean):void
  onCreateOrUpdateBrandSuccess():void
}

export default function NewBrand(props : IProps) {
  const [open, setOpen] = React.useState(props.open)
  const [isLoading, setIsLoading] = React.useState(false)
  const [isDataLoading, setIsDataLoading] = React.useState(false)
  const [imgUrl, setImgUrl] = React.useState(null)
  const [logoImageFile, setLogoImageFile] = React.useState(null)
  const defBrand : IBrandCreateOrUpdate = {
    brand_id: undefined,
    brand_title: undefined,
    brand_name: undefined,
    brand_description: undefined,
    brand_logo_file: undefined,
    brand_logo_url: undefined,
    brand_image: undefined,
    is_active: true,
    field_brand_logo: undefined,
    vid: undefined,
    uid: undefined,
    nid: undefined
  }
  const [brand, setBrand] = React.useState<IBrandCreateOrUpdate>(defBrand)
  const[isLogoUploading, setLogoUploading] = React.useState(false)
  const {selectedBrand} = props

  React.useEffect(() => {
    setOpen(props.open)
  },[props.open])

  React.useEffect(() => {
    if(selectedBrand) {
      fetchBrandDetails(selectedBrand.id)
    }
  },[props.selectedBrand])

  const handleClickOpen = () => {
    props.onCreateBrandTapped()
  }

  const handleClose = () => {
    props.onPopupOpenOrClose(false)
    setBrand(defBrand)
  }

  const updateBrandField = (field: string, value: any) => {
    setBrand({ ...brand, [field]: value })
  }

  const updateBrandMultipleFields = (items: any) => {
    setBrand({ ...brand, ...items })
  }

  const isFormValidated = () => {

    console.log(JSON.stringify(brand))
    if(!brand) {
      return false
    }

    if(!brand.brand_title || (TextUtils.isEmpty(brand.brand_title))) {
      console.log('brand_title empty')
      return false
    }

    // if(!brand.brand_description || (TextUtils.isEmpty(brand.brand_description))) {
    //   console.log('brand_description empty')
    //   return false
    // }

    if((!brand.brand_logo_file || !brand.field_brand_logo) && !brand.brand_logo_url) {
      console.log('brand_logo_file empty')
      return false
    }

    return true
  }

  const fetchBrandDetails = (brandID: string) => {
    setIsDataLoading(true)
    BrandService.getBrandDetails(brandID)
    .then((data) => {
      const brandObj = data.getBrand()
      setBrand(brandObj)
      setIsDataLoading(false)
    })
    .catch((apiError: ApiError) => {
      setIsDataLoading(false)
    })
  }

  const handleOnSaveOrUpdate = () => {
    console.log(JSON.stringify(brand))
    setIsLoading(true)
    BrandService.createOrUpdateBrandAPI(brand)
    .then((result) => {
      setIsLoading(false)
      props.onCreateOrUpdateBrandSuccess()
      if(brand.brand_id) {
        showMessage('Brand updated successfully.')
      } else {
        showMessage('Brand created successfully.')
      }
    }).catch((apiError: ApiError) => {
      setIsLoading(false)
      console.log(apiError.message)
      showApiErrorMessage(apiError)
    })
  }

  const uploadLogoCall = (file: any) => {
    setLogoUploading(true)
    CommonService.uploadImage(file)
    .then((fid) => {
      setLogoUploading(false)
      setLogoImageFile(file)
      updateBrandMultipleFields({
        ["brand_logo_file"]: file,
        ["field_brand_logo"]: {und:[{fid:fid}]}
      })
    }).catch((apiError: ApiError) => {
      setLogoUploading(false)
    })
  }

  const handleOnFileReceived = (file: any) => {
    if(!file) return
    uploadLogoCall(file)
  }

  return (
    <Box>
      <PrimaryBtn
        onClick={handleClickOpen}
        style={{
          float: "right",
          top: "0",
          position: "absolute",
          width: "200px",
          right: "50px",
        }}
        label={selectedBrand ? "UPDATE BRAND" : "CREATE BRAND"}
        endIcon={<AddIcon />}
      />

      <Dialog open={open} onClose={handleClose} className="createBrandPopUp">
        <DialogTitle
          style={{
            fontFamily: "Bebas",
            fontStyle: "normal",
            fontWeight: "400",
            fontSize: "34px",
            textAlign: "center",
            letterSpacing: "0.2em",
            color: "#000000",
            padding: "0",
            margin: "30px 0 15px",
          }}
        >
          {selectedBrand ? "Update Brand" : "Create Brand"}
        </DialogTitle>
        {isDataLoading && (
          <Box 
            className="modalBody"
            sx={{
              padding: "0 48px 40px",
              maxHeight: "90vh",
              overflowY: "auto",
              scrollbarWidth: "thin",
              display:"flex",
              justifyContent: "center", 
              alignContent: "center", 
              alignItems: "center"
            }}
          >
            <Loader pshow={true} />
          </Box>
        )}
        {!isDataLoading && <Box
          className="modalBody"
          sx={{
            padding: "0 48px 40px",
            maxHeight: "90vh",
            overflowY: "auto",
            scrollbarWidth: "thin",
          }}
        >
          <Box
            className="inputFields"
            sx={{
              marginBottom: "20px",
              display: "flex",
              flexDirection: "column",
              gap: "15px",
            }}
          >
            <Box>
              <InputField
                placeholder="Enter Brand Name"
                fieldLabel="BRAND NAME"
                value={brand.brand_title}
                onChange={(val: any) => {
                  updateBrandField("brand_title",val)
                }}
              />
            </Box>
            <Box>
              <InputField
                placeholder="This is the description of the Brand"
                fieldLabel="BRAND DESCRIPTION"
                value={brand.brand_description}
                onChange={(val: any) => {
                  updateBrandField("brand_description",val)
                }}
              />
            </Box>
          </Box>
          <Box sx={{ width: "100%", margin: "auto" }}>
            <UploadLogo
              remoteImageUrl={brand.brand_logo_url}
              selectedFile={brand.brand_logo_file}
              isFileUploading={isLogoUploading}
              logoFileFromUrl={logoImageFile}
              onFileRemoved={() => {
                setLogoImageFile(undefined)
                updateBrandMultipleFields({
                  ["brand_logo_file"]: undefined,
                  ["field_brand_logo"]: undefined
                })
              }}
              onFileUploaded={(file: any, fid: string) => {
                updateBrandMultipleFields({
                  ["brand_logo_file"]: file,
                  ["field_brand_logo"]: {und:[{fid:fid}]}
                })
              }}
            />
          </Box>
          <Typography
            sx={{
              fontFamily: "Bebas",
              fontStyle: "normal",
              fontWeight: "400",
              fontSize: "20px",
              lineHeight: "24px",
              display: "flex",
              alignItems: "center",
              textAlign: "center",
              letterSpacing: "0.1em",
              color: "#000000",
              margin: "20px auto !important",
              justifyContent: "space-between",
            }}
          >
            <span
              style={{
                width: "45%",
                height: "1px",
                margin: "2px",
                backgroundColor: "#BABABA",
              }}
            ></span>
            <span>OR</span>
            <span
              style={{
                width: "45%",
                height: "1px",
                backgroundColor: "#BABABA",
                margin: "2px",
              }}
            ></span>
          </Typography>
          <Box
            sx={{
              width: "100%",
              margin: "auto",
              marginBottom: "5px",
              marginTop: "5px",
            }}
          >
            <LogoUrl onFileReceived={handleOnFileReceived} />
          </Box>
          <DialogActions
            style={{
              textAlign: "center",
              display: "flex",
              justifyContent: "center",
              padding: "0",
              marginTop: "50px",
            }}
          >
            <Box
              className="bottomButtonGroup"
              sx={{
                display: "flex",
                width: "100%",
                justifyContent: "space-between",
              }}
            >
              <PrimaryBtn 
                label={selectedBrand ? "UPDATE" : "SAVE"}
                buttonWidth="210px" 
                loading={isLoading}
                disabled={!isFormValidated()}
                onClick={(e: any) => {
                  handleOnSaveOrUpdate()
                }}
              />
              <InversBtn
                label="CANCEL"
                onClick={handleClose}
                buttonWidth="210px"
              />
            </Box>
          </DialogActions>
        </Box>}
      </Dialog>
    </Box>
  )
}
