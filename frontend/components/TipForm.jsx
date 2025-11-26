import { useState } from 'react';
import { ethers } from 'ethers';
import { toast } from 'react-toastify';
import { CONTRACT_ADDRESS, TIPJAR_ABI } from '../utils/contract';

export default function TipForm({ provider, account }) {
    const [message, setMessage] = useState('');
    const [amount, setAmount] = useState('');
    const [loading, setLoading] = useState(false);

    const sendTip = async (e) => {
        e.preventDefault();
        if (!provider || !account) {
            toast.error("Please connect your wallet first!");
            return;
        }

        if (!message || !amount) {
            toast.error("Please fill in all fields");
            return;
        }

        try {
            setLoading(true);
            const signer = provider.getSigner();
            const contract = new ethers.Contract(CONTRACT_ADDRESS, TIPJAR_ABI, signer);

            const tx = await contract.tip(message, {
                value: ethers.utils.parseEther(amount)
            });

            toast.info("Transaction sent! Waiting for confirmation...");

            await tx.wait();

            toast.success("Tip sent successfully!");
            setMessage('');
            setAmount('');
            // Ideally trigger a refresh of the memo list here
        } catch (error) {
            console.error(error);
            toast.error("Transaction failed: " + (error.reason || error.message));
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="card">
            <h2 className="text-xl font-bold mb-4">Send a Tip</h2>
            <form onSubmit={sendTip}>
                <div>
                    <label className="block text-sm font-medium">Message</label>
                    <textarea
                        className="input-field"
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Say something nice..."
                        maxLength={256}
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium">Amount (ETH)</label>
                    <input
                        type="number"
                        step="0.001"
                        className="input-field"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        placeholder="0.01"
                    />
                </div>
                <button
                    type="submit"
                    className="btn-primary w-full"
                    disabled={loading}
                >
                    {loading ? 'Sending...' : 'Send Tip'}
                </button>
            </form>
        </div>
    );
}
