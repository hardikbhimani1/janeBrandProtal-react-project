import { Typography } from "@mui/material";
import { Box } from "@mui/system";
import { useEffect, useState } from "react";
import QRCode from "react-qr-code";
import Loader from "../../common/loader/Loader";
import WalletServices from "../../../services/WalletServices";
import { ApiError } from "../../../core/webservice/ApiError";
import WalletUserManager from '../../../core/utils/WalletUserManager';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';

import { InversBtn } from "../../common/button/InversBtn";
function QrCode() {
    const [isLoading, setIsLoading] = useState(true);
    const [btnLoader, setBtnLoader] = useState(false);

    useEffect(() => {
        setIsLoading(true);
        WalletServices.checkAndCreateQr()
            .then((qrCode) => {
                setIsLoading(false);
            })
            .catch((apiError: ApiError) => {
                setIsLoading(false);
            })
    }, []);

    return (
        <Box className="qrCodeBlock" sx={{ marginTop: "45px" }}>
            <Typography
                variant="h2"
                sx={{
                    fontFamily: "Bebas",
                    letterSpacing: "0.1em",
                    fontWeight: "400",
                    fontSize: "36px",
                    color: "#000",
                    textAlign: "center",
                    marginBottom: "20px",
                }}
            >
                MY QR CODE
            </Typography>
            <Box sx={{
                background: "#fff",
                width: "100%",
                padding: "41px",
                borderRadius: "4px",
                border: "1px solid #E2E1E1",
                justifyContent: "center",
                textAlign: "center"
            }}
            >
                {!isLoading && WalletUserManager.shared().qrCode &&
                    <>
                        <QRCode
                            size={148}
                            style={{ height: "148px", maxWidth: "100%", width: "148px" }}
                            value={WalletUserManager.shared().qrCode}
                            viewBox={`0 0 148 148`}
                        />
                        <Typography sx={{
                            fontFamily: "Barlow",
                            fontWeight: "400",
                            fontSize: "18px",
                            color: "#00000",
                            letterSpacing: "0.1em",
                            marginTop: "15px",
                            marginBottom: "30px"
                        }}>
                            {WalletUserManager.shared().qrCode}
                        </Typography>
                        <InversBtn
                            startIcon={!btnLoader ? <ArrowDownwardIcon /> : ""}
                            label="DOWNLOAD"
                            onClick={() => {
                                setBtnLoader(true)
                                setTimeout(() => {
                                    setBtnLoader(false);
                                }, 2000)
                            }}
                            buttonWidth="100%"
                            loading={btnLoader}
                        />
                    </>
                }
                {isLoading && <Loader pshow={true} />}
            </Box>
        </Box>
    )
}
export default QrCode;