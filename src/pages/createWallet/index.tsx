import { useState } from "react";
import { useGlobalContext } from "../../provider"
import { Step, Stepper, Typography } from "@mui/material";

import { ComponentContainer, ComponentWrapper } from "../../components/styles";
import { CustomStepConnector, CustomStepIcon, CustomStepLabel } from "../../components/step/customStep";

import { CreatePassword } from "./createPassword";
import { CreatePrivatePassword } from "./createPrivatePassword";
import { SaveEncryptedKey } from "./SaveEncryptedKey";
import { KeyManager } from "../../utils/keyManager";

const steps = [
    'Create password',
    'Private password',
    'Save encrypted wallet key',
]

export const CreateWallet = () => {
    const [state, { dispatch }] = useGlobalContext();
    const [step, setStep] = useState<number>(0);
    const [encryptedData, setEncryptedData] = useState<any>();

    const onFirstStepFinish = (unlockPassword: string) => {
        dispatch({
            type: 'unlockPassword',
            payload: unlockPassword
        })
        setStep(1);
    }

    const onSecondStepFinish = (privatePassword: string) => {
        const createNewWallet = KeyManager.createEncryptedWalletData({ name: 'Account1', unlockPassword: state.unlockPassword, privatePassword: privatePassword });
        setEncryptedData(createNewWallet);
        dispatch({
            type: 'privatePassword',
            payload: privatePassword
        })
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
                    <SaveEncryptedKey encryptedData={encryptedData} />
                )}
            </ComponentContainer>
        </ComponentWrapper>
    )
}