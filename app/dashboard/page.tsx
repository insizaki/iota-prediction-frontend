"use client";

import { useEffect, useState, useCallback } from 'react';
import { getMarkets, Market, getUserVotes, UserVote, PACKAGE_ID, MODULE_NAME } from '../lib/iota';
import { ConnectButton, useCurrentAccount, useSignAndExecuteTransaction } from '@iota/dapp-kit';
import { Transaction } from "@iota/iota-sdk/transactions";
import CreateMarketModal from './CreateMarketModal';
import ResolveMarketModal from './ResolveMarketModal';
import VoteMarketModal from './VoteMarketModal';

export default function Dashboard() {
    const account = useCurrentAccount();
    const [markets, setMarkets] = useState<Market[]>([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [resolvingMarket, setResolvingMarket] = useState<Market | null>(null);
    const [votingMarket, setVotingMarket] = useState<Market | null>(null);
    const [votingOption, setVotingOption] = useState<number | null>(null);
    const [userVotes, setUserVotes] = useState<{ [marketId: string]: UserVote }>({});

    const { mutate: signAndExecuteTransaction } = useSignAndExecuteTransaction();

    const fetchMarkets = useCallback(async () => {
        try {
            const fetchedMarkets = await getMarkets();
            setMarkets(fetchedMarkets);
        } catch (e) {
            console.error("Failed to fetch markets", e);
        } finally {
            setLoading(false);
        }
    }, []);

    const fetchUserVotes = useCallback(async () => {
        if (!account?.address) return;
        try {
            const votes = await getUserVotes(account.address);
            const votesMap: { [marketId: string]: UserVote } = {};
            votes.forEach(vote => {
                votesMap[vote.market_id] = vote;
            });
            setUserVotes(votesMap);
        } catch (error) {
            console.error("Error fetching votes:", error);
        }
    }, [account]);

    useEffect(() => {
        fetchMarkets();
        fetchUserVotes(); // Initial fetch for user votes
        const interval = setInterval(() => {
            fetchMarkets();
            fetchUserVotes();
        }, 5000); // Poll every 5 seconds
        return () => clearInterval(interval);
    }, [fetchMarkets, fetchUserVotes]);

    useEffect(() => {
        fetchUserVotes();
    }, [fetchUserVotes]);

    const handleClaimReward = (market: Market, userVote: UserVote) => {
        const tx = new Transaction();
        tx.moveCall({
            target: `${PACKAGE_ID}::${MODULE_NAME}::claim_reward`,
            arguments: [
                tx.object(market.id.id),
                tx.object(userVote.id.id),
            ],
        });

        signAndExecuteTransaction(
            { transaction: tx },
            {
                onSuccess: () => {
                    alert("Reward claimed successfully!");
                    fetchMarkets();
                    fetchUserVotes();
                },
                onError: (error) => {
                    console.error("Claim error:", error);
                    alert("Failed to claim reward. See console for details.");
                },
            }
        );
    };

    return (
        <div className="min-h-screen bg-white">
            <CreateMarketModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSuccess={() => fetchMarkets()}
            />

            <nav className="sticky top-0 z-50 w-full backdrop-blur-md bg-white/70 border-b border-indigo-50/50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16 items-center">
                        <div className="flex-shrink-0 flex items-center gap-2">
                            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-pink-500 to-violet-600 flex items-center justify-center text-white font-bold text-lg">
                                R
                            </div>
                            <span className="font-bold text-xl tracking-tight text-indigo-950">Ramal.in</span>
                        </div>
                        <div>
                            <ConnectButton />
                        </div>
                    </div>
                </div>
            </nav>

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-4">
                    <div>
                        <h1 className="text-4xl font-extrabold text-indigo-950 tracking-tight">Active Markets 🔮</h1>
                        <p className="text-indigo-900/60 mt-2">Place your bets on the latest events.</p>
                    </div>
                    <button
                        onClick={() => setIsModalOpen(true)}
                        className="bg-gradient-to-r from-pink-500 to-violet-600 text-white px-6 py-3 rounded-full font-bold shadow-lg hover:shadow-xl transition-all hover:-translate-y-0.5"
                    >
                        + Create New Market
                    </button>
                </div>

                {loading && markets.length === 0 ? (
                    <div className="flex flex-col justify-center items-center h-64 gap-4">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
                        <p className="text-indigo-900/40 animate-pulse">Scanning the future...</p>
                    </div>
                ) : markets.length === 0 ? (
                    <div className="text-center py-24 bg-blue-50/30 rounded-3xl border border-indigo-50 border-dashed">
                        <div className="text-6xl mb-4">🌪️</div>
                        <h3 className="text-xl font-bold text-indigo-900 mb-2">No active markets yet</h3>
                        <p className="text-indigo-900/60">Be the first to predict the future!</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {markets.map((market) => {
                            const deadlineMs = Number(market.deadline) * 1000;
                            const isActive = Date.now() < deadlineMs;
                            const totalPool = Number(market.pool?.value || 0) / 1_000_000_000;
                            const stakeA = Number(market.total_stake_a) / 1_000_000_000;
                            const stakeB = Number(market.total_stake_b) / 1_000_000_000;
                            const totalStake = stakeA + stakeB;

                            const percentA = totalStake > 0 ? (stakeA / totalStake) * 100 : 50;
                            const percentB = totalStake > 0 ? (stakeB / totalStake) * 100 : 50;

                            return (
                                <div key={market.id.id} className="group bg-white rounded-3xl p-6 border border-indigo-50 shadow-sm hover:shadow-xl hover:shadow-indigo-500/10 transition-all duration-300">
                                    <div className="flex justify-between items-start mb-4">
                                        {isActive ? (
                                            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-green-50 text-green-600 rounded-full text-xs font-bold uppercase tracking-wide border border-green-100">
                                                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                                                Active
                                            </span>
                                        ) : (
                                            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-gray-100 text-gray-500 rounded-full text-xs font-bold uppercase tracking-wide">
                                                Ended
                                            </span>
                                        )}
                                        <span className="text-xs text-indigo-900/40 font-medium bg-indigo-50/50 px-2 py-1 rounded-lg">
                                            {new Date(deadlineMs).toLocaleDateString()}
                                        </span>
                                    </div>

                                    <h3 className="text-xl font-bold text-indigo-950 mb-6 leading-snug line-clamp-3 h-20">
                                        {market.question}
                                    </h3>

                                    <div className="bg-indigo-50/30 rounded-2xl p-4 mb-6">
                                        <div className="flex justify-between text-sm font-bold text-indigo-900/70 mb-2">
                                            <span>Current Pool</span>
                                            <span className="text-indigo-950">
                                                {totalPool.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 9 })} IOTA
                                            </span>
                                        </div>
                                        <div className="h-3 bg-white rounded-full overflow-hidden flex shadow-inner">
                                            <div className="h-full bg-gradient-to-r from-pink-500 to-rose-500 transition-all duration-500" style={{ width: `${percentA}% ` }}></div>
                                            <div className="h-full bg-gradient-to-r from-indigo-500 to-blue-500 transition-all duration-500" style={{ width: `${percentB}% ` }}></div>
                                        </div>
                                        <div className="flex justify-between text-xs font-bold mt-2">
                                            <span className="text-pink-600 truncate max-w-[45%]">{market.option_a} ({Math.round(percentA)}%)</span>
                                            <span className="text-indigo-600 truncate max-w-[45%] text-right">{market.option_b} ({Math.round(percentB)}%)</span>
                                        </div>
                                    </div>

                                    <div className="mt-6 flex gap-2">
                                        {market.is_resolved ? (
                                            <>
                                                {userVotes[market.id.id] && Number(userVotes[market.id.id].chosen_option) === market.winning_option ? (
                                                    <button
                                                        onClick={() => handleClaimReward(market, userVotes[market.id.id])}
                                                        className="w-full bg-gradient-to-r from-yellow-400 to-orange-500 text-white font-bold py-3 px-4 rounded-xl hover:shadow-lg hover:shadow-orange-500/20 active:scale-95 transition-all flex items-center justify-center gap-2 animate-pulse"
                                                    >
                                                        🎉 Claim Reward
                                                    </button>
                                                ) : (
                                                    <div className="w-full bg-gray-100 text-gray-400 font-bold py-3 px-4 rounded-xl text-center border border-gray-200">
                                                        Market Resolved (Option {market.winning_option === 0 ? "A" : "B"} Won)
                                                    </div>
                                                )}
                                            </>
                                        ) : !isActive ? (
                                            <div className="w-full bg-gray-100 text-gray-400 font-bold py-3 px-4 rounded-xl text-center border border-gray-200">
                                                Awaiting Resolution
                                            </div>
                                        ) : (
                                            <>
                                                <button
                                                    onClick={() => {
                                                        setVotingMarket(market);
                                                        setVotingOption(0);
                                                    }}
                                                    className="flex-1 bg-pink-50 text-pink-600 font-bold py-3 px-4 rounded-xl hover:bg-pink-100 active:scale-95 transition-all border border-pink-100"
                                                >
                                                    Vote {market.option_a}
                                                </button>
                                                <button
                                                    onClick={() => {
                                                        setVotingMarket(market);
                                                        setVotingOption(1);
                                                    }}
                                                    className="flex-1 bg-indigo-50 text-indigo-600 font-bold py-3 px-4 rounded-xl hover:bg-indigo-100 active:scale-95 transition-all border border-indigo-100"
                                                >
                                                    Vote {market.option_b}
                                                </button>
                                            </>
                                        )}
                                    </div>

                                    {account?.address === market.creator && !market.is_resolved && (
                                        <div className="mt-4 pt-4 border-t border-indigo-50">
                                            <button
                                                onClick={() => setResolvingMarket(market)}
                                                className="w-full flex items-center justify-center gap-2 text-indigo-900/40 hover:text-indigo-600 font-bold text-sm transition-colors py-2"
                                            >
                                                👑 Resolve Market
                                            </button>
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                )}
            </main>

            {resolvingMarket && (
                <ResolveMarketModal
                    isOpen={!!resolvingMarket}
                    market={resolvingMarket}
                    onClose={() => setResolvingMarket(null)}
                    onSuccess={() => {
                        setResolvingMarket(null);
                        fetchMarkets();
                    }}
                />
            )}

            {votingMarket && votingOption !== null && (
                <VoteMarketModal
                    isOpen={!!votingMarket}
                    market={votingMarket}
                    optionIndex={votingOption}
                    onClose={() => {
                        setVotingMarket(null);
                        setVotingOption(null);
                    }}
                    onSuccess={() => {
                        setVotingMarket(null);
                        setVotingOption(null);
                        fetchMarkets();
                    }}
                />
            )}
        </div>
    );
}
