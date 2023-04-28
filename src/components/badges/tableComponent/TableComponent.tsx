import * as React from "react"
import Table from "@mui/material/Table"
import TableBody from "@mui/material/TableBody"
import TableCell from "@mui/material/TableCell"
import TableContainer from "@mui/material/TableContainer"
import TableHead from "@mui/material/TableHead"
import TableRow from "@mui/material/TableRow"
import "../../common/tableComponent.scss";
import { Box, Typography } from "@mui/material"
import PaginationControlled from "../../common/pagination/Pagination"
import CustomSwitch from "../../common/customSwitch/CustomSwitch"
import EditRoundedIcon from '@mui/icons-material/EditRounded';
import { InversSmallBtn } from "../../common/button/InversSmallBtn"
import { NavigationProps } from "../../../Navigation.types"
import BadgeList from "../../../core/models/BadgeList"
import Badge from "../../../core/models/Badge"
import TableSkeletonLoader, { SkeletonType } from "../../common/skeletonLoader/SkeletonLoader"
import BadgeService from '../../../services/BadgeService';
import { ApiError } from "../../../core/webservice/ApiError"
import DateUtils from "../../../core/utils/DateUtils"

type ITableComponenetProps = {
  router: NavigationProps
  isDataLoading: boolean
  badgeList: BadgeList
  onEditBadgeTapped(badge: Badge): void
  onPageChange(page: number): void
  onBadgeStatusUpdated(badge: Badge): void;
  onBadgeListChanged(newBadgeList: BadgeList): void;
}

export default function TableComponenet(props: ITableComponenetProps) {
  const [activeKey, setActiveKey] = React.useState(-1)
  const [activeArrowButton, setActiveArrowButton] = React.useState(false)
  const [isBadgeStatusUpdating, setIsBadgeStatusUpdating] = React.useState(false)

  const handleChange = (event: React.ChangeEvent<unknown>, value: number) => {
    props.onPageChange(value - 1)
  }

  const handleOnSwitchChanged = (badge: Badge, checked: boolean) => {
    if (isBadgeStatusUpdating) return
    props.onBadgeListChanged(props.badgeList.isLoaderActive(badge, true))
    BadgeService.publishOrUnPublishBadge(badge.getBadge())
      .then((updatedBadge) => {
        props.onBadgeListChanged(props.badgeList.isLoaderActive(badge, false))
        props.onBadgeStatusUpdated(updatedBadge)
      })
      .catch((apiError: ApiError) => {
        props.onBadgeListChanged(props.badgeList.isLoaderActive(badge, false))
      })
  }

  return (
    <TableContainer className="TableFormat">
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>BADGE NAME</TableCell>
            <TableCell>BADGE FOR</TableCell>
            <TableCell>BADGE TRIGGER</TableCell>
            <TableCell>BADGE BENEFIT</TableCell>
            <TableCell>START DATE</TableCell>
            <TableCell>END DATE</TableCell>
            <TableCell>ACTIVE</TableCell>
            {props.badgeList.badges.length > 0 && <TableCell>ACTION</TableCell>}
          </TableRow>
        </TableHead>
        {
          !props.isDataLoading ? (
            <TableBody>
              {props.badgeList.badges.length > 0 ? (
                props.badgeList.badges.map((badge: Badge, index: number) => {
                  return (
                    <>
                      <TableRow>
                        <TableCell>{badge.title}</TableCell>
                        <TableCell>{badge.badgeFor}</TableCell>
                        <TableCell>
                          {badge.event ? badge.event.name : "Not available"}
                        </TableCell>
                        <TableCell>{badge.benefitType}</TableCell>
                        <TableCell>{badge.displayBadgeValidityStartDate()}</TableCell>
                        <TableCell>{badge.displayBadgeValidityEndDate()}</TableCell>
                        <TableCell className="tableAction">
                          <>
                            <CustomSwitch
                              objFor={badge}
                              onSwitchChange={handleOnSwitchChanged}
                            />
                            {/* {index == activeKey && activeArrowButton ? (
                              <KeyboardArrowUpIcon
                                onClick={() => {
                                  setActiveKey(-1)
                                  setActiveArrowButton(false)
                                }}
                                sx={{ cursor: "pointer" }}
                              />
                            ) : (
                              <ExpandMoreIcon
                                onClick={() => {
                                  setActiveKey(index)
                                  setActiveArrowButton(true)
                                }}
                                sx={{ cursor: "pointer" }}
                              />
                            )} */}

                          </>
                        </TableCell>
                        <TableCell>
                          <EditRoundedIcon
                            onClick={() => {
                              props.onEditBadgeTapped(badge)
                            }}
                          />
                        </TableCell>
                        {/*  */}
                      </TableRow>
                      {/* {index == activeKey && (
                        <TableRow className="dealEditRow">
                          <TableCell
                            colSpan={10}
                            sx={{
                              textAlign: "left !important",
                            }}
                          >
                            <Box className="dealEditAction">
                              <InversSmallBtn
                                buttonWidth="102px"
                                label="Edit"
                                onClick={() => {
                                  props.onEditBadgeTapped(badge)
                                }}
                              />
                            </Box>
                          </TableCell>
                        </TableRow>
                      )} */}
                    </>
                  )
                })
              ) : (
                <TableRow>
                  <TableCell>-</TableCell>
                  <TableCell>-</TableCell>
                  <TableCell>-</TableCell>
                  <TableCell>-</TableCell>
                  <TableCell>-</TableCell>
                  <TableCell>-</TableCell>
                  <TableCell>-</TableCell>
                  {/* <TableCell>-</TableCell> */}
                </TableRow>
              )}
            </TableBody>
          ) : (
            <TableSkeletonLoader tbodyRow={10} height={100} theadColum={8} varient={SkeletonType.TABLE} />
          )
        }
      </Table>
      {props.badgeList.badges.length != 0 && (
        <Box
          sx={{
            display: "flex",
            justifyContent: "flex-end",
            marginTop: "52px",
          }}
        >
          <Typography
            sx={{
              marginRight: "18px",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            {`Showing ${props.badgeList.currentPage + 1} of ${props.badgeList.totalPagesCount
              }`}
          </Typography>
          <PaginationControlled
            count={props.badgeList.totalPagesCount}
            page={props.badgeList.currentPage + 1}
            onChange={handleChange}
          />
        </Box>
      )}
    </TableContainer>
  )
}
