"use client";

import { useState } from 'react';
import { useSignAndExecuteTransaction, useCurrentAccount } from '@iota/dapp-kit';
import { Transaction } from '@iota/iota-sdk/transactions';
import { PACKAGE_ID, MODULE_NAME, Market } from '../lib/iota';
import { X, Loader2, Trophy } from 'lucide-react';

interface ResolveMarketModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSuccess: () => void;
    market: Market;
}

export default function ResolveMarketModal({ isOpen, onClose, onSuccess, market }: ResolveMarketModalProps) {
    const account = useCurrentAccount();
    const { mutate: signAndExecuteTransaction } = useSignAndExecuteTransaction();

    const [winningOption, setWinningOption] = useState<number | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    if (!isOpen) return null;

    const handleSubmit = async () => {
        if (!account || winningOption === null) return;

        setIsLoading(true);

        try {
            const tx = new Transaction();

            tx.moveCall({
                target: `${PACKAGE_ID}::${MODULE_NAME}::resolve_market`,
                arguments: [
                    tx.object(market.id.id),
                    tx.pure.u8(winningOption),
                ],
            });

            signAndExecuteTransaction(
                {
                    transaction: tx,
                },
                {
                    onSuccess: (result) => {
                        console.log('Market resolved', result);
                        setWinningOption(null);
                        onSuccess();
                        onClose();
                    },
                    onError: (error) => {
                        console.error('Failed to resolve market', error);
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

            <div className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl p-8 transform transition-all scale-100">
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 p-2 text-indigo-300 hover:text-indigo-900 transition-colors rounded-full hover:bg-indigo-50"
                >
                    <X className="w-6 h-6" />
                </button>

                <div className="flex items-center gap-3 mb-2">
                    <Trophy className="w-8 h-8 text-yellow-500" />
                    <h2 className="text-2xl font-bold text-indigo-950">Resolve Market</h2>
                </div>
                <p className="text-indigo-900/50 mb-6 text-sm">Select the winning outcome.</p>

                <div className="bg-indigo-50/50 p-4 rounded-xl mb-6">
                    <p className="font-bold text-indigo-900 mb-1">{market.question}</p>
                </div>

                <div className="space-y-3 mb-8">
                    <button
                        onClick={() => setWinningOption(0)}
                        className={`w-full p-4 rounded-xl border-2 font-bold transition-all flex justify-between items-center ${winningOption === 0
                                ? 'border-pink-500 bg-pink-50 text-pink-700'
                                : 'border-indigo-50 text-indigo-900 hover:border-pink-200'
                            }`}
                    >
                        <span>Option A: {market.option_a}</span>
                        {winningOption === 0 && <span className="text-xl">✅</span>}
                    </button>

                    <button
                        onClick={() => setWinningOption(1)}
                        className={`w-full p-4 rounded-xl border-2 font-bold transition-all flex justify-between items-center ${winningOption === 1
                                ? 'border-indigo-500 bg-indigo-50 text-indigo-700'
                                : 'border-indigo-50 text-indigo-900 hover:border-indigo-200'
                            }`}
                    >
                        <span>Option B: {market.option_b}</span>
                        {winningOption === 1 && <span className="text-xl">✅</span>}
                    </button>
                </div>

                <button
                    onClick={handleSubmit}
                    disabled={isLoading || winningOption === null || !account}
                    className="w-full py-4 bg-gradient-to-r from-yellow-400 to-orange-500 text-white rounded-xl font-bold text-lg shadow-lg hover:shadow-orange-500/30 hover:-translate-y-1 active:translate-y-0 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center gap-2"
                >
                    {isLoading ? (
                        <>
                            <Loader2 className="w-5 h-5 animate-spin" /> Resolving...
                        </>
                    ) : (
                        "🏆 Confirm Winner"
                    )}
                </button>
            </div>
        </div>
    );
}
