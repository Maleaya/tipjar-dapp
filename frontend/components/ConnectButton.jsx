import { useState, useEffect } from 'react';
import { ethers } from 'ethers';

export default function ConnectButton({ onConnect }) {
    const [account, setAccount] = useState('');

    const connectWallet = async () => {
        if (window.ethereum) {
            try {
                const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
                setAccount(accounts[0]);
                if (onConnect) onConnect(new ethers.providers.Web3Provider(window.ethereum), accounts[0]);
            } catch (error) {
                console.error("Error connecting wallet:", error);
            }
        } else {
            alert("Please install MetaMask!");
        }
    };

    useEffect(() => {
        if (window.ethereum) {
            window.ethereum.on('accountsChanged', (accounts) => {
                setAccount(accounts[0] || '');
                // Reload page or handle account change
                window.location.reload();
            });

            // Check if already connected
            window.ethereum.request({ method: 'eth_accounts' }).then(accounts => {
                if (accounts.length > 0) {
                    setAccount(accounts[0]);
                    if (onConnect) onConnect(new ethers.providers.Web3Provider(window.ethereum), accounts[0]);
                }
            });
        }
    }, []);

    return (
        <button
            onClick={connectWallet}
            className="btn-primary"
        >
            {account ? `${account.substring(0, 6)}...${account.substring(account.length - 4)}` : 'Connect Wallet'}
        </button>
    );
}
