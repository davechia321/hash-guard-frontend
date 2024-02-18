import { fireEvent, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect'
import { Provider, useGlobalContext } from '../../provider';
import { UseAccounts } from '.';
import { displayString } from '../../utils';

const TestCompement = () => {
    const [state] = useGlobalContext()
    const { saveAccounts } = UseAccounts();

    const testSaveAccount = () => {
        const testAccounts: EncryptedAccount[] = [{
            name: "testAccount",
            isImported: false,
            publicKey: "test",
            encryptedPrivateKey: "test private key",
            balance: {},
            importedTokens: {}
        }]
        saveAccounts(testAccounts)
    }
    return (
        <div>
            <p data-testid="account-display">{displayString(state.accounts)}</p>
            <button data-testid="save-accounts-button" onClick={testSaveAccount}>
                Increment
            </button>
        </div>
    )
}

describe('use account component test', () => {
    it('load and store account data', async () => {
        const { getByTestId } = render(
            <Provider>
                <TestCompement />
            </Provider>
        );
        const accountDisplay = getByTestId('account-display');
        const saveAccountsButton = getByTestId('save-accounts-button');

        console.log(accountDisplay.textContent)
        fireEvent.click(saveAccountsButton);
        console.log(accountDisplay.textContent)
    })
})