import { Box } from "@mui/system";
import CommonSideBar from "../commonSideBar/CommonSideBar";
import { IBadgeCreateOrUpdate } from "../../../core/models/Badge";

interface IProps {
    badge: IBadgeCreateOrUpdate
    children: any
}

function BadgeCoreLayout(props: IProps) {
    return (
        <Box className="createDeals" sx={{ display: "flex" }}>
            <Box className="leftContent" sx={{ 
                marginRight: "82px",
                width: "calc(100% - 416px)",
            }}>
                {props.children}
            </Box>

            <Box className="rightContent" sx={{
                width: "334px", 
                maxWidth:"100%"
            }}>
                <Box className="dealPreview" sx={{
                    width: "100%",
                    minHeight: "859px",
                    background: "#FFFFFF",
                    border: "1px solid #B8B8B8",
                    borderRadius: "4px",
                    padding: "28px",
                }}>
                    <CommonSideBar badge={props.badge}/>
                </Box>
            </Box>
        </Box>
    )
}
export default BadgeCoreLayout;