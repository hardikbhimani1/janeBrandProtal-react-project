import { Typography } from "@mui/material";
interface IProps {
    heading: string,
    subHeading: string
}
const CommonHeadingAndSubHeading = ({ heading, subHeading }: IProps) => {
    return (
        <>
            <Typography
                sx={{
                    fontFamily: "Bebas",
                    letterSpacing: "0.1em",
                    fontWeight: "400",
                    fontSize: "20px",
                    color: "#000",
                    textAlign: "left",
                    marginTop: "30px"
                }}
            >{heading}
            </Typography>
            <Typography
                sx={{
                    fontFamily: "Barlow",
                    letterSpacing: "0.1em",
                    fontWeight: "400",
                    fontSize: "16px",
                    color: "#000",
                    textAlign: "left",
                    wordBreak:"break-word",
                }}
            >{subHeading}
            </Typography>
        </>
    )
}
export default CommonHeadingAndSubHeading;