import React from "react";
import { ApiError } from "../../core/webservice/ApiError";
import withRouter from "../../withRouter";
import { NavigationProps } from "../../Navigation.types";
import SessionManager from "../../auth/SessionManager";
import DrupalLoginService from "../../services/DrupalLoginService";
import MainSkeletonLoader from "../common/skeletonLoader/MainSkeletonLoader";
import WalletServices from "../../services/WalletServices";

interface LandingComponentProps {
  router: NavigationProps;
  onInitialDataLoadSuccess(): void;
  onInitialDataLoadingFailure(e: ApiError): void;
}

interface LandingComponentState {
  sLoadingError: boolean;
  sLoadingErrorTitle: string;
  sLoadingErrorMessage: string;
}

class LandingComponent extends React.Component<
  LandingComponentProps,
  LandingComponentState
> {
  constructor(props: LandingComponentProps) {
    super(props);
    this.state = {
      sLoadingError: false,
      sLoadingErrorTitle: "",
      sLoadingErrorMessage: "",
    };
  }

  componentDidMount() {
    if(SessionManager.shared().isTokenAvailable() && SessionManager.shared().isDrupalTokenAvailable()) {
        Promise.all([
          DrupalLoginService.getBrandUserProfile(),
          WalletServices.getUpdatedProfileDetails()
        ])
        .then((_results: any[]) => {
          this.props.onInitialDataLoadSuccess();
        })
        .catch((apiError: ApiError) => {
          this.handleApiFailure(apiError);
        })
    } else {
        // navigate to login/root.
        this.props.onInitialDataLoadSuccess();
    }
  }

  private handleApiFailure = (apiError: ApiError) => {
    this.setState({
      sLoadingError: true,
      sLoadingErrorMessage:
        apiError && apiError.message ? apiError.message : "",
    });
    this.props.onInitialDataLoadingFailure(apiError);
  };

  render() {
    return (
      <>
      {!this.state.sLoadingError && <MainSkeletonLoader />}
      </>
      
      // <Box
      //   sx={{
      //     height: "100vh",
      //     width: "100vw",
      //     position: "relative",
      //     display: "flex",
      //     justifyContent: "center",
      //     alignItems: "center",
      //   }}
      // >
      //   {!this.state.sLoadingError && <Loader pshow={true} />}
      // </Box>
    );
  }
}

export default withRouter(LandingComponent);