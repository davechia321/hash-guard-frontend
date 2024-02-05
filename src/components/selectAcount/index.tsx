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

interface ModalTitle {
    [key: string]: string;
}

interface IAccountsList {
    name: string
    publicKey: string
    isImported: boolean
    encryptedPrivateKey: string
}

const modalTitle: ModalTitle = {
    moreDetails: 'Select an account',
    addAccount: 'Add account',
    addNewAccount: 'Add account',
    importAccount: 'Import account'
}

export const SelectAccount = () => {
    const [state, { dispatch }] = useGlobalContext();
    const [openMenu, setOpenMenu] = useState<boolean>(false);
    const [activeAddr, setActiveAddr] = useState<string>('');
    const [modalType, setModalType] = useState<string>('moreDetails');
    const [prevModal, setPrevModal] = useState<string>('');
    const [accountsList, setAccountsList] = useState<IAccountsList[]>([]);

    useEffect(() => {
        if (state.accounts.length > 0) {
            setAccountsList(state.accounts);
        }
    }, [])

    const handleOpen = () => setOpenMenu(true);
    const handleClose = () => { setOpenMenu(false); setModalType('moreDetails') };

    return (
        <SelectAccountWrapper>
            <SelectAccountContainer onClick={handleOpen}>
                <Jazzicon diameter={25} seed={getSeed(activeAddr)} />
                <Typography variant="h4">Account</Typography>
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
                        setActiveAddr={setActiveAddr}
                        setModalType={setModalType}
                        setPrevModal={setPrevModal}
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