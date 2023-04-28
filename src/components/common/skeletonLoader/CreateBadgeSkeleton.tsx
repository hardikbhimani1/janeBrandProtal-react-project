import { Box, TableBody, TableCell, TableRow } from "@mui/material";
import Skeleton from "@mui/material/Skeleton";
import SkeletonLoader, { SkeletonType } from "./SkeletonLoader";
import "./skeletonLoader.scss";

const CreateBadgeSkeleton = () => {
  return (
    <Box className="createBadgeSkeleton">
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
            boxCount={1}
            varient={SkeletonType.BOX}
            height="400px"
          />
        </Box>
        <Box className="commonBox">
          <SkeletonLoader
            boxCount={1}
            varient={SkeletonType.BOX}
            height="400px"
          />
        </Box>
      </Box>
      <Box className="actionBox">
      <SkeletonLoader
          boxCount={1}
          varient={SkeletonType.BOX}
          height="100px"
          width={200}
        />
      </Box>
    </Box>
  );
};
export default CreateBadgeSkeleton;
