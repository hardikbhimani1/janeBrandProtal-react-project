import { Box, IconButton, Stack, Typography } from "@mui/material"
import { InputField } from "../common/inputfield/InputField"
import RefreshIcon from "@mui/icons-material/Refresh"
import { useState } from "react"
import Loader from "../common/loader/Loader"
import { ApiError } from "../../core/webservice/ApiError"

interface IProps {
  onFileReceived(file: any): void
}

const LogoUrl = (props: IProps) => {
  const [logoUrl, setLogoUrl] = useState(undefined)
  const [isImageFetching, setIsImageFetching] = useState(false)

  const handleChange = (val: any) => {
    setLogoUrl(val)
  }

  const getUrlExtension = (url: string) => {
    return url.split(/[#?]/)[0].split(".").pop().trim()
  }

  const onImageFetch = async (imgUrl: string) => {
    
    var imgExt = getUrlExtension(imgUrl)
    const allowedExtensions = ['jpeg','jpg','JPG','JPEG','WEBP','webp','svg','png','PNG']
    if (!imgExt || (imgExt && !allowedExtensions.includes(imgExt))) {
      return Promise.reject(new ApiError(400, 'Invalid file extensions'))
    } else {
      try {
        const response = await fetch(imgUrl)
        console.log(response)
        if(response.status === 200) {
          const blob = await response.blob()
          const file = new File([blob], "myImage." + imgExt, {
            type: blob.type,
          })
          setLogoUrl('')
          if(file) {
            return Promise.resolve(file)
          } else {
            return Promise.reject(new ApiError(500, 'Unable to fetch the image'))
          }
        } else {
          setLogoUrl('')
          return Promise.reject(new ApiError(500, 'Unable to fetch the image'))
        }
      } catch (error: any) {
        // TypeError: Failed to fetch
        setLogoUrl('')
        console.log('There was an error', error);
        return Promise.reject(new ApiError(500, error))
      }
    }    
  }

  const handleOnRefreshTapped = (e: any) => {
    setIsImageFetching(true)
    onImageFetch(logoUrl)
      .then((file:any) => {
        setIsImageFetching(false)
        props.onFileReceived(file)
      })
      .catch((apiError: ApiError) => {
        setIsImageFetching(false)
      })
  }

  return (
    <Box
      className="logoURL"
      sx={{ width: "100%", display: "flex", alignItems: "flex-start" }}
    >
      <Box width="calc(100% - 52px)">
        <InputField
          placeholder="Logo URL"
          value={logoUrl}
          onChange={handleChange}
          fieldLabel="Paste the URL to your logo image (PNG, JPG, Webp, SVG)"
        />
      </Box>
      {isImageFetching && <Loader pshow={true} />}
      {!isImageFetching && <IconButton
        aria-label="delete"
        size="large"
        sx={{ right: "-8px", position: "relative" }}
        onClick={(e: any) => {
          handleOnRefreshTapped(e)
        }}
        disabled={(logoUrl && logoUrl.length > 0) ? false : true}
      >
        <RefreshIcon fontSize="inherit" />
      </IconButton>}
    </Box>
  )
}

export default LogoUrl
