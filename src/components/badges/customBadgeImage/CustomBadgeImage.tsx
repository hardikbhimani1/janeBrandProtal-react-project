import { IconButton, Typography } from "@mui/material";
import { Box } from "@mui/system";
import { NavigationProps } from "../../../Navigation.types";
import withRouter from "../../../withRouter";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import { useState } from "react";
import TabPanel from "../../common/tabPanel/TabPanel";
import AccountBalanceIcon from "@mui/icons-material/AccountBalance";
import UploadLogo from "../../setup/UploadLogo";
import ShapesIcon from "../../../statics/svgs/ShapesIcon";
import "./customBadgeImage.scss";
import TextIcon from "../../../statics/svgs/TextIcon";
import IconsIcon from "../../../statics/svgs/IconsIcon";
import ColourIcon from "../../../statics/svgs/ColourIcon";
import UploadsIcon from "../../../statics/svgs/UploadsIcon";
import PageHeading from "../../common/pageHeading/PageHeading";
import TabPanelHeading from "../../common/tabPanelHeading/TabPanelHeading";
import Shape1 from "../../../statics/svgs/Shape1.svg";
import Shape2 from "../../../statics/svgs/Shape2.svg";
import Shape3 from "../../../statics/svgs/Shape3.svg";
import Shape4 from "../../../statics/svgs/Shape4.svg";
import Shape5 from "../../../statics/svgs/Shape5.svg";
import Shape6 from "../../../statics/svgs/Shape6.svg";
import Shape7 from "../../../statics/svgs/Shape7.svg";
import Icon1 from "../../../statics/svgs/Icon1.svg";
import Icon2 from "../../../statics/svgs/Icon2.svg";
import Icon3 from "../../../statics/svgs/Icon3.svg";
import Icon4 from "../../../statics/svgs/Icon4.svg";
import Icon5 from "../../../statics/svgs/Icon5.svg";
import Icon6 from "../../../statics/svgs/Icon6.svg";
import BadgeElement from "../../common/badgeElement/BadgeElement";
import { InputField } from "../../common/inputfield/InputField";
import CustomDropDown from "../../common/customDropDown/CustomDropDown";
import DropdownItem from "../../../core/models/DropdownItem";
import FormatAlignLeftIcon from "@mui/icons-material/FormatAlignLeft";
import FormatAlignCenterIcon from "@mui/icons-material/FormatAlignCenter";
import FormatAlignRightIcon from "@mui/icons-material/FormatAlignRight";
import RangeSlider from "../../common/rangeSlider/RangeSlider";
const fontList = [
  new DropdownItem("Barlow-200", "Barlow-200"),
  new DropdownItem("Barlow-300", "Barlow-300"),
];
interface ICustomBadgeImageProps {
  router: NavigationProps;
}

function tabProps(index: number) {
  return {
    id: `vertical-tab-${index}`,
    "aria-controls": `vertical-tabpanel-${index}`,
  };
}

function CustomBadgeImage(props: ICustomBadgeImageProps) {
  const [value, setValue] = useState(0);
  const [font, setFont] = useState(fontList[0].name);
  const [imgUrlData, setImgUrlData] = useState(null);

  const [shapeFlag, setShapeFlag] = useState(-1);
  const [iconFlag, setIconFlag] = useState(-1);

  const [textColor, setTextColor] = useState("#777777");
  const [color, setColor] = useState("#ff0000");

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };
  return (
    <Box className="customBadgeImageWarpper">
      <Box className="customBadgeImageTabs">
        <Box
          className="tabWarpper"
          sx={{ flexGrow: 1, bgcolor: "background.paper", display: "flex" }}
        >
          <Tabs
            orientation="vertical"
            variant="scrollable"
            value={value}
            onChange={handleChange}
            aria-label="Vertical tabs example"
            className="tabOption"
          >
            <Tab icon={<ShapesIcon />} label="SHAPES" {...tabProps(0)} />
            <Tab icon={<TextIcon />} label="TEXT" {...tabProps(1)} />
            <Tab icon={<IconsIcon />} label="ICONS" {...tabProps(2)} />
            <Tab icon={<ColourIcon />} label="COLOUR" {...tabProps(3)} />
            <Tab icon={<UploadsIcon />} label="UPLOADS" {...tabProps(4)} />
          </Tabs>
          <Box className="tabContent">
            <TabPanel value={value} index={0}>
              <TabPanelHeading variant="h2" label="Select Shape" />
              <Box className="badgeElements">
                <BadgeElement id={1} imgUrl={Shape1}
                  isSelected={shapeFlag == 1}
                  changeIndex={setShapeFlag}
                />
                <BadgeElement id={2} imgUrl={Shape2}
                  isSelected={shapeFlag == 2}
                  changeIndex={setShapeFlag} />
                <BadgeElement id={3} imgUrl={Shape3}
                  isSelected={shapeFlag == 3}
                  changeIndex={setShapeFlag} />
                <BadgeElement id={4} imgUrl={Shape4}
                  isSelected={shapeFlag == 4}
                  changeIndex={setShapeFlag} />
                <BadgeElement id={5} imgUrl={Shape5}
                  isSelected={shapeFlag == 5}
                  changeIndex={setShapeFlag}
                />
                <BadgeElement id={6} imgUrl={Shape6}
                  isSelected={shapeFlag == 6}
                  changeIndex={setShapeFlag}
                />
                <BadgeElement id={7} imgUrl={Shape7}
                  isSelected={shapeFlag == 7}
                  changeIndex={setShapeFlag}
                />
              </Box>
            </TabPanel>
            <TabPanel value={value} index={1}>
              <TabPanelHeading variant="h2" label="Manage Text" />
              <Box className="itemRow">
                <InputField
                  fieldLabel="Edit TEXT"
                  placeholder="Add Your Text"
                />
              </Box>
              <Box className="itemRow">
                <CustomDropDown
                  onChangEvent={(e) => {
                    setFont(e.target.value);
                  }}
                  dropDownItems={fontList}
                  value={font}
                  fieldLabel="FONT"
                />
              </Box>
              <Box className="itemRow">
                <Typography className="itemRowHeading">ALIGNMENT</Typography>
                <Box className="itemAlignment">
                  <IconButton
                    className="active"
                    aria-label="AlignLeft"
                    size="large"
                  >
                    <FormatAlignLeftIcon />
                  </IconButton>
                  <IconButton aria-label="AlignCenter" size="large">
                    <FormatAlignCenterIcon />
                  </IconButton>
                  <IconButton aria-label="AlignRight" size="large">
                    <FormatAlignRightIcon />
                  </IconButton>
                </Box>
              </Box>
              <Box className="itemRow shapeAndTextColor">
                <Typography className="itemRowHeading">text Color</Typography>
                <InputField type="color" value={textColor} label={textColor} onChange={(e) => setTextColor(e)} />
              </Box>
              <Box className="itemRow">
                <Typography className="itemRowHeading">TEXT SIZE (PX)</Typography>
                <RangeSlider limit={100} />
              </Box>
              <Box className="itemRow">
                <Typography className="itemRowHeading">TEXT OPACITY (%)</Typography>
                <RangeSlider limit={100} />
              </Box>
            </TabPanel>
            <TabPanel value={value} index={2}>
              <TabPanelHeading variant="h2" label="Select Icon" />
              <Box className="badgeElements">
                <BadgeElement id={1} imgUrl={Icon1}
                  isSelected={iconFlag == 1}
                  changeIndex={setIconFlag}
                />
                <BadgeElement id={2} imgUrl={Icon2}
                  isSelected={iconFlag == 2}
                  changeIndex={setIconFlag}
                />
                <BadgeElement id={3} imgUrl={Icon3}
                  isSelected={iconFlag == 3}
                  changeIndex={setIconFlag}
                />
                <BadgeElement id={4} imgUrl={Icon4}
                  isSelected={iconFlag == 4}
                  changeIndex={setIconFlag}
                />
                <BadgeElement id={5} imgUrl={Icon5}
                  isSelected={iconFlag == 5}
                  changeIndex={setIconFlag}
                />
                <BadgeElement id={6} imgUrl={Icon6}
                  isSelected={iconFlag == 6}
                  changeIndex={setIconFlag}
                />
              </Box>
            </TabPanel>
            <TabPanel value={value} index={3}>
              <TabPanelHeading variant="h2" label="Manage Color" />
              <Box className="itemRow shapeAndTextColor">
                <Typography className="itemRowHeading">Shape Color</Typography>
                <InputField type="color" value={color} label={color} onChange={(e) => setColor(e)} />
              </Box>
              <Box className="itemRow">
                <Typography className="itemRowHeading">SHAPE SIZE (PX)</Typography>
                <RangeSlider limit={100} />
              </Box>
              <Box className="itemRow">
                <Typography className="itemRowHeading">SHAPE OPACITY (%)</Typography>
                <RangeSlider limit={100} />
              </Box>
              <Box className="itemRow">
                <Typography className="itemRowHeading">ROTATE (°)</Typography>
                <RangeSlider limit={360} />
              </Box>
            </TabPanel>
            <TabPanel value={value} index={4}>
              <TabPanelHeading variant="h2" label="Manage Image" />
              <UploadLogo
                onFileRemoved={() => { }}
                onFileUploaded={(file: any, fid: string) => { }}
              />
            </TabPanel>
          </Box>
        </Box>
      </Box>
      <Box className="canvasContent">
        <PageHeading
          label="NEW BADGE"
          subHeading="Create your own badge image"
        />
      </Box>
    </Box>
  );
}
export default withRouter(CustomBadgeImage);
