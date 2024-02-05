import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Stack, Typography } from "@mui/material";

import { CustomCheckbox } from "../../components/input/customCheckbox";
import { OutlineButton } from "../../components/button/customButton";
import { saveToFile } from "../../utils";

export const SaveEncryptedKey = ({ encryptedData }: { encryptedData: any }) => {

    const navigate = useNavigate();
    const [agreeTerms, setAgreeTerms] = useState<boolean>(false);

    // const onSaveToOnline = () => {
    // 	if (agreeTerms) navigate("/");
    // }

    const onDownloadFile = () => {
        const jsonData = { encryptedData };
        saveToFile({ jsonData, fileName: 'Wallet' });
        if (agreeTerms) navigate("/");
    }

    return (
        <>
            <Typography variant="h1">
                Save encrypted wallet key
            </Typography>

            <Typography variant="h5">
                This password will unlock your MetaMask wallet only on this device. MetaMask can not recover this password.
            </Typography>

            <Stack width={350} gap={1} direction="row" alignItems="start">
                <CustomCheckbox checked={agreeTerms}
                    inputProps={{ 'aria-label': 'Checkbox demo' }}
                    onChange={({ target }: any) => { setAgreeTerms(target.checked) }}
                />

                <Typography variant="h5" textAlign="start">
                    I understand that MetaMask cannot recover this password for me. <Link to="/">Learn more</Link>
                </Typography>
            </Stack>

            {/* <ActiveButton width={350} disabled={!agreeTerms} onClick={onSaveToOnline}>
				<Typography variant="h4">Save to online</Typography>
			</ActiveButton> */}

            <OutlineButton width={350} disabled={!agreeTerms} onClick={onDownloadFile}>
                <Typography variant="h4">Download File</Typography>
            </OutlineButton>
        </>
    )
}