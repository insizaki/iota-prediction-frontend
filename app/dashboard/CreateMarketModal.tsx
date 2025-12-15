"use client";

import { useState } from 'react';
import { useSignAndExecuteTransaction, useCurrentAccount } from '@iota/dapp-kit';
import { Transaction } from '@iota/iota-sdk/transactions';
import { PACKAGE_ID, MODULE_NAME } from '../lib/iota';
import { X, Loader2 } from 'lucide-react';

interface CreateMarketModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSuccess: () => void;
}

export default function CreateMarketModal({ isOpen, onClose, onSuccess }: CreateMarketModalProps) {
    const account = useCurrentAccount();
    const { mutate: signAndExecuteTransaction } = useSignAndExecuteTransaction();

    const [question, setQuestion] = useState("");
    const [optionA, setOptionA] = useState("Yes");
    const [optionB, setOptionB] = useState("No");
    const [deadline, setDeadline] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    if (!isOpen) return null;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!account) {
            alert("Please connect your wallet first");
            return;
        }

        setIsLoading(true);

        try {
            const tx = new Transaction();
            const deadlineDate = new Date(deadline);
            // Convert to seconds for Move
            const deadlineSeconds = Math.floor(deadlineDate.getTime() / 1000);

            tx.moveCall({
                target: `${PACKAGE_ID}::${MODULE_NAME}::create_market`,
                arguments: [
                    tx.pure.string(question),
                    tx.pure.string(optionA),
                    tx.pure.string(optionB),
                    tx.pure.u64(deadlineSeconds),
                ],
            });

            signAndExecuteTransaction(
                {
                    transaction: tx,
                },
                {
                    onSuccess: (result) => {
                        console.log('Market created', result);
                        setQuestion("");
                        setOptionA("Yes");
                        setOptionB("No");
                        setDeadline("");
                        onSuccess();
                        onClose();
                    },
                    onError: (error) => {
                        console.error('Failed to create market', error);
                        alert(`Failed: ${error.message}`);
                    }
                }
            );
        } catch (error: unknown) {
            const errorMessage = error instanceof Error ? error.message : String(error);
            console.error(errorMessage);
            alert(errorMessage);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
            <div className="absolute inset-0 bg-indigo-950/60 backdrop-blur-sm transition-opacity" onClick={onClose} />

            <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl p-8 transform transition-all scale-100">
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 p-2 text-indigo-300 hover:text-indigo-900 transition-colors rounded-full hover:bg-indigo-50"
                >
                    <X className="w-6 h-6" />
                </button>

                <h2 className="text-2xl font-bold text-indigo-950 mb-1">Create New Market 🔮</h2>
                <p className="text-indigo-900/50 mb-8 text-sm">Ask anything and let the market decide.</p>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-sm font-bold text-indigo-950 mb-2">Question</label>
                        <input
                            type="text"
                            required
                            placeholder="e.g. Will Bitcoin hit $100k?"
                            className="w-full px-4 py-3 rounded-xl border-2 border-indigo-100 focus:border-pink-500 focus:ring-4 focus:ring-pink-500/10 outline-none transition-all placeholder:text-indigo-300 font-medium text-indigo-950"
                            value={question}
                            onChange={(e) => setQuestion(e.target.value)}
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-bold text-indigo-950 mb-2">Option A</label>
                            <input
                                type="text"
                                required
                                className="w-full px-4 py-3 rounded-xl border-2 border-indigo-100 focus:border-pink-500 focus:ring-4 focus:ring-pink-500/10 outline-none transition-all font-medium text-indigo-950"
                                value={optionA}
                                onChange={(e) => setOptionA(e.target.value)}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-indigo-950 mb-2">Option B</label>
                            <input
                                type="text"
                                required
                                className="w-full px-4 py-3 rounded-xl border-2 border-indigo-100 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all font-medium text-indigo-950"
                                value={optionB}
                                onChange={(e) => setOptionB(e.target.value)}
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-bold text-indigo-950 mb-2">Voting Deadline</label>
                        <input
                            type="datetime-local"
                            required
                            className="w-full px-4 py-3 rounded-xl border-2 border-indigo-100 focus:border-purple-500 focus:ring-4 focus:ring-purple-500/10 outline-none transition-all font-medium text-indigo-950"
                            value={deadline}
                            onChange={(e) => setDeadline(e.target.value)}
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={isLoading || !account}
                        className="w-full py-4 bg-gradient-to-r from-pink-500 to-violet-600 text-white rounded-xl font-bold text-lg shadow-lg hover:shadow-pink-500/30 hover:-translate-y-1 active:translate-y-0 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center gap-2"
                    >
                        {isLoading ? (
                            <>
                                <Loader2 className="w-5 h-5 animate-spin" /> Creating...
                            </>
                        ) : !account ? (
                            "Connect Wallet to Create"
                        ) : (
                            "🚀 Ensure Market"
                        )}
                    </button>
                </form>
            </div>
        </div>
    );
}
