import {
  Box,
  Typography,
} from "@mui/material"
import { PrimaryBtn } from "../../common/button/PrimaryBtn"
import PageHeading from "../../common/pageHeading/PageHeading"
import BadgeCoreLayout from "../badgeCoreLayout/BadgeCoreLayout"
import UploadLogo from "../../setup/UploadLogo"
import linkicon from "../../../statics/svgs/linkicon.svg"
import { SimpleBtn } from "../../common/button/SimpleBtn"
import { NavigationProps } from "../../../Navigation.types"
import withRouter from "../../../withRouter"
import { IBadgeCreateOrUpdate } from "../../../core/models/Badge"
import BadgeUtils from "../../../core/utils/BadgeUtils"
import FiberManualRecordIcon from '@mui/icons-material/FiberManualRecord';
import "./createBadge.scss"
import { useState } from "react"
import CommonService from "../../../services/CommonService"
import { ApiError } from "../../../core/webservice/ApiError"
import Navigation from "../../../Navigation"

interface IProps {
  router: NavigationProps
  badge: IBadgeCreateOrUpdate
  onNextTapped(): void
  onPreviousTapped(): void
  onBadgeUpdate(field: string, value: any): void
  onBadgeMultipleFieldUpdate(items: any): void
}

function BadgeImage(props: IProps) {

  const[isLogoUploading, setLogoUploading] = useState(false)

  const isFormValidated = () => {
    const error = BadgeUtils.isStep3Validated(props.badge)
    if(error) {
        return false
    }
    return true
  }

  const uploadLogoCall = (file: any) => {
    setLogoUploading(true)
    CommonService.uploadImage(file)
    .then((fid) => {
      setLogoUploading(false)
      props.onBadgeMultipleFieldUpdate({
        ["badge_logo_file"]: file,
        ["badge_image_fid"]: fid
      })
      // props.onBadgeUpdate("badge_logo_file", file)
    }).catch((apiError: ApiError) => {
      setLogoUploading(false)
    })
  }

  return (
    <BadgeCoreLayout badge={props.badge}>
      <Box sx={{ minHeight: "785px" }}>
        <PageHeading label="NEW BADGE" />
        <Typography
          sx={{
            fontFamily: "Barlow",
            fontWeight: "400",
            letterSpacing: "0.1em",
            fontSize: "20px",
            color: "#4A4A4A",
            fontStyle: "normal",
          }}
        >
          Upload an image of the badge
        </Typography>

        <Box display={"flex"}>
          <Box
            className="badgeImgUpload"
            sx={{
              margin: "54px 0 40px 0",
              width: "301px",
              height: "180px",
            }}
          >
            <UploadLogo
              onlyPNGAllowed={true}
              selectedFile={props.badge.badge_logo_file}
              onFileRemoved={() => {
                props.onBadgeMultipleFieldUpdate({
                  ["badge_logo_file"]: undefined,
                  ["badge_logo"]: undefined,
                  ["badge_image_fid"]: undefined
                })
              }}
              onFileUploaded={(file: any, fid: string) => {
                props.onBadgeMultipleFieldUpdate({
                  ["badge_logo_file"]: file,
                  ["badge_image_fid"]: fid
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
              marginRight: "45px",
              marginLeft: "55px",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            OR
          </Typography>

          <Box sx={{ width: "480px", cursor: "pointer" }} display="flex" onClick={(e:any) => {
            Navigation.toCreateBadgeImage({router:props.router})
          }}>
            <Typography
              sx={{
                fontFamily: "Barlow",
                letterSpacing: "0.1em",
                fontWeight: "400",
                fontSize: "20px",
                color: "#4A4A4A",
                marginRight: "8px",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              Build your own badge with our online tool
            </Typography>
            <img src={linkicon} width="29px" />
          </Box>
        </Box>

        <Box marginTop={"60px"} className="imgGuideLine">
          <Typography
            sx={{
              fontFamily: "Barlow",
              fontWeight: "400",
              letterSpacing: "0.1em",
              fontSize: "20px",
              color: "#4A4A4A",
              fontStyle: "normal",
            }}
          >
            {props.badge.badge_logo_file == null
              ? <><FiberManualRecordIcon  /> Badge images should be transparent PNG format. </>
              : props.badge.badge_logo_file.name}
          </Typography>

          <Typography
            sx={{
              fontFamily: "Barlow",
              fontWeight: "400",
              letterSpacing: "0.1em",
              fontSize: "20px",
              color: "#4A4A4A",
              fontStyle: "normal",
            }}
          >
            {props.badge.badge_logo_file == null
              ?<><FiberManualRecordIcon  /> Should have roughly square proportions.</>
              : "360 x 360 px"}
          </Typography>
          <Typography
            sx={{
              fontFamily: "Barlow",
              fontWeight: "400",
              letterSpacing: "0.1em",
              fontSize: "20px",
              color: "#4A4A4A",
              fontStyle: "normal",
            }}
          >
            {props.badge.badge_logo_file == null
              ? <><FiberManualRecordIcon  /> Should be at least 200 x 200 pixels</>
              : props.badge.badge_logo_file.size}
          </Typography>
        </Box>
      </Box>

      <Box sx={{ display: "flex", marginTop: "25px" }}>
        <SimpleBtn label="PREVIOUS" onClick={() => props.onPreviousTapped()} />
        <Box sx={{ marginLeft: "50px" }}>
          <PrimaryBtn
            disabled={!isFormValidated()}
            label="NEXT"
            onClick={() => {
              props.onNextTapped()
              // handleSubmit
            }}
            buttonWidth="150px"
          />
        </Box>
      </Box>
    </BadgeCoreLayout>
  )
}
export default withRouter(BadgeImage)
