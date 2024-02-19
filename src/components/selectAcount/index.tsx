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
import { useGlobalContext } from "../../provider";
import { UseAccounts } from "../../state/accounts";

interface ModalTitle {
    [key: string]: string;
}

const modalTitle: ModalTitle = {
    moreDetails: 'Select an account',
    addAccount: 'Add account',
    addNewAccount: 'Add account',
    importAccount: 'Import account'
}

export const SelectAccount = () => {
    const [state] = useGlobalContext();
    const { loadAccount, selectAccount, getBalances } = UseAccounts();
    const [openMenu, setOpenMenu] = useState<boolean>(false);
    const [activeAddr, setActiveAddr] = useState<string>('');
    const [modalType, setModalType] = useState<string>('moreDetails');
    const [prevModal, setPrevModal] = useState<string>('');

    useEffect(() => {
        const selectedAccount = localStorage.getItem('selectedAccount');
        if (!selectedAccount) {
            if (state.accounts.length > 0) {
                selectAccount(state.accounts[0]);
            }
        } else {
            loadAccount();
        }
    }, [state.accounts])

    useEffect(() => {
        if (state.selectedAccount)
            setActiveAddr(state.selectedAccount.publicKey);
    }, [state.selectedAccount])

    useEffect(() => {
        if (openMenu)
            getBalances();
    }, [openMenu])

    const handleOpen = () => setOpenMenu(true);
    const handleClose = () => { setOpenMenu(false); setModalType('moreDetails') };

    return (
        <SelectAccountWrapper>
            <SelectAccountContainer onClick={handleOpen}>
                <Jazzicon diameter={25} seed={getSeed(state.selectedAccount ? state.selectedAccount.publicKey : '')} />
                <Typography variant="h4">{state.selectedAccount?.name}</Typography>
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
                    /> : modalType === 'addAccount' ?
                        <AddAccount
                            setModalType={setModalType}
                            setPrevModal={setPrevModal}
                        /> : modalType === 'addNewAccount' ?
                            <AddNewAccount
                                close={handleClose}
                                setModalType={setModalType}
                                setPrevModal={setPrevModal}
                            /> :
                            <ImportAccount
                                setPrevModal={setPrevModal}
                                setModalType={setModalType}
                                close={handleClose}
                            />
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