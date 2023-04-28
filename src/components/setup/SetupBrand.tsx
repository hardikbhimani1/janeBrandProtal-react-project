import { IconButton, Typography } from "@mui/material"
import { Box } from "@mui/system"
import { InputField } from "../common/inputfield/InputField"
import UploadLogo from "./UploadLogo"
import RefreshIcon from "@mui/icons-material/Refresh"
import { useEffect, useState } from "react"
import { PrimaryBtn } from "../common/button/PrimaryBtn"
import { InversBtn } from "../common/button/InversBtn"
import DrupalLoginService from "../../services/DrupalLoginService"
import DrupalBrandUser, { IBrandUser } from "../../core/models/DrupalBrandUser"
import { ApiError } from '../../core/webservice/ApiError';
import Loader from "../common/loader/Loader"
import LogoUrl from "./LogoUrl"
import CommonService from "../../services/CommonService"
import WalletServices from '../../services/WalletServices';
import Strings from "../../core/utils/Strings"

interface IProps {
  onUserProfileUpdateSuccess(): void
  onUserProfileUpdateFailed(apiError: ApiError): void
  onCancelTapped(): void
}

function SetupBrand(props: IProps) {
  const [isDataLoading, setIsDataLoading] = useState(true)
  const [brandUser, setBrandUser] = useState<DrupalBrandUser>(undefined)
  const [imgUrl, setImgUrl] = useState(null)
  const [imgUrlData, setImgUrlData] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  const [isLogoUploading, setLogoUploading] = useState(false)
  const [logoImageFile, setLogoImageFile] = useState(null)

  const [user, setUser] = useState<IBrandUser>({
    business_name: undefined,
    phone: undefined,
    country_code: "US",
    email: undefined,
    profile_image_url: undefined,
    profile_image_file: undefined,
    profile_image_fid: undefined,
  })

  useEffect(() => {
    fetchUserProfile()
  }, [])

  const fetchUserProfile = () => {
    setIsDataLoading(true)
    DrupalLoginService.getBrandUserProfile()
      .then((dUser: DrupalBrandUser) => {
        const userObj = dUser.getUser()
        setUser(userObj)
        setBrandUser(dUser)
        setIsDataLoading(false)
      })
      .catch((apiError: ApiError) => {
        setIsDataLoading(false)
      })
  }

  const upUserField = (field: string, value: any) => {
    setUser({ ...user, [field]: value })
  }

  const upUserMultipleFields = (items: any) => {
    setUser({ ...user, ...items })
  }

  const handleOnSaveOrUpdate = () => {
    console.log(JSON.stringify(user))
    if (isLoading) return
    setIsLoading(true)
    DrupalLoginService.updateBrandUserProfile(user)
      .then((result) => {
        WalletServices.updateBusinessNameOrLogoUrl()
        .then((scalaBrandUser) => {
          setIsLoading(false)
          props.onUserProfileUpdateSuccess()
        })
        .catch((apError: ApiError) => {
          setIsLoading(false)
          props.onUserProfileUpdateFailed(apError)
        })
      })
      .catch((apiError: ApiError) => {
        setIsLoading(false)
        console.log(apiError.message)
        props.onUserProfileUpdateFailed(apiError)
      })
  }

  const handleCancelTapped = () => {
    props.onCancelTapped()
  }

  const uploadLogoCall = (file: any) => {
    setLogoUploading(true)
    CommonService.uploadImage(file)
      .then((fid) => {
        setLogoUploading(false)
        setLogoImageFile(file)
        upUserMultipleFields({
          ["profile_image_file"]: file,
          ["profile_image_fid"]: fid,
        })
      })
      .catch((apiError: ApiError) => {
        setLogoUploading(false)
      })
  }

  const handleOnFileReceived = (file: any) => {
    if (!file) return
    uploadLogoCall(file)
  }

  const isFormValidated = () => {
    return true
  }

  if (isDataLoading) {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignContent: "center",
          alignItems: "center",
          textAlign: "center",
          height: "400px",
        }}
      >
        <Loader pshow={true} />
      </Box>
    )
  }

  return (
    <Box>
      <Box className="inputRow" display="flex" gap="72px">
        <Box width="450px">
          <InputField
            placeholder={Strings.SETUP_BRAND_NAME_FIELD_PLACEHOLDER}
            fieldLabel={Strings.SETUP_BRAND_NAME_FIELD}
            value={user.business_name}
            disabled={false}
            onChange={(val: string) => {
              upUserField("business_name", val)
            }}
          />
        </Box>
        <Box width="450px">
          <InputField
            placeholder={Strings.SETUP_BRAND_PHONE_FIELD_PLACEHOLDER}
            fieldLabel={Strings.SETUP_BRAND_PHONE_FIELD}
            value={user.phone}
            disabled={false}
            onChange={(val: string) => {
              upUserField("phone", val)
            }}
          />
        </Box>
        <Box width="450px">
          <InputField
            placeholder={Strings.SETUP_BRAND_EMAIL_FIELD_PLACEHOLDER}
            fieldLabel={Strings.SETUP_BRAND_EMAIL_FIELD}
            value={user.email}
            disabled={true}
            onChange={(val: string) => {
              upUserField("email", val)
            }}
          />
        </Box>
      </Box>

      <Box sx={{ display: "flex", marginTop: "64px" }}>
        <Box className="setupImgUpload" sx={{ width: "301px" }}>
          <UploadLogo
            headingText={Strings.SETUP_BRAND_LOGO_FIELD}
            remoteImageUrl={imgUrlData || user.profile_image_url}
            selectedFile={user.profile_image_file}
            isFileUploading={isLogoUploading}
            logoFileFromUrl={logoImageFile}
            onFileRemoved={() => {
              setLogoImageFile(undefined)
              upUserMultipleFields({
                ["profile_image_file"]: undefined,
                ["profile_image_fid"]: undefined,
              })
            }}
            onFileUploaded={(file: any, fid: string) => {
              upUserMultipleFields({
                ["profile_image_file"]: file,
                ["profile_image_fid"]: fid,
              })
            }}
          />
        </Box>
        <Typography
          sx={{
            fontFamily: "Bebas",
            letterSpacing: "0.1em",
            fontWeight: "400",
            fontSize: "20px",
            color: "#000",
            marginTop: "131px",
            marginRight: "40px",
            marginLeft: "40px",
          }}
        >
          OR
        </Typography>
        <Box
          className="logoURL"
          sx={{ width: "100%", display: "flex", marginTop: "106px" }}
        >
          <Box width="480px">
            <LogoUrl onFileReceived={handleOnFileReceived} />
          </Box>
          {/* <Box width="480px">
            <InputField
              placeholder="Logo URL"
              fieldLabel="Paste the URL to your logo image (PNG, JPG, Webp, SVG)"
              onChange={(e: any) => setImgUrl(e)}
              value={imgUrl}
            />
          </Box>
          <IconButton
            aria-label="delete"
            size="large"
            sx={{ height: "20px" }}
            onClick={() => setImgUrlData(imgUrl)}
          >
            <RefreshIcon fontSize="inherit" />
          </IconButton> */}
        </Box>
      </Box>
      <Box display="flex" justifyContent="flex-end" gap="40px" marginTop="80px">
        <InversBtn
          buttonWidth="170px"
          label="CANCEL"
          onClick={(e: any) => {
            handleCancelTapped()
          }}
        />
        <PrimaryBtn
          buttonWidth="170px"
          loading={isLoading}
          label="SAVE"
          disabled={!isFormValidated()}
          onClick={(e: any) => {
            handleOnSaveOrUpdate()
          }}
        />
      </Box>
    </Box>
  )
}
export default SetupBrand
