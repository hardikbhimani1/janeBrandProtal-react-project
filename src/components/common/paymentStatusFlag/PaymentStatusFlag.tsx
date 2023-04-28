import { Typography } from "@mui/material";
import { Box } from "@mui/system";
import { TransferStatus } from "../../../core/models/TransferDetail";

enum StatusColour {
    FAILED = "#C32033",
    COMPLETED = "#8EBEA1",
    PENDING = "#AFAFAF",
    REATTEMPTING = "#AFAFAF",
}
interface Iprops {
    statusLabel: TransferStatus
}
const PaymentStatusFlag = (props: Iprops) => {
    let status = props.statusLabel;
    const labelValidator = () => {
        return status == TransferStatus.DECLINED || status == TransferStatus.LOW_BALANCE_PENALTY;
    }
    return (
        <>
            {labelValidator() ? <></> :
                <Box className="paymentStatusFlag">
                    <Typography
                        color={StatusColour[status]}
                        border={`1px solid ${StatusColour[status]}`}
                        sx={{
                            fontFamily: "Barlow",
                            fontWeight: "400",
                            fontSize: "12px",
                            textAlign: "left",
                            lineHeight: "14px",
                            borderRadius: "3px",
                            padding: "5px 8px",
                        }}
                    >
                        {props.statusLabel}
                    </Typography>
                </Box>

            }
        </>
    )
}
export default PaymentStatusFlag;