import Head from 'next/head';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import { ethers } from 'ethers';
import ConnectButton from '../components/ConnectButton';
import TipForm from '../components/TipForm';
import MemoList from '../components/MemoList';
import { CONTRACT_ADDRESS, TIPJAR_ABI } from '../utils/contract';
import { toast } from 'react-toastify';

export default function Home() {
    const [provider, setProvider] = useState(null);
    const [account, setAccount] = useState('');
    const [memos, setMemos] = useState([]);
    const [isOwner, setIsOwner] = useState(false);

    const fetchMemos = async (providerOrSigner) => {
        try {
            const contract = new ethers.Contract(CONTRACT_ADDRESS, TIPJAR_ABI, providerOrSigner);
            const data = await contract.getMemos();
            // Clone and reverse to show newest first
            const formattedMemos = [...data].reverse().map(memo => ({
                from: memo.from,
                timestamp: memo.timestamp.toNumber(),
                message: memo.message,
                amount: memo.amount
            }));
            setMemos(formattedMemos);
        } catch (error) {
            console.error("Error fetching memos:", error);
        }
    };

    const checkOwner = async (provider, account) => {
        try {
            const contract = new ethers.Contract(CONTRACT_ADDRESS, TIPJAR_ABI, provider);
            const owner = await contract.owner();
            if (owner.toLowerCase() === account.toLowerCase()) {
                setIsOwner(true);
            }
        } catch (error) {
            console.error("Error checking owner:", error);
        }
    }

    const handleConnect = (newProvider, newAccount) => {
        setProvider(newProvider);
        setAccount(newAccount);
        fetchMemos(newProvider);
        checkOwner(newProvider, newAccount);
    };

    const withdraw = async () => {
        if (!provider) return;
        try {
            const signer = provider.getSigner();
            const contract = new ethers.Contract(CONTRACT_ADDRESS, TIPJAR_ABI, signer);
            const tx = await contract.withdraw();
            await tx.wait();
            toast.success("Funds withdrawn successfully!");
        } catch (error) {
            console.error(error);
            toast.error("Withdrawal failed");
        }
    };

    // Initial fetch if provider exists (e.g. read-only)
    useEffect(() => {
        // Could set up a read-only provider here if desired
    }, []);

    return (
        <div className="min-h-screen py-10 px-4 sm:px-6 lg:px-8">
            <Head>
                <title>TipJar dApp</title>
                <meta name="description" content="Send ETH tips with a message" />
                <link rel="icon" href="/favicon.ico" />
            </Head>

            <main className="max-w-4xl mx-auto">
                <div className="text-center mb-10">
                    <h1 className="text-4xl font-extrabold mb-2">TipJar dApp</h1>
                    <p className="text-xl text-gray-600 dark:text-gray-300">Support the creator with ETH and a message!</p>
                </div>

                <div className="flex justify-end mb-6">
                    <ConnectButton onConnect={handleConnect} />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                        <div className="card mb-6">
                            <h2 className="text-xl font-bold mb-4">Preview</h2>
                            <div className="relative w-full h-64 rounded overflow-hidden">
                                <Image
                                    src="/images/ui-screenshot.png"
                                    alt="UI Preview"
                                    fill
                                    style={{ objectFit: "cover" }}
                                />
                            </div>
                        </div>
                        <TipForm provider={provider} account={account} />

                        {isOwner && (
                            <div className="card mt-4 border-2 border-yellow-500">
                                <h2 className="text-xl font-bold mb-2 text-yellow-600">Owner Zone</h2>
                                <button onClick={withdraw} className="btn-primary bg-yellow-600 hover:bg-yellow-700 w-full">
                                    Withdraw Funds
                                </button>
                            </div>
                        )}
                    </div>

                    <div>
                        <MemoList memos={memos} />
                    </div>
                </div>
            </main>
        </div>
    )
}
