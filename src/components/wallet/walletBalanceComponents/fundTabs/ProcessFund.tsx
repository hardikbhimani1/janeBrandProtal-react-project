import { Typography } from "@mui/material";
import { Box } from "@mui/system";
import { useEffect, useState } from "react";
import './fundTabs.scss';
import loader from "../../../../statics/images/loading-gif.gif";
import withdrawImg from "../../../../statics/svgs/withdraw.svg";
import transferImg from "../../../../statics/svgs/transfer.svg";

function ProcessFund(props: any) {
    const [levelOneProcess, setLevelOneProcess] = useState(true);
    const [levelTwoProcess, setLevelTwoProcess] = useState(false);

    useEffect(() => {
        setTimeout(() => {
            setLevelOneProcess(false);
            setLevelTwoProcess(true);
        }, 2000);
    }, [])

    return (
        <Box className="processingOverlay">
            {levelOneProcess && <Box>
                <Typography sx={{
                    fontFamily: 'Bebas',
                    fontStyle: "normal",
                    fontWeight: "400",
                    fontSize: "40px",
                    textTransform: "uppercase",
                    color: "#000",
                    letterSpacing: " 0.2em",
                    marginBottom: "19px",
                }}>
                    PROCESSING TRANSFER
                </Typography>
                <img width="48" src={loader} />
            </Box>}

            {levelTwoProcess && <Box>
                <Typography sx={{
                    fontFamily: 'Bebas',
                    fontStyle: "normal",
                    fontWeight: "400",
                    fontSize: "40px",
                    textTransform: "uppercase",
                    color: "#000",
                    letterSpacing: " 0.2em",
                    marginBottom: "10px",
                }}>
                    TRANSFER SUCCESSFUL
                </Typography>
                <Typography sx={{
                    fontFamily: 'Barlow',
                    fontStyle: "normal",
                    fontWeight: "400",
                    fontSize: "20px",
                    color: "#000",
                    marginBottom: "26px",
                }}>
                    {props.isWithdrawFund && <>${props.fund}.00 Withdrawn</>}
                    {!props.isWithdrawFund && <>${props.fund}.00 Added</>}
                </Typography>
                {props.isWithdrawFund && <img width="176" src={withdrawImg} />}
                {!props.isWithdrawFund && <img width="176" src={transferImg} />}
            </Box>}
        </Box>
    )
}
export default ProcessFund;