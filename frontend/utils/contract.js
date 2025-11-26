import TipJarArtifact from '../../artifacts/contracts/TipJar.sol/TipJar.json';

export const CONTRACT_ADDRESS = process.env.NEXT_PUBLIC_CONTRACT_ADDRESS || "0x0000000000000000000000000000000000000000";
export const TIPJAR_ABI = TipJarArtifact.abi;
