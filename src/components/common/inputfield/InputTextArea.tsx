import { TextField } from "@mui/material";
import Typography from "@mui/material/Typography";
import "../common.scss";  
function InputTextArea(props:any) {
    return (
        <>
        <TextField className="inputTextArea"
            hiddenLabel
            multiline
           {...props}
        />
        {props.inputTextAreaLabel && <Typography
            sx={{
                fontFamily: "Bebas",
                fontWeight: "400",
                letterSpacing: "0.1em",
                marginTop: "8px",
                fontSize: "20px",
                color: "#000",
            }}
            >
            {props.inputTextAreaLabel}
        </Typography>}
        </>
    )
}
export default InputTextArea;