import { useEffect, useState } from "react";
import { styled } from "@mui/material/styles";
import { Stack, Typography } from "@mui/material";
import Jazzicon from "react-jazzicon/dist/Jazzicon";

import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';

import { getSeed } from "../../utils";
import { CustomModal } from "../modal/customModal";
import { Accounts } from "./modals/accounts";
import { AddAccount } from "./modals/addAccount";
import { ImportAccount } from "./modals/importAccount";
import { AddNewAccount } from "./modals/addNewAccount";
import { AccountDetail } from "./modals/accountDetail";
import { ShowprivateKey } from "./modals/showPrivateKey";
import { useGlobalContext } from "../../provider";
import { UseAccounts } from "../../state/accounts";
import { UseAccount } from "../../state/account";

interface ModalTitle {
    [key: string]: string;
}

const modalTitle: ModalTitle = {
    moreDetails: 'Select an account',
    addAccount: 'Add account',
    addNewAccount: 'Add account',
    importAccount: 'Import account',
    accountDetail: 'Account Detail',
    showPrivateKey: 'Show private key'
}

export const SelectAccount = () => {
    const [state] = useGlobalContext();
    const { selectedAccount } = UseAccount();
    const { loadAccount, selectAccount } = UseAccounts();
    const [openMenu, setOpenMenu] = useState<boolean>(false);
    const [activeAddr, setActiveAddr] = useState<string>('');
    const [modalType, setModalType] = useState<string>('moreDetails');
    const [prevModal, setPrevModal] = useState<string>('');
    const [accountDetail, setAccountDetail] = useState({
        address: '',
        name: '',
        encryptedPrivateKey: ''
    });

    useEffect(() => {
        const selectedAddress = localStorage.getItem('selectedAddress');
        if (!selectedAddress) {
            if (state.accounts.length > 0) {
                selectAccount(state.accounts[0].publicKey);
            }
        } else {
            loadAccount();
        }
    }, [state.accounts])

    useEffect(() => {
        if (selectedAccount)
            setActiveAddr(selectedAccount.publicKey);
    }, [selectedAccount])

    const handleOpen = () => setOpenMenu(true);
    const handleClose = () => { setOpenMenu(false); setModalType('moreDetails') };

    return (
        <SelectAccountWrapper>
            <SelectAccountContainer onClick={handleOpen}>
                <Jazzicon diameter={25} seed={getSeed(selectedAccount ? selectedAccount.publicKey : '')} />
                <Typography variant="h4">{selectedAccount?.name}</Typography>
                <KeyboardArrowDownIcon fontSize="small" />
            </SelectAccountContainer>

            <CustomModal title={modalTitle[modalType]}
                open={openMenu} onClose={handleClose}
                searchState={modalType === 'moreDetails'}
                setModalType={setModalType}
                modalType={modalType}
                prevModal={prevModal}
                searchLabel="Search accounts"
            >
                {modalType === 'moreDetails' ?
                    <Accounts
                        activeAddr={activeAddr}
                        setModalType={setModalType}
                        setPrevModal={setPrevModal}
                        close={handleClose}
                        setAccountDetail={setAccountDetail}
                    /> : modalType === 'addAccount' ?
                        <AddAccount
                            setModalType={setModalType}
                            setPrevModal={setPrevModal}
                        /> : modalType === 'addNewAccount' ?
                            <AddNewAccount
                                close={handleClose}
                                setModalType={setModalType}
                                setPrevModal={setPrevModal}
                            /> : modalType === 'importAccount' ?
                                <ImportAccount
                                    setPrevModal={setPrevModal}
                                    setModalType={setModalType}
                                    close={handleClose}
                                /> : modalType === 'accountDetail' ?
                                    <AccountDetail setPrevModal={setPrevModal} setModalType={setModalType} address={accountDetail.address} name={accountDetail.name} /> :
                                    <ShowprivateKey
                                        address={accountDetail.address}
                                        name={accountDetail.name}
                                        encryptedPrivateKey={accountDetail.encryptedPrivateKey}
                                        close={handleClose} />
                }
            </CustomModal>
        </SelectAccountWrapper>
    )
}

const SelectAccountWrapper = styled(Stack)({
    display: "flex",
    flexDirection: "column",
})

const SelectAccountContainer = styled(Stack)(({ theme }) => ({
    gap: 5,
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    cursor: "pointer",

    h4: {
        fontWeight: 600,
        lineHeight: "1rem",
    }
}))