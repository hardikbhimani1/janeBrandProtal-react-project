import { Typography } from "@mui/material";
import { Box } from "@mui/system";
const PageHeading = (props: any) => {
    return (
        <>
            <Box className="pageHeading" sx={{ marginBottom: "15px", }}>
                <Typography
                    variant="h2"
                    sx={{
                        fontFamily: "Bebas",
                        letterSpacing: "0.1em",
                        fontWeight: "400",
                        fontSize: "46px",
                        color: "#000",
                        textAlign: "left",
                    }}
                >
                    {props.label}
                </Typography>
            </Box>
            {props.subHeading && <Typography
                sx={{
                    fontFamily: 'Barlow',
                    fontWeight: "400",
                    letterSpacing: "0.1em",
                    fontSize: "20px",
                    color: "#4A4A4A",
                    fontStyle: "normal",
                }}
            >{props.subHeading}
            </Typography>}
        </>
    )
}
export default PageHeading;