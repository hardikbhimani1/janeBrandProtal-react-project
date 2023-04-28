import { Typography } from "@mui/material";
import { Box } from "@mui/system"; 

function WalletBox(props: any) {
    return (
        <Box className="walletBox" sx={{  
            border: "1px solid #4A4A4A",
            cursor: "pointer", 
            padding: "42px 30px 42px 30px",
        }}>
            <Typography
                sx={{
                    fontFamily: 'Bebas',
                    fontWeight: "400",
                    letterSpacing: "0.1em", 
                    fontSize: "36px",
                    color: "#4A4A4A",
                    fontStyle: "normal", 
                    textAlign: "center",

                }}
            >{props.heading}
            </Typography>
            <Box sx={{ display: "flex", justifyContent: "center", marginTop: "57px" }}> 
                 <img src={props.imageSrc} height="66px" width="279px" />  
            </Box>
            <Typography
                sx={{
                    fontFamily: 'Barlow',
                    fontWeight: "400",
                    letterSpacing: "0.05em",
                    marginTop: "50px",
                    fontSize: "20px",
                    color: "#4A4A4A",
                    fontStyle: "normal",
                    lineHeight: "28px", 
                }}>{props.body}
            </Typography>
        </Box>
    )
}
export default WalletBox;