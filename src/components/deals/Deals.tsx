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
import DealBackground from "../../statics/svgs/DealBackground.svg"
import Navigation from "../../Navigation"
import DealService from "../../services/DealService"
import { ApiError } from "../../core/webservice/ApiError"
import DealList from "../../core/models/DealList"
import Deal from "../../core/models/Deal"

interface IProps {
  router: NavigationProps
}

function Deals(props: IProps) {
  const defDealList = new DealList()
  defDealList.initWithDefault()
  const [dealList, setDealList] = useState<DealList>(defDealList)
  const [isDataLoading, setIsDataLoading] = useState(true)

  useEffect(() => {
    fetchDealList(dealList.currentPage)
  }, [])

  const handleOnEditDealTapped = (deal: Deal) => {
    Navigation.toUpdateDeal({ router: props.router, id: Number(deal.id) })
  }

  const handleOnPageChange = (page: number) => {
    fetchDealList(page)
  }

  const handleOnDealStatusUpdated = (deal: Deal) => {
    const newDealList = dealList.updateDealObject(deal)
    setDealList(newDealList)
  }

  const fetchDealList = (page: number) => {
    setIsDataLoading(true)
    DealService.getDealList(dealList, 10, page)
      .then((newDealList: DealList) => {
        setDealList(newDealList)
        setIsDataLoading(false)
        console.log("Deal List =>" + JSON.stringify(newDealList))
      })
      .catch((apiError: ApiError) => {
        setIsDataLoading(false)
      })
  }

  return (
    <Box>
      <Box
        className="pageHeaderBox"
        sx={{ display: "flex", justifyContent: "space-between" }}
      >
        <Box sx={{ display: "flex", alignItems: "baseline" }}>
          <PageHeading label="All DEALS" />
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
            {`${dealList.activeDealsCount} Active, ${dealList.totalItems} Total`}
          </Typography>
        </Box>
        <Box
          sx={{
            width: "200px",
          }}
        >
          <PrimaryBtn
            label="CREATE DEAL"
            endIcon={<AddIcon />}
            onClick={() => Navigation.toCreateDeal(props.router)}
          />
        </Box>
      </Box>
      <Box className="pageContent" sx={{ marginTop: "15px" }}>
        <TableComponenet
          isDataLoading={isDataLoading}
          dealList={dealList}
          onEditDealTapped={handleOnEditDealTapped}
          onPageChange={handleOnPageChange}
          onDealStatusUpdated={handleOnDealStatusUpdated}
          onDealListChanged={(newDealList: DealList) => {
            setDealList(newDealList)
          }}
        />
      </Box>
      {dealList.deals.length == 0 && !isDataLoading && (
        <>
          <Box
            onClick={() => Navigation.toCreateDeal(props.router)}
            sx={{
              display: "flex",
              alignItems: "center",
              marginTop: "40px",
              justifyContent: "center",
              cursor: "pointer",
            }}
          >
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
              onClick={(e: any) => {
                Navigation.toCreateDeal(props.router)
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
                You haven’t created any deals yet, but let’s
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
            sx={{ margin: "93px auto 0px", width: "100%", maxWidth: "383px" }}
          >
            <img src={DealBackground} width="100%" />
          </Box>
        </>
      )}
    </Box>
  )
}

export default withRouter(Deals)
