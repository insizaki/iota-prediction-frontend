"use client";

import { useState } from 'react';
import { useSignAndExecuteTransaction, useCurrentAccount } from '@iota/dapp-kit';
import { Transaction } from '@iota/iota-sdk/transactions';
import { PACKAGE_ID, MODULE_NAME, Market } from '../lib/iota';
import { X, Loader2, Wallet } from 'lucide-react';

interface VoteMarketModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSuccess: () => void;
    market: Market;
    optionIndex: number; // 0 or 1
}

export default function VoteMarketModal({ isOpen, onClose, onSuccess, market, optionIndex }: VoteMarketModalProps) {
    const account = useCurrentAccount();
    const { mutate: signAndExecuteTransaction } = useSignAndExecuteTransaction();

    const [amount, setAmount] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    if (!isOpen) return null;

    const optionName = optionIndex === 0 ? market.option_a : market.option_b;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!account) return;

        setIsLoading(true);

        try {
            const tx = new Transaction();
            // Convert input amount (IOTA) to MIST (nanos)
            // Assuming 9 decimals for IOTA
            const mistAmount = BigInt(Math.floor(Number(amount) * 1_000_000_000));

            // Split gas coin to get the stake
            // Note: In a real app we might want to select a specific coin, but using gas is easiest for UX
            const [stakeCoin] = tx.splitCoins(tx.gas, [tx.pure.u64(mistAmount)]);

            tx.moveCall({
                target: `${PACKAGE_ID}::${MODULE_NAME}::place_vote`,
                arguments: [
                    tx.object(market.id.id),
                    tx.pure.u8(optionIndex),
                    stakeCoin,
                ],
            });

            signAndExecuteTransaction(
                {
                    transaction: tx,
                },
                {
                    onSuccess: (result) => {
                        console.log('Vote placed', result);
                        setAmount("");
                        onSuccess();
                        onClose();
                    },
                    onError: (error) => {
                        console.error('Failed to place vote', error);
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

            <div className="relative w-full max-w-sm bg-white rounded-3xl shadow-2xl p-8 transform transition-all scale-100">
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 p-2 text-indigo-300 hover:text-indigo-900 transition-colors rounded-full hover:bg-indigo-50"
                >
                    <X className="w-6 h-6" />
                </button>

                <h2 className="text-2xl font-bold text-indigo-950 mb-1">Place Your Bet 💸</h2>
                <p className="text-indigo-900/50 mb-6 text-sm">
                    You are betting on <span className="font-bold text-pink-600">{optionName}</span>.
                </p>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-sm font-bold text-indigo-950 mb-2">Stake Amount (IOTA)</label>
                        <div className="relative">
                            <input
                                type="number"
                                required
                                min="0.1"
                                step="0.1"
                                placeholder="0.0"
                                className="w-full pl-4 pr-12 py-3 rounded-xl border-2 border-indigo-100 focus:border-pink-500 focus:ring-4 focus:ring-pink-500/10 outline-none transition-all placeholder:text-indigo-300 font-bold text-xl text-indigo-950"
                                value={amount}
                                onChange={(e) => setAmount(e.target.value)}
                            />
                            <div className="absolute right-4 top-1/2 -translate-y-1/2 text-indigo-900/40 font-bold text-sm">
                                IOTA
                            </div>
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={isLoading || !account || !amount}
                        className="w-full py-4 bg-gradient-to-r from-pink-500 to-violet-600 text-white rounded-xl font-bold text-lg shadow-lg hover:shadow-pink-500/30 hover:-translate-y-1 active:translate-y-0 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center gap-2"
                    >
                        {isLoading ? (
                            <>
                                <Loader2 className="w-5 h-5 animate-spin" /> Confirming...
                            </>
                        ) : !account ? (
                            "Connect Wallet"
                        ) : (
                            "🔥 Place Bet"
                        )}
                    </button>
                </form>
            </div>
        </div>
    );
}
