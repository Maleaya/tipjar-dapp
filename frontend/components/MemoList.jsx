import { format } from 'date-fns';
import { ethers } from 'ethers';

export default function MemoList({ memos }) {
    return (
        <div className="card">
            <h2 className="text-xl font-bold mb-4">Recent Memos</h2>
            <div className="space-y-4">
                {memos.length === 0 ? (
                    <p className="text-gray-500">No tips yet. Be the first!</p>
                ) : (
                    memos.map((memo, index) => (
                        <div key={index} className="border-b border-gray-200 dark:border-gray-700 pb-4 last:border-0">
                            <div className="flex justify-between items-start">
                                <div className="font-semibold text-blue-600 dark:text-blue-400">
                                    {memo.from.substring(0, 6)}...{memo.from.substring(memo.from.length - 4)}
                                </div>
                                <div className="text-sm text-gray-500">
                                    {format(new Date(memo.timestamp * 1000), 'MMM d, yyyy HH:mm')}
                                </div>
                            </div>
                            <p className="mt-1 text-lg">{memo.message}</p>
                            <div className="mt-1 text-sm font-medium text-green-600 dark:text-green-400">
                                Tip: {ethers.utils.formatEther(memo.amount)} ETH
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}
