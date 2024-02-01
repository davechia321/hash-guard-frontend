import React, { useState } from "react";
import { styled } from '@mui/material/styles';
import { Stack, Step, Stepper, Typography } from "@mui/material";

import { ComponentContainer, ComponentWrapper } from "../components/styles";
import { CustomStepConnector, CustomStepIcon, CustomStepLabel } from "../components/step/customStep";
import { CustomPasswordField } from "../components/input/customPasswordField";
import { Link, useNavigate } from "react-router-dom";
import { CustomCheckbox } from "../components/input/customCheckbox";
import { ActiveButton, OutlineButton } from "../components/button/customButton";

interface CreatePasswordProps {
	nextStep: any
}

const steps = [
	'Create password',
	'Private password',
	'Save encrypted wallet key',
]

const CreateWallet = () => {
	const [step, setStep] = useState<number>(0);

	const onFirstStepFinish = (unlockPassword: string) => {
		// console.log(unlockPassword);
		setStep(1);
	}

	const onSecondStepFinish = (privatePassword: string) => {
		// console.log(privatePassword);
		setStep(2);
	}

	return (
		<ComponentWrapper>
			<ComponentContainer alignItems="center">
				<Stepper activeStep={step} alternativeLabel connector={<CustomStepConnector />}>
					{steps.map((label) => (
						<Step key={label}>
							<CustomStepLabel StepIconComponent={CustomStepIcon}>
								<Typography variant="h6">{label}</Typography>
							</CustomStepLabel>
						</Step>
					))}
				</Stepper>

				{step === 0 && (
					<CreatePassword nextStep={onFirstStepFinish} />
				)}

				{step === 1 && (
					<CreatePrivatePassword nextStep={onSecondStepFinish} />
				)}

				{step === 2 && (
					<SaveEncryptedKey />
				)}
			</ComponentContainer>
		</ComponentWrapper>
	)
}

const CreatePassword = ({ nextStep }: CreatePasswordProps) => {
	const [passValue, setPassValue] = useState<string>("");
	const [confirmPassValue, setConfirmPassValue] = useState<string>("");
	const [agreeTerms, setAgreeTerms] = useState<boolean>(false);

	const onCreateWallet = () => {
		if (agreeTerms) nextStep(passValue);
	}

	return (
		<>
			<Typography variant="h1">
				Create password
			</Typography>

			<Typography variant="h5">
				This password will unlock your MetaMask wallet only on this device. MetaMask can not recover this password.
			</Typography>

			<Stack width={350} gap={2} direction="column" position="relative">
				<PasswordShow>
					<Typography variant="h6">Show</Typography>
				</PasswordShow>

				<CustomPasswordField type="password"
					onChange={({ target }: any) => { setPassValue(target.value) }}
					label="New password (8 characters min)"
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

const CreatePrivatePassword = ({ nextStep }: CreatePasswordProps) => {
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

const SaveEncryptedKey = () => {
	const navigate = useNavigate();
	const [agreeTerms, setAgreeTerms] = useState<boolean>(false);

	const onSaveToOnline = () => {
		if (agreeTerms) navigate("/");
	}

	const onDownloadFile = () => {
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

			<ActiveButton width={350} disabled={!agreeTerms} onClick={onSaveToOnline}>
				<Typography variant="h4">Save to online</Typography>
			</ActiveButton>

			<OutlineButton width={350} disabled={!agreeTerms} onClick={onDownloadFile}>
				<Typography variant="h4">Download File</Typography>
			</OutlineButton>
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

export { CreateWallet };