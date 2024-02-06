import { useEffect, useState } from "react";
import { Breadcrumbs, Divider, Stack, Typography } from "@mui/material";
import { styled } from "@mui/material/styles";

import { Layout } from "../../components/layout";
import { GlobalSpacing } from "../../components/layout/common";
import { useNavigate } from "react-router-dom";
import { PrimaryTypography } from "../../components/typography";
import { NetworkSettingHeader } from "../../components/networkSettingHeader";
import { Network } from "./network";
import { ChainLists } from "../../config/chainLists";
import { useGlobalContext } from "../../provider";

export const AddNetwork = () => {
    const [state] = useGlobalContext();
    const [updatedChainLists, setUpdatedChainLists] = useState(ChainLists);
    const navigate = useNavigate();

    const onToNetworks = () => {
        navigate("/settings/network");
    }

    const onToManuallyNetworks = () => {
        navigate("/settings/addnetwork/manually");
    }

    useEffect(() => {
        const addedChains: Chain[] = JSON.parse(localStorage.getItem('chains') || '[]');
        const addedChainIds = addedChains?.map(chain => chain.chainId);
        const updatedChainListsCopy = { ...ChainLists };
        Object.keys(updatedChainListsCopy).forEach((key) => {
            if (addedChainIds.includes(ChainLists[key as keyof typeof ChainLists].chainId)) {
                delete updatedChainListsCopy[key as keyof typeof ChainLists];
            }
        });
        setUpdatedChainLists(updatedChainListsCopy);
    }, [state.chains])
    return (
        <Layout>
            <Stack direction="column" alignItems="center">
                <AddNetworkContainer>
                    <NetworkSettingHeader />

                    <Stack gap={1} direction="column">
                        <Breadcrumbs aria-label="breadcrumb">
                            <Stack sx={{ cursor: "pointer" }} onClick={onToNetworks}>
                                <Typography variant="h3" sx={{ opacity: 0.5 }}>Networks</Typography>
                            </Stack>

                            <Typography variant="h3">Add a network</Typography>
                        </Breadcrumbs>

                        <Stack gap={2} direction="column">
                            <Divider />

                            <Typography variant="h5">
                                Add from a list of popular networks or add a network manually. Only interact with the entities you trust.
                            </Typography>

                            <Typography variant="h5" sx={{ opacity: 0.5 }}>
                                Popular custom networks
                            </Typography>

                            <Stack gap={2} direction="column">
                                {Object.keys(updatedChainLists).map((key: string) => {
                                    if (key in updatedChainLists) {
                                        return (
                                            <Network key={key} Chain={updatedChainLists[key as keyof typeof ChainLists]} />
                                        )
                                    }
                                })}
                            </Stack>

                            <Divider />

                            <Stack direction="row">
                                <PrimaryTypography variant="h5" onClick={onToManuallyNetworks}>
                                    Add a network manaually
                                </PrimaryTypography>
                            </Stack>
                        </Stack>
                    </Stack>
                </AddNetworkContainer>
            </Stack >
        </Layout >
    )
}

const AddNetworkContainer = styled(GlobalSpacing)(({ theme }) => ({
    gap: 30,
    display: "flex",
    flexDirection: "column",

    width: "100%",
    maxWidth: 1000,
    paddingTop: 20,
    paddingBottom: 20,

    h3: {
        fontWeight: 400,
    },

    [theme.breakpoints.down("sm")]: {
        gap: 20,
        paddingTop: 15,
        paddingBottom: 15,
    }
}));