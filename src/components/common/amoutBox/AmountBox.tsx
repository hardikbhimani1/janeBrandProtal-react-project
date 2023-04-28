import { PropaneSharp } from "@mui/icons-material";
import { Box } from "@mui/system";

const AmountBox = (props:any) => {
return (
    <Box 
    {...props}
    sx={{
        border: "1px solid #000000",
        borderRadius: "4px",
        fontFamily: 'Barlow',
        fontWeight: "400",  
        fontSize: "16px",
        color: "#000",
        fontStyle: "normal", 
        letterSpacing: "0.1em",
        width:"auto",
        padding:"15px",
        cursor:"pointer",
        }}>${props.amount}
    </Box> 
)
}
export default AmountBox;