import React, { useState } from "react";
import { Stack, Typography } from "@mui/material";
import { styled } from "@mui/material/styles";
import { ComponentContainer, ComponentWrapper } from "../components/styles";
import { CustomCheckbox } from "../components/input/customCheckbox";
import { Link, useNavigate } from "react-router-dom";
import { welcomeImg } from "../assets/image";
import { ActiveButton, OutlineButton } from "../components/button/customButton";

const RestoreWallet = () => {
	const navigate = useNavigate();
	const [agreeTerms, setAgreeTerms] = useState<boolean>(false);

	const onRestoreOnline = () => {
		if (agreeTerms) navigate("/restoreonline");
	}

	const onRestoreFile = () => {
		if (agreeTerms) navigate("/restorefile");
	}


	return (
		<ComponentWrapper>
			<ComponentContainer alignItems="center">
				<Typography variant="h1">
					Select Restore Wallet Type
				</Typography>

				<Typography variant="h4">
					Trusted by millions, MetaMask is a secure wallet making the world of web3 accessible to all. Trusted by millions, MetaMask is a secure wallet making the world of web3 accessible to all.
				</Typography>

				<img alt="" src={welcomeImg} />

				<Stack gap={1} direction="row" alignItems="center">
					<CustomCheckbox checked={agreeTerms}
						inputProps={{ 'aria-label': 'Checkbox demo' }}
						onChange={({ target }: any) => { setAgreeTerms(target.checked) }}
					/>

					<Typography variant="h5">
						I agree to MetaMask's <Link to="/">Terms of use</Link>
					</Typography>
				</Stack>

				<ActiveButton width={350} disabled={!agreeTerms} onClick={onRestoreOnline}>
					<Typography variant="h4">Restore form Online</Typography>
				</ActiveButton>

				<OutlineButton width={350} disabled={!agreeTerms} onClick={onRestoreFile}>
					<Typography variant="h4">Restore from file</Typography>
				</OutlineButton>
			</ComponentContainer>
		</ComponentWrapper>
	)
}

export { RestoreWallet };