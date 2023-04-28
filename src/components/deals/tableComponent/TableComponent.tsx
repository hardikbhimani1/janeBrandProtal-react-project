import * as React from "react";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import "../../common/tableComponent.scss";
import CustomSwitch from "../../common/customSwitch/CustomSwitch";
import { Box } from "@mui/system";
import { Button, Typography } from "@mui/material";
import PaginationControlled from "../../common/pagination/Pagination";
import EditRoundedIcon from '@mui/icons-material/EditRounded';
import withRouter from "../../../withRouter";
import DealList from "../../../core/models/DealList";
import Deal from "../../../core/models/Deal";
import { NavigationProps } from "../../../Navigation.types";
import TableSkeletonLoader, { SkeletonType } from "../../common/skeletonLoader/SkeletonLoader";
import DealService from "../../../services/DealService";
import { ApiError } from "../../../core/webservice/ApiError";
import DateUtils from "../../../core/utils/DateUtils";

type TableComponenetProps = {
  router: NavigationProps;
  isDataLoading: boolean
  dealList: DealList;
  onEditDealTapped(deal: Deal): void;
  onPageChange(page: number): void;
  onDealStatusUpdated(deal: Deal): void;
  onDealListChanged(newDealList: DealList): void;
};

function TableComponenet(props: TableComponenetProps) {
  const pageSize = 10;
  const [activeKey, setActiveKey] = React.useState(-1);
  const [activeArrowButton, setActiveArrowButton] = React.useState(false);
  const [isDealStatusUpdating, setIsDealStatusUpdating] = React.useState(false);

  const handleChange = (event: React.ChangeEvent<unknown>, value: number) => {
    props.onPageChange(value - 1);
  };

  const handleOnSwitchChanged = (deal: Deal, checked: boolean) => {
    if (isDealStatusUpdating) return
    props.onDealListChanged(props.dealList.isLoaderActive(deal, true))
    DealService.publishOrUnPublishDeal(deal.getDealRequest())
      .then((updatedDeal) => {
        props.onDealListChanged(props.dealList.isLoaderActive(deal, false))
        props.onDealStatusUpdated(updatedDeal)
      })
      .catch((apiError: ApiError) => {
        props.onDealListChanged(props.dealList.isLoaderActive(deal, false))
      })
  };

  return (
    <TableContainer className="TableFormat">
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>DEAL NAME </TableCell>
            {/* <TableCell>CATEGORY </TableCell>
            <TableCell>PRODUCTS </TableCell>
            <TableCell>LOCATIONS </TableCell> */}
            <TableCell>DISCOUNT </TableCell>
            {/* <TableCell>REMAINING BUDGET</TableCell> */}
            <TableCell>START DATE</TableCell>
            <TableCell>END DATE</TableCell>
            <TableCell>ACTIVE</TableCell>
            {props.dealList.deals.length > 0 && <TableCell>ACTION</TableCell>}
          </TableRow>
        </TableHead>
        {!props.isDataLoading ? (
          <TableBody>
            {props.dealList.deals.length > 0 ? (
              props.dealList.deals.map((deal: Deal, index: number) => {
                return (
                  <>
                    <TableRow>
                      <TableCell>{deal.title}</TableCell>
                      {/* <TableCell>-</TableCell>
                  <TableCell>-</TableCell>
                  <TableCell>-</TableCell> */}
                      <TableCell>{deal.displayDiscount()}</TableCell>
                      {/* <TableCell>-</TableCell> */}
                      <TableCell>{deal.displayDealStartDate()}</TableCell>
                      <TableCell>{deal.displayDealEndDate()}</TableCell>
                      <TableCell className="tableAction">
                        <>
                          <CustomSwitch
                            objFor={deal}
                            onSwitchChange={handleOnSwitchChanged}
                          />

                          {/* {index == activeKey && activeArrowButton ? (
                            <KeyboardArrowUpIcon
                              onClick={() => {
                                setActiveKey(-1);
                                setActiveArrowButton(false);
                              }}
                              sx={{ cursor: "pointer" }}
                            />
                          ) : (
                            <ExpandMoreIcon
                              onClick={() => {
                                setActiveKey(index);
                                setActiveArrowButton(true);
                              }}
                              sx={{ cursor: "pointer" }}
                            />
                          )} */}
                        </>
                      </TableCell>
                      <TableCell><EditRoundedIcon
                        onClick={() => {
                          props.onEditDealTapped(deal);
                        }}
                      /></TableCell>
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
                                props.onEditDealTapped(deal);
                              }}
                            />
                          </Box>
                        </TableCell>
                      </TableRow>
                    )} */}
                  </>
                );
              })
            ) : (
              <TableRow>
                <TableCell>-</TableCell>
                <TableCell>-</TableCell>
                <TableCell>-</TableCell>
                <TableCell>-</TableCell>
                <TableCell>-</TableCell>
                {/* <TableCell>-</TableCell>
            <TableCell>-</TableCell>
            <TableCell>-</TableCell>
            <TableCell>-</TableCell> */}
                {/* <TableCell>-</TableCell> */}
              </TableRow>
            )}
          </TableBody>
        ) : (
          <TableSkeletonLoader tbodyRow={10} height={100} theadColum={6} varient={SkeletonType.TABLE} />
        )}
      </Table>
      {props.dealList.deals.length != 0 && (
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
            {`Showing ${props.dealList.currentPage + 1} of ${props.dealList.totalPagesCount
              }`}
          </Typography>
          <PaginationControlled
            count={props.dealList.totalPagesCount}
            page={props.dealList.currentPage + 1}
            onChange={handleChange}
          />
        </Box>
      )}
    </TableContainer>
  );
}

export default withRouter(TableComponenet);
