import React from "react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Stack, Typography } from "@mui/material";

import { welcomeImg } from "../assets/image";
import { ActiveButton, OutlineButton } from "../components/button/customButton";
import { ComponentContainer, ComponentWrapper } from "../components/styles";
import { CustomCheckbox } from "../components/input/customCheckbox";

const Welcome = () => {
	const navigate = useNavigate();
	const [agreeTerms, setAgreeTerms] = useState<boolean>(false);

	const toCreateWallet = () => {
		if (agreeTerms) navigate("/obboarding")
	}

	const toImportWallet = () => {
		if (agreeTerms) navigate("/restorewallet")
	}

	return (
		<ComponentWrapper>
			<ComponentContainer alignItems="center">
				<Stack gap={1} direction="column">
					<Typography variant="h1">
						Let's get Started
					</Typography>

					<Typography variant="h4">
						Trusted by millions, MetaMask is a secure wallet making the world of web3 accessible to all.
					</Typography>
				</Stack>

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

				<ActiveButton width={300} disabled={!agreeTerms} onClick={toCreateWallet}>
					<Typography variant="h4">Create a new wallet</Typography>
				</ActiveButton>

				<OutlineButton width={300} disabled={!agreeTerms} onClick={toImportWallet}>
					<Typography variant="h4">Import an existing wallet</Typography>
				</OutlineButton>
			</ComponentContainer>
		</ComponentWrapper>
	)
}

export { Welcome };