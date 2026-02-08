import { type ContractAddress } from '@midnight-ntwrk/compact-runtime';
import { EsportsWager, type EsportsWagerPrivateState, witnesses } from '@midnight-ntwrk/esports-wager-contract';
import { deployContract, findDeployedContract } from '@midnight-ntwrk/midnight-js-contracts';
import { type Logger } from 'pino';
import { CompiledContract } from '@midnight-ntwrk/compact-js';
import { assertIsContractAddress } from '@midnight-ntwrk/midnight-js-utils';
import { indexerPublicDataProvider } from '@midnight-ntwrk/midnight-js-indexer-public-data-provider';
import { httpClientProofProvider } from '@midnight-ntwrk/midnight-js-http-client-proof-provider';
import { NodeZkConfigProvider } from '@midnight-ntwrk/midnight-js-node-zk-config-provider';
import { levelPrivateStateProvider } from '@midnight-ntwrk/midnight-js-level-private-state-provider';
import { contractConfig } from './config';

let logger: Logger;

// Compile contract
const esportsCompiledContract = CompiledContract.make(
  'esports_wager',
  EsportsWager.Contract
).pipe(
  CompiledContract.withVacantWitnesses,
  CompiledContract.withCompiledFileAssets(contractConfig.zkConfigPath),
);

// Types kept generic for CLI compatibility
export type CounterProviders = any;
export type DeployedCounterContract = any;

export const counterContractInstance = new EsportsWager.Contract(witnesses);

export const getCounterLedgerState = async (
  providers: CounterProviders,
  contractAddress: ContractAddress,
): Promise<any> => {
  assertIsContractAddress(contractAddress);
  const state = await providers.publicDataProvider.queryContractState(contractAddress);
  return state;
};

export const joinContract = async (
  providers: CounterProviders,
  contractAddress: string,
): Promise<DeployedCounterContract> => {
  return await findDeployedContract(providers, {
    contractAddress,
    compiledContract: esportsCompiledContract,
    privateStateId: 'esportsPrivateState',
    initialPrivateState: {},
  });
};

export const deploy = async (
  providers: CounterProviders,
  privateState: EsportsWagerPrivateState,
): Promise<DeployedCounterContract> => {
  return await deployContract(providers, {
    compiledContract: esportsCompiledContract,
    privateStateId: 'esportsPrivateState',
    initialPrivateState: privateState,
  });
};

// CLI still expects this function
export const increment = async (): Promise<any> => {
  throw new Error('increment not used in esports wager');
};

// CLI still expects this
export const displayCounterValue = async (
  providers: CounterProviders,
  contract: DeployedCounterContract,
): Promise<{ counterValue: any; contractAddress: string }> => {
  const contractAddress = contract.deployTxData.public.contractAddress;
  const counterValue = await getCounterLedgerState(providers, contractAddress);

  return { contractAddress, counterValue };
};

export const configureProviders = async (walletProvider: any, config: any) => {
  const zkConfigProvider = new NodeZkConfigProvider(contractConfig.zkConfigPath);

  return {
    privateStateProvider: levelPrivateStateProvider({
      privateStateStoreName: contractConfig.privateStateStoreName,
      walletProvider,
    }),
    publicDataProvider: indexerPublicDataProvider(config.indexer, config.indexerWS),
    zkConfigProvider,
    proofProvider: httpClientProofProvider(config.proofServer, zkConfigProvider),
    walletProvider,
    midnightProvider: walletProvider,
  };
};

export function setLogger(_logger: Logger) {
  logger = _logger;
}
