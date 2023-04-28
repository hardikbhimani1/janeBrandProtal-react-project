import { Typography } from "@mui/material";
import { Box } from "@mui/system";
import WalletUserManager from "../../../core/utils/WalletUserManager";
import SkeletonLoader, { SkeletonType } from "../../common/skeletonLoader/SkeletonLoader";
import FundTranfer from "./FundTranfer";
import TextUtils from "../../../core/utils/TextUtils";

function TopContent(props: any) {

    const ClickAdd = () => {
        props.setAddfund(true);
        props.setWithdraw(false);
    }
    const ClickWithdraw = () => {
        props.setWithdraw(true);
        props.setAddfund(false);
    }

    return (
        <Box className="topRow" sx={{ marginTop: "36px", display: "flex", alignItems: "center" }}>
            { WalletUserManager.shared().walletUser ? <Typography
                variant="h2"
                sx={{
                    fontFamily: "Barlow",
                    fontWeight: "400",
                    fontSize: "46px",
                    color: "#000",
                    letterSpacing: "0.1em",
                    textAlign: "center",
                    background: "#FFFFFF",
                    border: "1px solid #E2E1E1",
                    borderRadius: "10px",
                    maxWidth: "721px",
                    width: "100%",
                    padding: "38px 15px"
                }}
            >
                {TextUtils.toDollar(WalletUserManager.shared().walletUser.getBalanceToken)}
            </Typography> :
                <SkeletonLoader varient={SkeletonType.BOX} boxCount={1} height={200} />
            }

            {WalletUserManager.shared().walletUser.getIsVirtualWalletUser &&
                <Typography
                    sx={{
                        fontFamily: "Bebas",
                        fontWeight: "400",
                        fontSize: "20px",
                        color: "#000",
                        letterSpacing: "0.17em",
                        textAlign: "center",
                        background: "#FBFBFB",
                        border: "0.6875px solid rgba(0, 0, 0, 0.98)",
                        borderRadius: "4px",
                        maxWidth: "365px",
                        width: "100%",
                        padding: "14px 16px",
                        marginLeft: "52px",
                        cursor: "pointer",
                    }}
                >
                    <FundTranfer >
                        REQUEST MANUAL FUNDS TRANSFER
                    </FundTranfer>
                </Typography>

            }
            {!WalletUserManager.shared().walletUser.getIsVirtualWalletUser &&
                <>
                    <Typography
                        onClick={ClickAdd}
                        sx={{
                            fontFamily: "Bebas",
                            fontWeight: "400",
                            fontSize: "20px",
                            color: "#000",
                            letterSpacing: "0.1em",
                            textAlign: "center",
                            background: "#FBFBFB",
                            border: "0.6875px solid rgba(0, 0, 0, 0.98)",
                            borderRadius: "4px",
                            maxWidth: "165px",
                            width: "100%",
                            padding: "5px 10px 7px",
                            marginLeft: "52px",
                            marginRight: "30px",
                            cursor: "pointer",
                            whiteSpace:"nowrap"
                        }}
                    >
                        <Box sx={{ fontSize: "36px", display: "block", lineHeight: "26px" }}>+</Box>
                        ADD FUNDS
                    </Typography>
                    <Typography
                        onClick={ClickWithdraw}
                        sx={{
                            fontFamily: "Bebas",
                            fontWeight: "400",
                            fontSize: "20px",
                            color: "#000",
                            letterSpacing: "0.1em",
                            textAlign: "center",
                            background: "#FBFBFB",
                            border: "0.6875px solid rgba(0, 0, 0, 0.98)",
                            borderRadius: "4px",
                            maxWidth: "165px",
                            width: "100%",
                            padding: "5px 10px 7px",
                            cursor: "pointer",
                            whiteSpace:"nowrap"
                        }}
                    >
                        <Box sx={{ fontSize: "36px", display: "block", lineHeight: "26px" }}>-</Box>
                        WITHDRAW
                    </Typography>
                </>}
        </Box>
    )
}
export default TopContent;