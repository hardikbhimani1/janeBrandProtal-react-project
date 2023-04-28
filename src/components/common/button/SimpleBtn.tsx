import { Button } from "@mui/material";
import "../common.scss";
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';
export const SimpleBtn = (props: any) => {
    return (
        <Button className="simpleBtn" startIcon={<ArrowBackIosIcon />}
            {...props}
            sx={{
              fontFamily: "Bebas",
              fontWeight: "400",
              letterSpacing: "0.1em",
              fontSize: "20px",
              color: "#000000",
              fontStyle: "normal",
              textAlign: 'center',
                '&:hover': {
                  backgroundColor: 'transparent',
                },
                '&:focus': {
                  backgroundColor: 'transparent',
                },
                '& > .css-1d6wzja-MuiButton-startIcon > :nth-of-type(1)' : {
                  fontSize: "17px",
                  margin: "-2px -4px 0 0",
                }
              }}
            color="inherit">
            {props.label}
        </Button>
    );
};