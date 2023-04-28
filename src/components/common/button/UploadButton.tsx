import { Button, TextField } from "@mui/material";
import "../common.scss";
import UploadIcon from "../../../statics/svgs/UploadIcon.svg";
import { Box } from "@mui/system";
export const UploadButton = (props: any) => {
    const setImage = (e: any) => {
        if(e.target.files[0].size < 5000000){
            if (props.setImage1) {
                props.setImage1(e.target.files[0]);
            }
            if (props.setImage2) {
                props.setImage2(e.target.files[0]);
            }
        }  
    }
    return (
        <Box className="upload-btn-wrapper">
            <Button
                variant="contained"
                className="buttonUpload"
                {...props}
                sx={{
                    width: "187px",
                    height: "58px",
                    fontSize: "22px",
                    background: "#FBFBFB",
                    fontFamily: "Bebas",
                    letterSpacing: "0.1em",
                    fontWeight: "400",
                    border: "1px solid #000",
                    borderRadius: "5px",
                    boxShadow: "none",
                    color: "#000",
                    // '&:hover': {
                    //     backgroundColor: '#fff',
                    //     borderColor: '#fff',
                    // }
                }}
            >
                {`UPLOAD `}
                <img src={UploadIcon} className="buttonLoader" />
            </Button>
            <input type="file" name="myfile" accept=".png , .jpg" style={{
                cursor: "pointer",
            }} onChange={setImage} />
        </Box>
    );
};
