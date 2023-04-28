import { Box, Typography } from "@mui/material";
import React from "react";
import linkicon from "../../statics/svgs/linkicon.svg";
import BackgroundLogo from "../../statics/svgs/BackgroundLogo.svg";
import PageHeading from "../common/pageHeading/PageHeading";

interface IProps {
  setCreateWallet: React.Dispatch<React.SetStateAction<boolean>>;
  setWalletSetup: React.Dispatch<React.SetStateAction<boolean>>;
}
function CreateYourWallet(props: IProps) {

  return (
    <Box>
      <PageHeading label="WALLET FUNDS" />
      <Box
        sx={{ display: "flex", cursor: "pointer", alignItems: "center" }}
        onClick={() => {
          props.setWalletSetup(true);
          props.setCreateWallet(false);
        }}
      >
        <Typography
          sx={{
            fontFamily: "Bebas",
            fontWeight: "400",
            letterSpacing: "0.1em",
            fontSize: "22px",
            color: "#4A4A4A",
            fontStyle: "normal",
          }}
        >
          Create Your Wallet
        </Typography>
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
      <Typography
        sx={{
          fontFamily: "Barlow",
          fontWeight: "400",
          letterSpacing: "0.1em",
          marginTop: "36px",
          fontSize: "20px",
          color: "#4A4A4A",
          fontStyle: "normal",
          lineHeight: "28px",
          width: "500px",
        }}
      >
        In order to create and fund deals, we need to link your bank account to
        your wallet.
      </Typography>
      <Box sx={{ marginTop: "77px", textAlign: "center" }}>
        <img src={BackgroundLogo} width="336px" height="287.96px" />
        <Typography
          sx={{
            fontFamily: "Bebas",
            fontWeight: "400",
            letterSpacing: "0.1em",
            marginTop: "33px",
            fontSize: "70px",
            color: "#E2E1E1",
            fontStyle: "normal",
          }}
        >
          WOW, SUCH EMPTY
        </Typography>
      </Box>
    </Box>
  );
}
export default CreateYourWallet;
