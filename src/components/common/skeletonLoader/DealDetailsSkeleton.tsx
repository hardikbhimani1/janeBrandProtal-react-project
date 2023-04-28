import { Box, TableBody, TableCell, TableRow } from "@mui/material";
import Skeleton from "@mui/material/Skeleton";
import SkeletonLoader, { SkeletonType } from "./SkeletonLoader";
import "./skeletonLoader.scss";

const DealDetailsSkeleton = () => {
  return (
    <Box className="dealDetailsSkeleton">
      <Box className="sContent">
        <Box className="sContentLeft">
          <Box className="sPageHeader">
            <Box width="300px">
              <SkeletonLoader
                boxCount={1}
                varient={SkeletonType.BOX}
                height="80px"
              />
            </Box>
            <Box width="400px" display="flex" gap="30px">
              <SkeletonLoader
                boxCount={1}
                varient={SkeletonType.BOX}
                height="80px"
              />
              <SkeletonLoader
                boxCount={1}
                varient={SkeletonType.BOX}
                height="80px"
              />
            </Box>
          </Box>
          <SkeletonLoader
            boxCount={5}
            varient={SkeletonType.BOX}
            height="120px"
          />
        </Box>
        <Box className="sContentRight">
          <Box className="sPageHeader">
            <Box width="150px">
              <SkeletonLoader
                boxCount={1}
                varient={SkeletonType.BOX}
                height="80px"
              />
            </Box>
            <Box width="70px">
              <SkeletonLoader
                boxCount={1}
                varient={SkeletonType.BOX}
                height="80px"
              />
            </Box>
          </Box>
          <Box className="whiteBox">
            <SkeletonLoader
              boxCount={6}
              varient={SkeletonType.BOX}
              height="90px"
            />
          </Box>
        </Box>
      </Box>
    </Box>
  );
};
export default DealDetailsSkeleton;
