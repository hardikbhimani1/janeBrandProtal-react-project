import { Box, Typography } from "@mui/material"
import withRouter from "../../withRouter"
import { NavigationProps } from "../../Navigation.types";

interface IProps {
    router: NavigationProps
}

function PageNotFound(props: IProps) {
    return(
        <Box sx={{display:"flex",alignItems:"center",justifyContent:"center",height:"100vh"}}>
            <Typography variant="h4" sx={{color:"black"}}>404 | Page not found</Typography> 
        </Box>
    )
}
export default withRouter(PageNotFound);