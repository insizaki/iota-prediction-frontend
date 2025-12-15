import { IotaClient, getFullnodeUrl } from '@iota/iota-sdk/client';

export const PACKAGE_ID = "0x088fd853003181b670522f9d16504834472e847b086021d395cddd374d6582fd";
export const MODULE_NAME = "prediction_market";
export const NETWORK = "testnet"; // Assumption based on workshop

export const client = new IotaClient({
    url: getFullnodeUrl(NETWORK),
});

export interface Market {
    id: { id: string };
    question: string;
    option_a: string;
    option_b: string;
    deadline: string;
    creator: string;
    is_resolved: boolean;
    winning_option: number;
    pool: { value: string };
    total_stake_a: string;
    total_stake_b: string;
}

export async function getMarkets(): Promise<Market[]> {
    // 1. Fetch MarketCreated events
    const events = await client.queryEvents({
        query: {
            MoveModule: {
                package: PACKAGE_ID,
                module: MODULE_NAME,
            }
        },
        limit: 50,
        order: "descending"
    });

    // 2. Extract market IDs from events
    const marketIds = events.data.map(event => {
        const parsedJson = event.parsedJson as { market_id?: string };
        return parsedJson?.market_id;
    }).filter((id): id is string => !!id);

    const uniqueIds = [...new Set(marketIds)];

    if (uniqueIds.length === 0) return [];

    // 3. Fetch the actual up-to-date market objects
    const objects = await client.multiGetObjects({
        ids: uniqueIds,
        options: {
            showContent: true,
        }
    });

    // 4. Parse and return valid markets
    return objects
        .map(obj => {
            if (obj.data?.content?.dataType === 'moveObject') {
                return obj.data.content.fields as unknown as Market;
            }
            return null;
        })
        .filter((market): market is Market => market !== null);
}

export async function getMarket(marketId: string): Promise<Market | null> {
    const result = await client.getObject({
        id: marketId,
        options: {
            showContent: true,
        }
    });

    if (result.data?.content?.dataType === 'moveObject') {
        return result.data.content.fields as unknown as Market;
    }
    return null;
}
export interface UserVote {
    id: { id: string };
    market_id: string;
    chosen_option: number;
    stake_amount: string;
}

export async function getUserVotes(userAddress: string): Promise<UserVote[]> {
    const { data } = await client.getOwnedObjects({
        owner: userAddress,
        filter: {
            StructType: `${PACKAGE_ID}::${MODULE_NAME}::UserVote`
        },
        options: {
            showContent: true,
        }
    });

    return data.map(obj => {
        if (obj.data?.content?.dataType === 'moveObject') {
            return obj.data.content.fields as unknown as UserVote;
        }
        return null;
    }).filter((vote): vote is UserVote => vote !== null);
}
