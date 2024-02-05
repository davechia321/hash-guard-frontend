import { useEffect, useState } from "react";
import { styled } from "@mui/material/styles";
import { Stack, Typography } from "@mui/material";
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';

import { ChainLists } from "../../config/chainLists";
import { UseChains } from "../../state/chains/indext";
import { useGlobalContext } from "../../provider";
import { ChainsListModal } from "./chainsListModal";

export const SelectChain = () => {
    const [state] = useGlobalContext();
    const { loadChains, saveChains, loadSelectedChain, saveDefaultChain } = UseChains();
    const [activeChain, setActiveChain] = useState<number>(1);
    const [openMenu, setOpenMenu] = useState<boolean>(false);

    const handleOpen = () => setOpenMenu(true);
    const handleClose = () => setOpenMenu(false);

    useEffect(() => {
        const chains = localStorage.getItem('selectedChain');
        if (!chains) {
            const defaultChain = ChainLists.ethereum;
            saveChains([defaultChain]);
            saveDefaultChain(defaultChain);
        } else {
            loadChains();
            loadSelectedChain();
        }
    }, [])

    useEffect(() => {
        if (state.selectedChain.chainId)
            setActiveChain(state.selectedChain.chainId)
    }, [state.selectedChain])

    return (
        <SelectChainWrapper>
            <SelectChainContainer onClick={handleOpen}>
                {state.selectedChain.img ?
                    <img style={{ borderRadius: '50%', width: '20px', height: '20px' }} alt={state.selectedChain.currencySymbol} src={state.selectedChain.img}></img> :
                    <ChainIcon>{state.selectedChain.networkName.slice(0, 1)}</ChainIcon>
                }
                <Typography variant="h5">{state.selectedChain.networkName}</Typography>
                <KeyboardArrowDownIcon fontSize="small" />
            </SelectChainContainer>

            <ChainsListModal
                open={openMenu}
                close={handleClose}
                chains={state.chains}
                activeChain={activeChain}
                setActiveChain={setActiveChain}
            />

        </SelectChainWrapper>
    )
}

const SelectChainWrapper = styled(Stack)({
    display: "flex",
    flexDirection: "column",
})

const SelectChainContainer = styled(Stack)(({ theme }) => ({
    maxWidth: 250,
    borderRadius: 15,
    padding: "3px 10px",
    cursor: "pointer",

    gap: 5,
    display: "flex",
    flexDirection: "row",
    alignItems: "center",

    backgroundColor: theme.palette.common.primaryDark,
}))

const ChainsContainer = styled(Stack)(({ theme }) => ({
    gap: 15,
    display: "flex",
    flexDirection: "column",
    paddingBottom: 15,
}))

const ChainIcon = styled(Stack)(({ theme }) => ({
    justifyContent: 'center',
    alignItems: 'center',
    background: '#f2f4f6',
    borderRadius: '50%',
    width: '30px',
    height: '30px',
}))

const ChainItem = styled(Stack)<{ active: string }>(({ theme, active }) => ({
    gap: 10,
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    position: "relative",

    padding: "15px 20px",
    cursor: "pointer",
    backgroundColor: !!active ? theme.palette.common.primaryLight : undefined,

    '&:hover': {
        backgroundColor: !active ? theme.palette.common.primaryDark : undefined,
    },

    '&::after': {
        width: 4,
        top: 5, left: 5,
        position: "absolute",
        height: 'calc(100% - 10px)',
        content: !!active ? `""` : undefined,
        backgroundColor: theme.palette.common.primaryMain,
        borderRadius: 10,
    },

    ".chain-symbol, img": {
        width: 35,
        height: 35,
        borderRadius: 50,
    },

    '.chain-symbol': {
        backgroundColor: theme.palette.common.mainShadow,
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
    }
}))