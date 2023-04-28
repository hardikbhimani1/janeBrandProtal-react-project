import { Box } from "@mui/system";
import "./progressBar.scss";
import tick from "../../../statics/svgs/tick.svg";
const progressBarStyled = {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: "42px",
    height: "42px",
    background: "#fff",
    lineHeight: "36px",
    border: "3px solid #E2E1E1",
    borderRadius: "50%",
    textAlign: "center",
    fontFamily: 'Barlow',
    fontStyle: "normal",
    fontWeight: "400",
    fontSize: "18px",
};
function ProgressBar(props: any) {
    return (
        <Box className="progressBar" sx={{ width: "332px", height: "42px", margin: "0 auto", display: "flex", justifyContent: "space-between" }}>
            <Box className={"active"} sx={progressBarStyled}
            >{props.stepOne ? <img src={tick} /> : 1}</Box>
            <Box className={props.stepTwo && "active"} sx={progressBarStyled}
            >{props.stepTwo ? <img src={tick} /> : 2}</Box>
            <Box className={props.stepThree && "active"} sx={progressBarStyled}
            >{props.stepThree ? <img src={tick} /> : 3}</Box>
        </Box>
    )
}
export default ProgressBar;