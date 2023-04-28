import { Box, Typography } from "@mui/material"
import React, { useState, useEffect } from "react"
import { NavigationProps } from "../../Navigation.types"
import AddIcon from "@mui/icons-material/Add"
import withRouter from "../../withRouter"
import { PrimaryBtn } from "../common/button/PrimaryBtn"
import CoreLayout from "../common/coreLayout/CoreLayout"
import PageHeading from "../common/pageHeading/PageHeading"
import TableComponenet from "./tableComponent/TableComponent"
import linkicon from "../../statics/svgs/linkicon.svg"
import BadgesBackground from "../../statics/svgs/BadgesBackground.svg"
import NewBadge from "./createBadges/NewBadge"
import BadgeDataPreview from "./createBadges/BadgeDataPreview"
import BadgeList from "../../core/models/BadgeList"
import Badge from "../../core/models/Badge"
import BadgeService from "../../services/BadgeService"
import { ApiError } from "../../core/webservice/ApiError"
import Navigation from '../../Navigation';
interface IProps {
  router: NavigationProps
}
function Badges(props: IProps) {

  const [isDataLoading, setIsDataLoading] = useState(true)

  const defBadgeList = new BadgeList()
  defBadgeList.initWithDefault()
  const [badgeList, setBadgeList] = useState<BadgeList>(defBadgeList)

  const [createBadge, setCreateBadge] = useState(false)
  const [editBadge, setEditBadge] = useState(false)
  const [objToBeEdited, setObjToBeEdited] = useState({})

  useEffect(() => {
    fetchBadgeList(badgeList.currentPage)
  }, [])

  const handleOnAddNewBadgeTapped = () => {
    Navigation.toNewBadge({ router: props.router, stepId: 1 })
  }

  const handleOnEditBadgeTapped = (badge: Badge) => {
    Navigation.toEditBadge({ router: props.router, id: Number(badge.id), stepId: 7 })
  }

  const handleOnPageChange = (page: number) => {
    fetchBadgeList(page)
  }

  const handleOnBadgeStatusUpdated = (badge: Badge) => {
    const newBadgeList = badgeList.updateBadgeObject(badge)
    setBadgeList(newBadgeList)
  }

  const fetchBadgeList = (page: number) => {
    setIsDataLoading(true)
    BadgeService.getBadgeList(10, page)
      .then((resultBadgeList: BadgeList) => {
        setBadgeList(resultBadgeList)
        setIsDataLoading(false)
        console.log("Badge List =>" + JSON.stringify(resultBadgeList))
      })
      .catch((apiError: ApiError) => {
        setIsDataLoading(false)
      })
  }

  return (
    <>
      <Box
        className="pageHeaderBox"
        sx={{ display: "flex", justifyContent: "space-between" }}
      >
        <Box sx={{ display: "flex", alignItems: "baseline" }}>
          <PageHeading label="All BADGES" />
          <Typography
            sx={{
              fontFamily: "Bebas",
              letterSpacing: "0.1em",
              marginLeft: "15px",
              fontWeight: "400",
              fontSize: "24px",
              color: "#B8B8B8",
              textAlign: "left",
              marginBottom: "15px",
            }}
          >
            {`${badgeList.activeBadgesCount} Active, ${badgeList.totalItems} Total`}
          </Typography>
        </Box>
        <Box
          sx={{
            width: "200px",
          }}
        >
          <PrimaryBtn
            label="CREATE BADGE"
            endIcon={<AddIcon />}
            onClick={() => { handleOnAddNewBadgeTapped() }}
          />
        </Box>
      </Box>
      <Box className="pageContent" sx={{ marginTop: "15px" }}>
        <TableComponenet
          router={props.router}
          isDataLoading={isDataLoading}
          badgeList={badgeList}
          onEditBadgeTapped={handleOnEditBadgeTapped}
          onPageChange={handleOnPageChange}
          onBadgeStatusUpdated={handleOnBadgeStatusUpdated}
          onBadgeListChanged={(newBadgeList: BadgeList) => setBadgeList(newBadgeList)}
        />
      </Box>
      {badgeList.badges.length == 0 && !isDataLoading && (
        <>
          <Box
            onClick={() => { handleOnAddNewBadgeTapped() }}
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
                Navigation.toNewBadge({ router: props.router })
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
                You haven’t created any badges yet, but let’s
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
            sx={{
              margin: "93px auto 0px",
              width: "100%",
              maxWidth: "383px",
            }}
          >
            <img src={BadgesBackground} width="100%" />
          </Box>
        </>
      )}
    </>
  )
}

export default withRouter(Badges)
