import { Typography } from "@mui/material";
import Link from '@mui/material/Link';
import { Box } from "@mui/system";
import React, { useEffect, useState } from "react";
import RecentTransferList from "../../../core/models/RecentTransferList";
import DateUtils from "../../../core/utils/DateUtils";
import WalletServices from "../../../services/WalletServices";
import SkeletonLoader, { SkeletonType } from "../../common/skeletonLoader/SkeletonLoader";
import TextUtils from "../../../core/utils/TextUtils";
import { PaginationFilters } from "../../../core/models/Filters";

function RecentTranscation() {

    const [loaderFlag, setLoaderFlag] = useState(false);
    const [loadMoreVisible, setLoadMoreVisible] = useState(false);
    const [paginationFilter, setPaginationFilter] = useState<PaginationFilters>({
        page:0,
        limit:10,
        offset:0
    })

    const defList = new RecentTransferList()
    defList.initWithDefault()
    const [recentTransactionList, setRecentTransactionList] = useState<RecentTransferList>(defList)

    useEffect(() => {
        fetchRecentTransactions()
    }, [paginationFilter]);

    const fetchRecentTransactions = () => {
        if(paginationFilter.offset === 0) {
            setLoaderFlag(true);
        }
        WalletServices.walletTransferHistory(paginationFilter, recentTransactionList)
        .then((resultList: RecentTransferList) => {
            setLoaderFlag(false);
            if (resultList.recentTransfers.length == 0 || resultList.totalItems === resultList.recentTransfers.length) {
                setLoadMoreVisible(false);
            } else {
                setLoadMoreVisible(true);
            }
            setRecentTransactionList(resultList)
        })
        .catch((error: any) => {
            console.log(error);
        });
    }

    var DisplayTransactionList = recentTransactionList.recentTransfers.map((data, index) => {
        return (
            <Box key={index} className="ReTransactionRow" sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "33px",
            }}>
                <Box sx={{ display: "flex", alignItems: "center" }}>
                    <img src={data.displayAvtarLogo()} width="31" height="40" />
                    <Box sx={{ marginLeft: "26px" }}>
                        <Typography
                            sx={{
                                fontFamily: "Barlow",
                                fontWeight: "400",
                                fontSize: "20px",
                                color: "#000",
                                textAlign: "left",
                                lineHeight: "19px,"
                            }}
                        >
                            {data.displayTransactionInfo()}
                        </Typography>
                        <Typography
                            sx={{
                                fontFamily: "Barlow",
                                fontWeight: "400",
                                fontSize: "16px",
                                color: "#4A4A4A",
                                textAlign: "left",
                                lineHeight: "19px,"
                            }}
                        >
                        {DateUtils.toDisplayMMDDYYYYWithSlashAndTime(new Date(data.createdAt))}
                        </Typography>
                    </Box>
                </Box>
                <Typography
                    sx={{
                        fontFamily: "Barlow",
                        fontWeight: "400",
                        fontSize: "22px",
                        color: "#000",
                        textAlign: "left",
                        lineHeight: "19px,"
                    }}
                >
                   {`${data.isOutTransfer ? '-':'+'} ${TextUtils.toDollar(data.totalAmount)}`}
                </Typography>
            </Box>
        )
    });

    const LoadMoreData = () => {
        const nextPage = paginationFilter.page +  1
        const nextOffset = paginationFilter.limit * ((nextPage+1) - 1)
        setPaginationFilter({...paginationFilter, page: nextPage, offset: nextOffset})
    }

    return (
        <Box className="recentTransactions">
            <Typography
                variant="h2"
                sx={{
                    fontFamily: "Bebas",
                    letterSpacing: "0.1em",
                    fontWeight: "400",
                    fontSize: "36px",
                    color: "#000",
                    textAlign: "left",
                    margin: "45px 0",
                }}
            >
                Recent Transactions
            </Typography>
            <Box sx={{ maxHeight: "805px", overflowY: "auto", textAlign: "center", scrollbarWidth: "thin", margin: "0 -20px", padding: "0 20px" }}>
                {!loaderFlag && recentTransactionList.recentTransfers.length != 0 && DisplayTransactionList}
                {!loaderFlag && recentTransactionList.recentTransfers.length == 0 &&
                    <Box>
                        No Recent Transactions.
                    </Box>
                }
                {loaderFlag && <SkeletonLoader varient={SkeletonType.BOX} boxCount={5} height={50}/>}
            </Box>
            {loadMoreVisible && <Link color="inherit"
                onClick={LoadMoreData}
                sx={{
                    fontFamily: "Barlow",
                    fontWeight: "500",
                    fontSize: "22px",
                    color: "#000",
                    lineHeight: "24px",
                    display: "flex",
                    justifyContent: "end",
                    cursor: "pointer",
                }}>
                More
            </Link>}
        </Box>
    )
}
export default RecentTranscation;