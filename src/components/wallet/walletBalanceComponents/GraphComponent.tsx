import { Typography } from "@mui/material";
import { Box } from "@mui/system";
import { useEffect, useState } from "react";
import Loader from "../../common/loader/Loader";
import SkeletonLoader, { SkeletonType } from "../../common/skeletonLoader/SkeletonLoader";
import { graphImage } from "../icons";

function GraphComponent() {
    const [loaderFlag, setLoaderFlag] = useState(false);

    useEffect(() => {
        setLoaderFlag(true);
        setTimeout(() => {
            setLoaderFlag(false);
        }, 2000);
    }, []);

    return (

        <Box className="graphBlock" sx={{ marginTop: "23px" }}>
            <Typography
                variant="h2"
                sx={{
                    fontFamily: "Bebas",
                    fontWeight: "400",
                    fontSize: "36px",
                    color: "#000",
                    letterSpacing: "0.1em",
                    marginBottom: "43px"
                }}
            >
                TOTAL DEAL SPENDING PER DAY
            </Typography>
            <Box sx={{ marginBottom: "33px", textAlign: "center" }}>
                {!loaderFlag && <img src={graphImage} width="100%" />}
                {loaderFlag && <SkeletonLoader varient={SkeletonType.BOX} boxCount={1} height={200}  />}
            </Box>
            <Box className="graphContent" sx={{
                display: "flex",
                justifyContent: "space-between",
                borderBottom: "1px solid #979797",
                paddingBottom: "54px",
            }}>
                <Box sx={{ textAlign: "center" }}>
                    {!loaderFlag ? <Typography
                        variant="h2"
                        sx={{
                            fontFamily: "Bebas",
                            fontWeight: "400",
                            fontSize: "46px",
                            color: "#000",
                            letterSpacing: "0.1em",
                        }}
                    >
                        5
                    </Typography> : <SkeletonLoader varient={SkeletonType.BOX} boxCount={1} height={50}  />}
                    <Typography
                        variant="h2"
                        sx={{
                            fontFamily: "Barlow",
                            fontWeight: "400",
                            fontSize: "20px",
                            color: "#000",
                            letterSpacing: "0.1em",
                        }}
                    >
                        Active Deals
                    </Typography>
                </Box>
                <Box sx={{ textAlign: "center" }}>
                    {!loaderFlag ? <Typography
                        variant="h2"
                        sx={{
                            fontFamily: "Bebas",
                            fontWeight: "400",
                            fontSize: "46px",
                            color: "#000",
                            letterSpacing: "0.1em",
                        }}
                    >
                        $138.11
                    </Typography> : <SkeletonLoader varient={SkeletonType.BOX} boxCount={1} height={50}  />}
                    <Typography
                        variant="h2"
                        sx={{
                            fontFamily: "Barlow",
                            fontWeight: "400",
                            fontSize: "20px",
                            color: "#000",
                            letterSpacing: "0.1em",
                        }}
                    >
                        Avg Spend Per Day
                    </Typography>
                </Box>
                <Box sx={{ textAlign: "center" }}>
                    {!loaderFlag ? <Typography
                        variant="h2"
                        sx={{
                            fontFamily: "Bebas",
                            fontWeight: "400",
                            fontSize: "46px",
                            color: "#000",
                            letterSpacing: "0.1em",
                        }}
                    >
                        10.7
                    </Typography> : <SkeletonLoader varient={SkeletonType.BOX} boxCount={1} height={50}  />}
                    <Typography
                        variant="h2"
                        sx={{
                            fontFamily: "Barlow",
                            fontWeight: "400",
                            fontSize: "20px",
                            color: "#000",
                            letterSpacing: "0.1em",
                        }}
                    >
                        Days of Funding
                    </Typography>
                </Box>
            </Box>
        </Box>
    )
}
export default GraphComponent;