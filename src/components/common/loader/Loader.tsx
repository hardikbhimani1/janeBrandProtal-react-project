import { Box } from "@mui/material";
import loader from "../../../statics/images/loader.gif";
import React from "react";

export enum VarientSizes {
  SMALL = "small",
  MEDIUM = "medium",
  LARGE = "large"
}

interface ILoaderProps {
  pshow: boolean,
  loadingImgWidth?: string,
  color?: string,
  varient?: VarientSizes
}
class Loader extends React.Component<ILoaderProps, any> {
  public constructor(props: ILoaderProps) {
    super(props);
    this.state = {
      sVarient: VarientSizes.MEDIUM,
    };
  }

  componentDidMount(): void {
    if (this.props.varient != undefined) {
      this.setState({
        sVarient: this.props.varient,
      })
    } else {
      this.setState({
        sVarient: VarientSizes.MEDIUM,
      })
    }
  }

  public render() {
    return (
      this.props.pshow &&
        this.state.sVarient == VarientSizes.SMALL ? <img src={loader} height={"30px"} width={"30px"} /> :
        this.state.sVarient == VarientSizes.MEDIUM ? <img src={loader} height={"70px"} width={"70px"} /> :
          <img src={loader} height={"110px"} width={"110px"} />
    );
  }
}

export default Loader;
