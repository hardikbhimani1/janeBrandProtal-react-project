import * as React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import { InversBtn } from '../../common/button/InversBtn';
import { PrimaryBtn } from '../../common/button/PrimaryBtn';
import SelectAccount from './SelectAccount';
import WalletServices from '../../../services/WalletServices';
import BankAccountList from '../../../core/models/BankAccountList';
import BankAccount from '../../../core/models/BankAccount';

const style = {
  position: 'absolute' as 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 582,
  bgcolor: 'background.paper',
  border: '1px solid #000',
  borderRadius: "4px",
  padding: "48px",
};

interface IProps {
  children: React.ReactNode
  pBankAccountList: BankAccountList
  onPrimaryBankAccountChanged(newBankAccount: BankAccount): void
  closeMainEvent(): void
}

export default function ChangeAccountPopUp(props: IProps) {

  const [open, setOpen] = React.useState(false);
  const [selectedBankAccountId, setSelectedBankAccountId] = React.useState<number>(undefined);
  const [loading, setLoading] = React.useState<boolean>(false);

  const handleOpen = () => setOpen(true);
  const handleClose = () => {
    setOpen(false)
    props.closeMainEvent()
  };

  const handleOnSelectBankAccountId = (selectedBankAccountId: number) => {
    setSelectedBankAccountId(selectedBankAccountId)
  }

  const handleSubmit = () => {

    if(!props.pBankAccountList.primaryBankAccount) {
      return
    }

    if (selectedBankAccountId == props.pBankAccountList.primaryBankAccount.bankAccountId) {
      handleClose();
    } else {
      setLoading(true);
      WalletServices.makeAccountPrimary(selectedBankAccountId)
        .then((resp: any) => {
          if (resp.data.markBankAccountPrimary) {
            const result = props.pBankAccountList.bankAccounts.filter((obj: BankAccount) => obj.bankAccountId === selectedBankAccountId);
            console.log(result)
            if(result && result.length > 0) {
              console.log(result)
              const newPrimaryBankAccount = result[0]
              props.onPrimaryBankAccountChanged(newPrimaryBankAccount);
              setLoading(false);
              handleClose();
            } else {
              console.log(result)
            }
          } else {
            console.log("False condition : ");
          }
        })
        .catch((error: any) => {
          console.log(error);
        });
      }
  }
  
  return (
    <div>
      <Box onClick={handleOpen}>
        {props.children}
      </Box>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Typography
            variant="h2"
            sx={{
              fontFamily: "Bebas",
              letterSpacing: "0.2em",
              fontWeight: "400",
              fontSize: "34px",
              color: "#000",
              textAlign: "center",
              marginBottom: "5px",
            }}
          >
            CHANGE ACCOUNT
          </Typography>
          <Typography
            variant="h2"
            sx={{
              fontFamily: "Barlow",
              letterSpacing: "0.1em",
              fontWeight: "400",
              lineHeight: "24px",
              fontSize: "20px",
              color: "#4A4A4A",
              textAlign: "center",
              marginBottom: "49px",
            }}
          >
            Select account that you want to use primarily
          </Typography>
          <Box>
            <SelectAccount 
              pBankAccountList={props.pBankAccountList}
              onSelectBankAccountId={handleOnSelectBankAccountId} 
            />
          </Box>
          <Box className="popUpActions" sx={{ display: "flex", justifyContent: "space-between", width: "100%" }}>
            <Box sx={{ maxWidth: "208px", width: "100%" }}>
              <PrimaryBtn label="SAVE" onClick={handleSubmit}
                loading={loading}
              />
            </Box>
            <Box sx={{ maxWidth: "208px", width: "100%" }}>
              <InversBtn label="Cancel" onClick={handleClose} />
            </Box>
          </Box>
        </Box>
      </Modal>
    </div>
  );
}
