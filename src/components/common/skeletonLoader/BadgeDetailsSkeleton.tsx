import { Box, TableBody, TableCell, TableRow } from "@mui/material";
import Skeleton from "@mui/material/Skeleton";
import SkeletonLoader, { SkeletonType } from "./SkeletonLoader";
import "./skeletonLoader.scss";

const BadgeDetailsSkeleton = () => {
  return (
    <Box className="badgeDetailsSkeleton">
      <Box className="sPageHeader">
        <SkeletonLoader
          boxCount={1}
          varient={SkeletonType.BOX}
          height="80px"
          width={300}
        />
        <SkeletonLoader
          boxCount={1}
          varient={SkeletonType.BOX}
          height="60px"
          width={400}
        />
      </Box>
      <Box className="sContent">
        <Box className="commonBox">
          <SkeletonLoader
            boxCount={4}
            varient={SkeletonType.BOX}
            height="150px"
          />
        </Box>
        <Box className="commonBox">
          <SkeletonLoader
            boxCount={4}
            varient={SkeletonType.BOX}
            height="150px"
          />
        </Box>
      </Box> 
    </Box>
  );
};
export default BadgeDetailsSkeleton;
