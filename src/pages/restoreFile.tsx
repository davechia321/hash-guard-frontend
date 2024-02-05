import { useState } from "react";
import { Stack, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";

import { ActiveButton, } from "../components/button/customButton";
import { ComponentContainer, ComponentWrapper } from "../components/styles";
import { CustomTextFieldLabel } from "../components/input/customTextField";
import { CustomCheckbox } from "../components/input/customCheckbox";
import { Link } from "react-router-dom";
import { FileSelector } from "../components/input/fileSelector";
import { KeyManager } from "../utils/keyManager";

const RestoreFile = () => {
	const navigate = useNavigate();
	const [agreeTerms, setAgreeTerms] = useState<boolean>(false);
	const [privatePassword, setPrivatePassword] = useState<string>("");
	const [password, setPassword] = useState<string>("");
	const [encryptedData, setEncryptedData] = useState<any>();

	const onRestoreOffline = () => {
		if (password !== '' && privatePassword !== '' && agreeTerms && encryptedData) {
			const decryptedData: any = KeyManager.unlockWalletData(encryptedData, password);
			const decryptedMnemonic = KeyManager.decryptData(String(decryptedData.encryptedMnemonic), privatePassword);
			if (decryptedMnemonic) {
				navigate("/");
			}
		}
	}

	return (
		<ComponentWrapper>
			<ComponentContainer alignItems="center">
				<Typography variant="h1">
					Restore from File
				</Typography>

				<Typography variant="h4">
					Trusted by millions, MetaMask is a secure wallet making the world of web3 accessible to all.
				</Typography>

				<Stack width={350} gap={3} direction="column">
					<FileSelector setEncryptedData={setEncryptedData} />

					<CustomTextFieldLabel type="password" label="Private password"
						onChange={({ target }: any) => { setPrivatePassword(target.value) }}
						value={privatePassword}
					/>

					<CustomTextFieldLabel type="password" label="Unlock password"
						onChange={({ target }: any) => { setPassword(target.value) }}
						value={password}
					/>
				</Stack>

				<Stack width={350} gap={1} direction="row" alignItems="center">
					<CustomCheckbox checked={agreeTerms}
						inputProps={{ 'aria-label': 'Checkbox demo' }}
						onChange={({ target }: any) => { setAgreeTerms(target.checked) }}
					/>

					<Typography variant="h5" textAlign="start">
						I agree to MetaMask's <Link to="/">Terms of use</Link>
					</Typography>
				</Stack>

				<ActiveButton width={350} disabled={!agreeTerms} onClick={onRestoreOffline}>
					<Typography variant="h4">Restore</Typography>
				</ActiveButton>
			</ComponentContainer>
		</ComponentWrapper>
	)
}

export { RestoreFile };