// import React, { useRef } from "react";
// import QRCode from "react-qr-code";
// import ReactToPrint from "react-to-print";
// import WalletUserManager from "../../../core/utils/WalletUserManager";
// import { Typography } from "@mui/material";
// import { Box } from "@mui/system";
// import BrandUserManager from "../../../core/utils/BrandUserManager";
// import TextUtils from "../../../core/utils/TextUtils";
// import yourLogo from "../../../statics/svgs/yourLogo.svg";
// import Logo from "../../../statics/svgs/Logo.svg";
// import { InversBtn } from "../../common/button/InversBtn";
// import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';

// class DisplayContent extends React.Component {
//   getSrcOfLogo = () => {
//     const currentUser = BrandUserManager.shared().user;
//     if (currentUser && !TextUtils.isEmpty(currentUser.profilePicture)) {
//       return currentUser.profilePicture;
//     }
//     return yourLogo;
//   };

//   render() {
//     return (
//       <div>
//         <Box
//           className="qrCodePreview"
//           display="flex"
//           flexDirection="column"
//           width="100%"
//           justifyContent="center"
//           height="100vh"
//         >
//           <Box
//             sx={{
//               fontFamily: "bebas",
//               fontWeight: "500",
//               fontSize: "38px",
//               color: "#00000",
//               letterSpacing: "0.1em",
//               display: "flex",
//               alignItems: "center",
//               justifyContent: "center",
//               gap: "15px",
//             }}
//           >
//             <img
//               src={BrandUserManager.shared().user.profilePicture}
//               width="120px"
//               height="121px"
//               style={{ objectFit: "contain" }}
//             />
//             {BrandUserManager.shared().user.businessName}
//           </Box>
//           <Box
//             display="flex"
//             sx={{
//               display: "flex",
//               alignItems: "center",
//               justifyContent: "center",
//               gap: "7px",
//             }}
//           >
//             <Typography
//               sx={{
//                 fontFamily: "Barlow",
//                 fontWeight: "400",
//                 fontSize: "24px",
//                 color: "#00000",
//                 letterSpacing: "0.1em",
//               }}
//             >
//               Scan and pay using
//             </Typography>
//             <img src={Logo} width="55" />
//           </Box>
//           <QRCode
//             size={148}
//             style={{
//               height: "148px",
//               maxWidth: "100%",
//               width: "148px",
//               margin: "50px auto 0",
//             }}
//             value={WalletUserManager.shared().qrCode}
//             viewBox={`0 0 148 148`}
//           />
//           <Typography
//             sx={{
//               fontFamily: "Barlow",
//               fontWeight: "400",
//               fontSize: "23px",
//               color: "#00000",
//               letterSpacing: "0.1em",
//               marginTop: "15px",
//               marginBottom: "30px",
//               textAlign:"center",
//             }}
//           >
//             {WalletUserManager.shared().qrCode}
//           </Typography>
//           <Typography
//             sx={{
//               fontFamily: "Barlow",
//               fontWeight: "400",
//               fontSize: "22px",
//               color: "#00000",
//               letterSpacing: "0.1em",
//               width: "60vw",
//               margin: "0 auto",
//               textAlign:"center",
//             }}
//           >
//             Scan this QR code using Brand Portal to send the money to the Brand
//           </Typography>
//         </Box>
//       </div>
//     );
//   }
// }

function PDFButton() {
  // const reportTemplateRef = useRef(null);
  return (
    <div>
      {/* <ReactToPrint
        trigger={() => 
            <InversBtn
            startIcon={<ArrowDownwardIcon />}
            label="DOWNLOAD"
            onClick={() => { }}
            buttonWidth="100%"
            />
        }
        content={() => reportTemplateRef.current}
      />
      <div style={{ display: "none" }}>
        <DisplayContent ref={(el) => (reportTemplateRef.current = el)} />
      </div> */}
      DOWNLOAD Content in DisplayContent function.
    </div>
  );
}

export default PDFButton;
