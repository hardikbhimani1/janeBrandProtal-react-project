import * as React from 'react';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import "../../common/tableComponent.scss";
import CustomSwitch from '../../common/customSwitch/CustomSwitch';
import { Box } from '@mui/system';
import { Button, Typography } from '@mui/material';
import PaginationControlled from '../../common/pagination/Pagination';
import EditRoundedIcon from '@mui/icons-material/EditRounded';
import { InversSmallBtn } from '../../common/button/InversSmallBtn';
import withRouter from '../../../withRouter';
import Navigation from '../../../Navigation';
import BrandList from '../../../core/models/BrandList';
import { NavigationProps } from '../../../Navigation.types';
import Brand from '../../../core/models/Brand';
import BrandService from '../../../services/BrandService';
import { ApiError } from '../../../core/webservice/ApiError';
import TableSkeletonLoader,{ SkeletonType } from '../../common/skeletonLoader/SkeletonLoader';

type TableComponenetProps = {
  router: NavigationProps
  brandList: BrandList;
  isDataLoading: boolean
  onEditBrandTapped(brand: Brand): void;
  onPageChange(page: number): void;
  onBrandStatusUpdated(brand: Brand): void;
  onBrandListChanged(newBrandList: BrandList): void;
}

function TableComponenet(props: TableComponenetProps) {
  const pageSize = 10
  const [activeKey, setActiveKey] = React.useState(-1);
  const [activeArrowButton, setActiveArrowButton] = React.useState(false);
  const [isBrandStatusUpdating, setIsBrandStatusUpdating] = React.useState(false)

  const handleChange = (event: React.ChangeEvent<unknown>, value: number) => {
    props.onPageChange(value - 1)
  };

  const handleOnSwitchChanged = (brand: Brand, checked: boolean) => {
    if (isBrandStatusUpdating) return
    props.onBrandListChanged(props.brandList.isLoaderActive(brand, true))
    BrandService.publishOrUnPublishBrand(brand.getBrand())
      .then((updatedBrand) => {
        props.onBrandListChanged(props.brandList.isLoaderActive(brand, false))
        props.onBrandStatusUpdated(updatedBrand)
      })
      .catch((apiError: ApiError) => {
        props.onBrandListChanged(props.brandList.isLoaderActive(brand, false))
      })
  }

  return (
    <TableContainer className="TableFormat">
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>BRAND NAME </TableCell>
            <TableCell>BRAND DESCRIPTION </TableCell>
            <TableCell>ACTIVE</TableCell>
            {props.brandList.brands.length > 0 && <TableCell>ACTION</TableCell>}
          </TableRow>
        </TableHead>
        {!props.isDataLoading ? (
        <TableBody>{props.brandList.brands.length > 0 ?
          props.brandList.brands.map((brand: Brand, index: number) => {
            return (
              <>
                <TableRow >
                  <TableCell>{brand.name}</TableCell>
                  <TableCell>{brand.description}</TableCell>
                  <TableCell className='tableAction'>
                    <CustomSwitch objFor={brand} onSwitchChange={handleOnSwitchChanged}
                    />
                    {/* {index == activeKey && activeArrowButton ?
                      <KeyboardArrowUpIcon onClick={() => {
                        setActiveKey(-1)
                        setActiveArrowButton(false)
                      }}
                        sx={{ cursor: "pointer" }}
                      />
                      : <ExpandMoreIcon onClick={() => {
                        setActiveKey(index)
                        setActiveArrowButton(true)
                      }}
                        sx={{ cursor: "pointer" }}
                      />
                    } */}
                  </TableCell>
                  <TableCell>
                  <EditRoundedIcon onClick={() => {
                          props.onEditBrandTapped(brand)
                        }} />
                  </TableCell>
                </TableRow>
                {/* {index == activeKey &&
                  <TableRow className='dealEditRow'>
                    <TableCell colSpan={10} sx={{
                      textAlign: "left !important",
                    }}>
                      <Box className="dealEditAction">
                        <InversSmallBtn buttonWidth="102px" label="Edit" onClick={() => {
                          props.onEditBrandTapped(brand)
                        }} />
                      </Box>
                    </TableCell>
                  </TableRow>} */}
              </>
            )
          }) :
          <TableRow >
            <TableCell>-</TableCell>
            <TableCell>-</TableCell>
            <TableCell>-</TableCell>
          </TableRow>
        }
        </TableBody>):
       <TableSkeletonLoader tbodyRow={10} height={100} theadColum={4} varient={SkeletonType.TABLE} />}
      </Table>
      {props.brandList.brands.length != 0 && <Box sx={{ display: "flex", justifyContent: "flex-end", marginTop: "52px" }}>
        <Typography sx={{ marginRight: "18px", display: "flex", justifyContent: "center", alignItems: "center" }}>
          {`Showing ${props.brandList.currentPage + 1} of ${props.brandList.totalPagesCount}`}
        </Typography>
        <PaginationControlled count={props.brandList.totalPagesCount} page={props.brandList.currentPage + 1} onChange={handleChange} />
      </Box>}
    </TableContainer>
  );
}

export default withRouter(TableComponenet);