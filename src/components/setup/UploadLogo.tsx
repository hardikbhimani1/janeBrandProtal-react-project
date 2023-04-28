import React, { useEffect, useState } from "react"
import { Box, Typography } from "@mui/material"
import "./UploadLogo.scss"
import CancelIcon from "@mui/icons-material/Cancel"
import uploadText from "../../statics/svgs/uploadText.svg"
import CommonService from "../../services/CommonService"
import { ApiError } from '../../core/webservice/ApiError';
import Loader, { VarientSizes } from "../common/loader/Loader"
import GeneralUtils from "../../core/utils/GeneralUtils"
interface IProps {
  headingText?: string
  selectedFile?: any
  displayUploadLogoText?: boolean
  isEditable?: boolean
  remoteImageUrl?: string
  isFileUploading?: boolean
  logoFileFromUrl?: any
  onlyPNGAllowed?:boolean
  onFileSelected?(file: any): void
  onFileRemoved?(): void
  onFileUploaded(file: any, fid: string): void
  onFileDimensionsReceived?(width:number, height:number): void
  onFileError?(error: ApiError): void
}

function UploadLogo(props: IProps) {
  const {
    headingText = undefined,
    selectedFile = undefined,
    displayUploadLogoText = true,
    isEditable = true,
    remoteImageUrl = undefined,
    isFileUploading = false,
    logoFileFromUrl = undefined,
    onlyPNGAllowed = false,
    onFileSelected = undefined,
    onFileRemoved = undefined
  } = props

  const [profileImg, setProfileImg] = useState<string | ArrayBuffer>(uploadText)
  const [displayDeleteIcon, setDisplayDeleteIcon] = useState(true)
  const [sRemoteImageUrl, setRemoteImageUrl] = useState(remoteImageUrl)
  const [sIsEditable, setSIsEditable] = useState(isEditable)
  const [isUploading, setIsUploading] = useState(isFileUploading)
  const [imgError,setImageError] = useState(undefined)

  const acceptFileTypes = onlyPNGAllowed ? 'image/png' : "image/jpeg,image/jpeg2000,image/png,image/gif"
  
  useEffect(() => {
    if (!sIsEditable) {
      setDisplayDeleteIcon(false)
    } else if (selectedFile || sRemoteImageUrl) {
      setDisplayDeleteIcon(true)
    } else if (!selectedFile && !sRemoteImageUrl) {
      setDisplayDeleteIcon(false)
    }
  }, [])

  useEffect(() => {
    if (!sIsEditable) {
      setDisplayDeleteIcon(false)
    } else if (selectedFile || sRemoteImageUrl) {
      setDisplayDeleteIcon(true)
    } else if (!selectedFile && !sRemoteImageUrl) {
      setDisplayDeleteIcon(false)
    }
  }, [selectedFile])

  useEffect(() => {
    setRemoteImageUrl(remoteImageUrl)
  }, [remoteImageUrl])

  useEffect(() => {
    setIsUploading(isFileUploading)
  }, [isFileUploading])

  const imageHandler = (e: any) => {
    setImageError(undefined)
    const reader = new FileReader()
    reader.onload = () => {
      if (reader.readyState === 2) {
        setProfileImg(reader.result)
        setDisplayDeleteIcon(true)
      }
    }
    const sFile = e.target.files[0]
    // extension validation //
    const isFileNotValid = GeneralUtils.checkImageValid(sFile ? sFile.name : '')
    if(isFileNotValid) {
      // setImageError(isFileNotValid.message)
      if(props.onFileError) {
        props.onFileError(isFileNotValid)
      }
      return
    }
    uploadLogoCall(sFile)
    if(onFileSelected) {
      onFileSelected(sFile)
    }
    reader.readAsDataURL(sFile)
  }

  const deleteImage = (e: any): void => {
    setProfileImg(uploadText)
    setDisplayDeleteIcon(false)
    setRemoteImageUrl(undefined)
    if(onFileRemoved) {
      onFileRemoved()
    }
  }

  const getSrcOfImage = () => {
    if(logoFileFromUrl) {
      return URL.createObjectURL(logoFileFromUrl)
    }
    if (sRemoteImageUrl) {
      return sRemoteImageUrl
    }
    if (!selectedFile) {
      return profileImg
    } else {
      return URL.createObjectURL(selectedFile)
    }
  }

  const uploadLogoCall = (file: any) => {
    setIsUploading(true)
    CommonService.uploadImage(file)
    .then((fid) => {
      setIsUploading(false)
      props.onFileUploaded(file,fid)
    }).catch((apiError: ApiError) => {
      setIsUploading(false)
    })
  }

  const renderImageUploading = () => {
    return(
      <Box className="uploadLogo_main">
        <Box className={displayDeleteIcon ? "img-holder-active" : "img-holder"}>
          <Box sx={{ display: "flex", height:"70px", justifyContent: "center", alignContent: "center", alignItems: "center" ,textAlign:"center"}}>
            <Loader pshow={true} varient={VarientSizes.MEDIUM}/>
          </Box>
        </Box>
      </Box>
    )
  }

  const renderImageUploadBox = () => {
    console.log('isUploading :'+isUploading)
    if(isUploading) {
      return renderImageUploading()
    }
    return(
      <Box className="uploadLogo_main">
        <Box className={displayDeleteIcon ? "img-holder-active" : "img-holder"}>
          {displayDeleteIcon && (
            <CancelIcon className="deleteIcon" onClick={deleteImage} />
          )}
          <img
            src={getSrcOfImage() as string}
            alt="logo"
            id="img"
            className="img"
            onLoad={(el:any) => {
              if(props.onFileDimensionsReceived) {
                props.onFileDimensionsReceived(el.target.naturalWidth,el.target.naturalHeight)
              }
            }}
          />
        </Box>
        <input
          type="file"
          accept={acceptFileTypes}
          name="image-upload"
          id="input"
          disabled={!isEditable}
          onChange={imageHandler}
        />
        {displayUploadLogoText && (
          <Box className="label">
            <label className="image-upload" htmlFor="input">
              <u>Upload LOGO</u>
            </label>
          </Box>
        )}
        {imgError && (
          <Box className="error-label">
            <Typography
              variant="h4"
              className="errorMsg"
            >
              {imgError}
            </Typography>
          </Box>
        )}
      </Box>
    )
  }

  return (
    <Box>
      {headingText && (
        <Typography
          className="uploadBtnTitle"
          sx={{
            fontFamily: "Barlow",
            letterSpacing: "0.1em",
            fontWeight: "400",
            fontSize: "22px",
            color: "#000",
            marginBottom: "43px",
          }}
        >
          {headingText}
        </Typography>
      )}
      {renderImageUploadBox()}
    </Box>
  )
}

export default UploadLogo
