import { Typography } from "@mui/material";
import { Box } from "@mui/system";
import React, { useEffect, useState } from "react";
import { NavigationProps } from "../../Navigation.types";
import WalletServices from "../../services/WalletServices";
import withRouter from "../../withRouter";
import Loader from "../common/loader/Loader";
import CreateYourWallet from "./CreateYourWallet ";
import WalletBalance from "./WalletBalance";
import WalletSetup from "./WalletSetup";
import WalletUserManager from "../../core/utils/WalletUserManager";
import WalletUser from "../../core/models/WalletUser";
import SkeletonLoader, { SkeletonType } from "../common/skeletonLoader/SkeletonLoader";

interface IProps {
  router: NavigationProps;
}
function Wallet(props: IProps) {
  const [loader, setLoader] = useState(true);
  const [createWallet, setCreateWallet] = useState(false);
  const [walletSetup, setWalletSetup] = useState(false);
  const [walletBalancePage, setWalletBalancePage] = useState(false);

  const getWalletDetails = async () => {
    const data = await WalletServices.getUpdatedProfileDetails()
    WalletUserManager.shared().setWalletUser(
      new WalletUser(data["data"]["merchant"])
    )

    if(WalletUserManager.shared().walletUser.isWalletCreated()) {
      setLoader(false);
      setCreateWallet(false);
      setWalletSetup(false);
      setWalletBalancePage(true);
    } else {
      setLoader(false);
      setCreateWallet(true);
      setWalletSetup(false);
      setWalletBalancePage(false);
    }
  };

  useEffect(() => {
    getWalletDetails();
  }, [])

  return (
    <Box className="createWallet" sx={{ overflow: "hidden" }}>
      {loader && <SkeletonLoader boxCount={5} varient={SkeletonType.BOX} height={150} />  }
         
      {createWallet && <CreateYourWallet
        setCreateWallet={setCreateWallet}
        setWalletSetup={setWalletSetup} />}
      {walletSetup && <WalletSetup setWalletSetup={setWalletSetup} />}
      {walletBalancePage && <WalletBalance />}
    </Box>
  );
}

export default withRouter(Wallet);
