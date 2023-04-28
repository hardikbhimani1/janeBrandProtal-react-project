import * as React from 'react';
import Box from '@mui/material/Box';
import ClickAwayListener from '@mui/base/ClickAwayListener';
import { SxProps } from '@mui/system';
import { Padding } from '@mui/icons-material';
import { changeAcIcon } from '../icons';
import { Link } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import ChangeAccountPopUp from './ChangeAccountPopUp';
import Navigation from '../../../Navigation';
import withRouter from '../../../withRouter';
import BankAccountList from '../../../core/models/BankAccountList';
import { NavigationProps } from '../../../Navigation.types';
import BankAccount from '../../../core/models/BankAccount';

interface IProps {
  router: NavigationProps
  children: React.ReactNode
  pBankAccountList: BankAccountList
  onPrimaryBankAccountChanged(newBankAccount: BankAccount): void
}

function SettingPopUp(props: IProps) {
  const [open, setOpen] = React.useState(false);

  const handleClick = () => {
    setOpen((prev) => !prev);
  };

  const handleClickAway = () => {
    setOpen(false);
  };

  const styles: SxProps = {
    position: 'absolute',
    top: "30",
    right: "30px",
    left: "auto",
    zIndex: 1,
    border: '1.2px solid #000',
    bgcolor: '#fff',
    width: "210px",
    padding: "21px",
    minHeight: "118px"
  };

  const closeMainEvent = () =>{
    handleClickAway();
  }
  return (
    <ClickAwayListener
      mouseEvent="onMouseDown"
      touchEvent="onTouchStart"
      onClickAway={handleClickAway}
    >
      <Box sx={{ position: 'relative' }}>
        <Box onClick={handleClick}>
          {props.children}
        </Box>
        {open ? (
          <Box sx={styles}>
            <Link underline="none" sx={{
              fontFamily: "Barlow",
              fontWeight: "500",
              fontSize: "18px",
              color: "#000",
              marginBottom: "20px",
              display: "flex",
              alignItems: "center",
              cursor: "pointer"
            }}>
              <ChangeAccountPopUp 
                pBankAccountList={props.pBankAccountList}
                onPrimaryBankAccountChanged={props.onPrimaryBankAccountChanged}
                closeMainEvent={closeMainEvent}>
                <img src={changeAcIcon} style={{ width: "20px", marginRight: "12px", height: "15.22px" }} /> Change Account
              </ChangeAccountPopUp>
            </Link>
            <Link underline="none"
              onClick={() => { Navigation.toAddNewAccount(props.router,true) }}
              sx={{
                fontFamily: "Barlow",
                fontWeight: "500",
                fontSize: "18px",
                color: "#000",
                marginBottom: "10px",
                display: "flex",
                alignItems: "center",
                cursor: "pointer"
              }}>
              <AddIcon sx={{ width: "20px", marginRight: "12px", fontSize: "22px" }} />  Add Account
            </Link>
          </Box>
        ) : null}
      </Box>
    </ClickAwayListener>
  );
}
export default withRouter(SettingPopUp);