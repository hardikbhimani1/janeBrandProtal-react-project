import { Typography } from "@mui/material";
import { Box } from "@mui/system";
import { useEffect, useState } from "react";
import "./CommonBox.scss";
interface IProps {
    heading?: string,
    maxBoxWidth?: string,
    imageSrc?: any,
    imgHeight?: string,
    imgWidth?: string,
    onClick?: (e: any) => void,
    isSelected?: boolean,
    activeStyle?: string,
    mTop?:string,
}

const CommonBox = (props: IProps) => {
    const [activeClassName, setActiveClassName] = useState("active");
    useEffect(() => {
        if (props.activeStyle) {
            setActiveClassName(props.activeStyle);
        }
    }, [props.activeStyle])

    return (
        <Box className={props.isSelected ? `badgeBox ${activeClassName}` : "badgeBox"}
            {...props}
            sx={{
                border: "1px solid #4A4A4A",
                cursor: "pointer",
                borderRadius: "4px",
                padding: "42px 30px 15px 30px",
                width: "100%",
                minWidth: "300px",
                minHeight: "300px",
                maxWidth: props.maxBoxWidth,
            }}>
            <Typography
                variant="h2"
                sx={{
                    fontFamily: 'Bebas',
                    fontWeight: "400",
                    letterSpacing: "0.1em",
                    fontSize: "34px",
                    color: "#4A4A4A",
                    fontStyle: "normal",
                    textAlign: "center",
                    margin: "0 0 20px"
                }}
            >{props.heading}
            </Typography>
            <Box className="badgeBoxImg" marginTop={props.mTop} sx={{ display: "flex", justifyContent: "center" }}>
                <img src={props.imageSrc} height={props.imgHeight} width={props.imgWidth} />
            </Box>
        </Box>
    )
}
export default CommonBox;