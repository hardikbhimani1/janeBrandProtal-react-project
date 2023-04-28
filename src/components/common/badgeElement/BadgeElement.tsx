import "./badgeElement.scss";
import { Box, Button } from "@mui/material";

interface Iprops {
  imgUrl: string;
  id: number;
  isSelected?: boolean;
  changeIndex?: any
}

function BadgeElement(props: Iprops) {
  return (
    <Box className={props.isSelected ? "badgeElement active" : "badgeElement"} onClick={(e) => {
      e.preventDefault();
      props.changeIndex(props.id)
    }}>
      <img src={props.imgUrl} alt="" />
    </Box>
  );
};
export default BadgeElement;
