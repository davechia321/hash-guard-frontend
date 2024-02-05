import { useState } from "react";
import { Link } from "react-router-dom";
import { Stack, Typography } from "@mui/material";
import { styled } from '@mui/material/styles';

import { CustomPasswordField } from "../../components/input/customPasswordField";
import { CustomCheckbox } from "../../components/input/customCheckbox";
import { ActiveButton } from "../../components/button/customButton";

interface CreatePasswordProps {
    nextStep: any
}

export const CreatePrivatePassword = ({ nextStep }: CreatePasswordProps) => {
    const [passValue, setPassValue] = useState<string>("");
    const [confirmPassValue, setConfirmPassValue] = useState<string>("");
    const [agreeTerms, setAgreeTerms] = useState<boolean>(false);

    const onCreateWallet = () => {
        if (agreeTerms) nextStep(passValue);
    }

    return (
        <>
            <Typography variant="h1">
                Private password
            </Typography>

            <Typography variant="h5">
                This private password will unlock your MetaMask wallet only on this device. MetaMask can not recover this private password.
            </Typography>

            <Stack width={350} gap={2} direction="column" position="relative">
                <PasswordShow>
                    <Typography variant="h6">Show</Typography>
                </PasswordShow>

                <CustomPasswordField type="password"
                    onChange={({ target }: any) => { setPassValue(target.value) }}
                    label="private password (8 characters min)"
                    value={passValue}
                />

                <CustomPasswordField type="password"
                    onChange={({ target }: any) => { setConfirmPassValue(target.value) }}
                    label="Confirm password" value={confirmPassValue}
                    confirmPass={true} password={passValue}
                />
            </Stack>

            <Stack width={350} gap={1} direction="row" alignItems="start">
                <CustomCheckbox checked={agreeTerms}
                    inputProps={{ 'aria-label': 'Checkbox demo' }}
                    onChange={({ target }: any) => { setAgreeTerms(target.checked) }}
                />

                <Typography variant="h5" textAlign="start">
                    I understand that MetaMask cannot recover this password for me. <Link to="/">Learn more</Link>
                </Typography>
            </Stack>

            <ActiveButton width={300} disabled={!agreeTerms} onClick={onCreateWallet}>
                <Typography variant="h4">Create a new wallet</Typography>
            </ActiveButton>
        </>
    )
}

const PasswordShow = styled(Stack)(({ theme }) => ({
    right: 0,
    position: "absolute",
    cursor: "pointer",

    h6: {
        color: theme.palette.common.primaryMain,
    }
}))