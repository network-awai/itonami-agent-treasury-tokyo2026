import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for network-awai/itonami-agent-treasury-tokyo2026 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objTreasuryAgent = defineObject({
  apiName: "TreasuryAgent",
  displayName: "Treasury Agent",
  pluralDisplayName: "Treasury Agents",
  description: "An autonomous on-chain agent that manages treasury assets and executes financial operations on behalf of the Itonami protocol.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    agentLabel: str(),
    walletAddress: str(),
    chainId: int(),
    isActive: bool(),
    lastHeartbeat: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRiskScreeningResult = defineObject({
  apiName: "RiskScreeningResult",
  displayName: "Risk Screening Result",
  pluralDisplayName: "Risk Screening Results",
  description: "Outcome of an Intercepta Quick Scan gate evaluation for a payee, classifying risk as clear, risky, or unavailable.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    payeeAddress: str(),
    riskClassification: str(),
    scanTimestamp: ts(),
    isGatePassed: bool(),
    screeningSource: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objUniswapQuotePlan = defineObject({
  apiName: "UniswapQuotePlan",
  displayName: "Uniswap Quote Plan",
  pluralDisplayName: "Uniswap Quote Plans",
  description: "A planned Uniswap v3 WETH-to-USDC swap on Base with pre-flight balance, allowance, minimum-output, recipient, and deadline checks.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    quoteId: str(),
    inputAmount: dbl(),
    outputAmount: dbl(),
    minOutputAmount: dbl(),
    recipientAddress: str(),
    deadline: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEnsV2Registration = defineObject({
  apiName: "EnsV2Registration",
  displayName: "ENSv2 Registration",
  pluralDisplayName: "ENSv2 Registrations",
  description: "An ENSv2 name registration lifecycle on Sepolia, covering approval, commit, and register steps with wallet handoff.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ensName: str(),
    chainId: int(),
    approvalTxHash: str(),
    commitTxHash: str(),
    registerTxHash: str(),
    isComplete: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWalletHandoffEvidence = defineObject({
  apiName: "WalletHandoffEvidence",
  displayName: "Wallet Handoff Evidence",
  pluralDisplayName: "Wallet Handoff Evidences",
  description: "Record of a browser-wallet handoff event where a user was prompted to sign an on-chain transaction, with no team-submitted transactions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    handoffType: str(),
    walletProvider: str(),
    evidenceUrl: str(),
    userConfirmed: bool(),
    handoffTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBotTreasuryStatus = defineObject({
  apiName: "BotTreasuryStatus",
  displayName: "Bot Treasury Status",
  pluralDisplayName: "Bot Treasury Statuses",
  description: "Read-only snapshot of current bot treasury balances and positions across chains, fetched from the evidence page.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    snapshotTimestamp: ts(),
    wethBalance: dbl(),
    usdcBalance: dbl(),
    isUnavailable: bool(),
    chainId: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkAgentScreeningResults = defineLink({
  apiName: "agentScreeningResults",
  one: {
    object: objTreasuryAgent,
    metadata: {
      apiName: "screeningResults",
      displayName: "screeningResults",
      pluralDisplayName: "screeningResults",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRiskScreeningResult,
    metadata: {
      apiName: "agent",
      displayName: "agent",
      pluralDisplayName: "agent",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAgentQuotePlans = defineLink({
  apiName: "agentQuotePlans",
  one: {
    object: objTreasuryAgent,
    metadata: {
      apiName: "quotePlans",
      displayName: "quotePlans",
      pluralDisplayName: "quotePlans",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objUniswapQuotePlan,
    metadata: {
      apiName: "agent",
      displayName: "agent",
      pluralDisplayName: "agent",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkQuotePlanHandoffs = defineLink({
  apiName: "quotePlanHandoffs",
  one: {
    object: objUniswapQuotePlan,
    metadata: {
      apiName: "handoffRecords",
      displayName: "handoffRecords",
      pluralDisplayName: "handoffRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWalletHandoffEvidence,
    metadata: {
      apiName: "quotePlan",
      displayName: "quotePlan",
      pluralDisplayName: "quotePlan",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRegistrationHandoffs = defineLink({
  apiName: "registrationHandoffs",
  one: {
    object: objEnsV2Registration,
    metadata: {
      apiName: "handoffRecords",
      displayName: "handoffRecords",
      pluralDisplayName: "handoffRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWalletHandoffEvidence,
    metadata: {
      apiName: "registration",
      displayName: "registration",
      pluralDisplayName: "registration",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAgentTreasurySnapshots = defineLink({
  apiName: "agentTreasurySnapshots",
  one: {
    object: objTreasuryAgent,
    metadata: {
      apiName: "treasurySnapshots",
      displayName: "treasurySnapshots",
      pluralDisplayName: "treasurySnapshots",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBotTreasuryStatus,
    metadata: {
      apiName: "agent",
      displayName: "agent",
      pluralDisplayName: "agent",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRunInterceptaQuickScan = defineCreateObjectAction({
  objectType: objRiskScreeningResult,
  apiName: "run-intercepta-quick-scan",
  displayName: "Run Intercepta Quick Scan",
  description: "Execute an Intercepta Quick Scan gate for a given x402 payee address and produce a risk classification result.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    payeeAddress: reqStr(),
    riskClassification: reqStr(),
    scanTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGenerateUniswapQuotePlan = defineCreateObjectAction({
  objectType: objUniswapQuotePlan,
  apiName: "generate-uniswap-quote-plan",
  displayName: "Generate Uniswap Quote Plan",
  description: "Query QuoterV2 for a WETH-to-USDC quote on Base and produce an unsigned SwapRouter02 transaction plan with pre-flight checks.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    quoteId: reqStr(),
    inputAmount: reqDbl(),
    outputAmount: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInitiateEnsv2Preflight = defineCreateObjectAction({
  objectType: objEnsV2Registration,
  apiName: "initiate-ensv2-preflight",
  displayName: "Initiate ENSv2 Preflight",
  description: "Run ENSv2 Sepolia preflight checks for a name registration and create the registration lifecycle record.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ensName: reqStr(),
    chainId: reqInt(),
    approvalTxHash: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordWalletHandoff = defineCreateObjectAction({
  objectType: objWalletHandoffEvidence,
  apiName: "record-wallet-handoff",
  displayName: "Record Wallet Handoff",
  description: "Log a browser-wallet handoff event where the user was prompted to sign an on-chain transaction.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    handoffType: reqStr(),
    walletProvider: reqStr(),
    evidenceUrl: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCaptureTreasurySnapshot = defineCreateObjectAction({
  objectType: objBotTreasuryStatus,
  apiName: "capture-treasury-snapshot",
  displayName: "Capture Treasury Snapshot",
  description: "Fetch and record a read-only snapshot of current bot treasury balances and positions.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    snapshotTimestamp: reqTs(),
    wethBalance: reqDbl(),
    usdcBalance: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
