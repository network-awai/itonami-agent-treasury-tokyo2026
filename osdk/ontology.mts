import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objTreasuryAgent = defineObject({
  apiName: "TreasuryAgent",
  displayName: "Treasury Agent",
  pluralDisplayName: "Treasury Agents",
  description: "An autonomous bot agent that manages on-chain treasury assets and executes financial operations under governance constraints.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    agentName: str(),
    walletAddress: str(),
    chainId: int(),
    treasuryBalanceUsdc: dbl(),
    treasuryBalanceWeth: dbl(),
    isActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRiskScreeningResult = defineObject({
  apiName: "RiskScreeningResult",
  displayName: "Risk Screening Result",
  pluralDisplayName: "Risk Screening Results",
  description: "Outcome of an Intercepta Quick Scan gate check for an x402 payee, classifying the counterparty as clear, risky, or unavailable.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    payeeAddress: str(),
    screeningStatus: str(),
    riskScore: dbl(),
    scanTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objUniswapQuotePlan = defineObject({
  apiName: "UniswapQuotePlan",
  displayName: "Uniswap Quote Plan",
  pluralDisplayName: "Uniswap Quote Plans",
  description: "A planned Uniswap v3 WETH-to-USDC swap on Base with full pre-flight checks including balance, allowance, minimum-output, recipient, and deadline validation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    quoteId: str(),
    sourceToken: str(),
    targetToken: str(),
    amountInWei: str(),
    expectedAmountOut: dbl(),
    minAmountOut: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEnsV2Registration = defineObject({
  apiName: "EnsV2Registration",
  displayName: "ENSv2 Registration",
  pluralDisplayName: "ENSv2 Registrations",
  description: "An ENSv2 name registration lifecycle on Sepolia, tracking approval, commit, and register phases with browser-wallet handoff evidence.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ensName: str(),
    ownerAddress: str(),
    resolverAddress: str(),
    registrationPhase: str(),
    commitTxHash: str(),
    registerTxHash: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWalletHandoffEvidence = defineObject({
  apiName: "WalletHandoffEvidence",
  displayName: "Wallet Handoff Evidence",
  pluralDisplayName: "Wallet Handoff Evidences",
  description: "Cryptographic evidence of a browser-wallet handoff event, proving that a user wallet click was required and no transaction was submitted by the project team.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    handoffType: str(),
    userWalletAddress: str(),
    signatureDigest: str(),
    handoffTimestamp: ts(),
    isVerified: bool(),
    relatedEntityId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBotTreasuryStatus = defineObject({
  apiName: "BotTreasuryStatus",
  displayName: "Bot Treasury Status",
  pluralDisplayName: "Bot Treasury Statuses",
  description: "A point-in-time snapshot of the bot economy treasury state, aggregating balances, pending operations, and governance posture.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    snapshotTimestamp: ts(),
    totalUsdcBalance: dbl(),
    totalWethBalance: dbl(),
    activeAgentCount: int(),
    pendingOperations: int(),
    governancePosture: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkAgentScreeningResult = defineLink({
  apiName: "agentScreeningResult",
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
      apiName: "screenedAgent",
      displayName: "screenedAgent",
      pluralDisplayName: "screenedAgent",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAgentQuotePlan = defineLink({
  apiName: "agentQuotePlan",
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
      apiName: "planningAgent",
      displayName: "planningAgent",
      pluralDisplayName: "planningAgent",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkQuotePlanHandoffEvidence = defineLink({
  apiName: "quotePlanHandoffEvidence",
  one: {
    object: objUniswapQuotePlan,
    metadata: {
      apiName: "handoffEvidences",
      displayName: "handoffEvidences",
      pluralDisplayName: "handoffEvidences",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWalletHandoffEvidence,
    metadata: {
      apiName: "evidenceForPlan",
      displayName: "evidenceForPlan",
      pluralDisplayName: "evidenceForPlan",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEnsRegistrationHandoffEvidence = defineLink({
  apiName: "ensRegistrationHandoffEvidence",
  one: {
    object: objEnsV2Registration,
    metadata: {
      apiName: "handoffEvidences",
      displayName: "handoffEvidences",
      pluralDisplayName: "handoffEvidences",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWalletHandoffEvidence,
    metadata: {
      apiName: "evidenceForRegistration",
      displayName: "evidenceForRegistration",
      pluralDisplayName: "evidenceForRegistration",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTreasuryStatusAgentSnapshot = defineLink({
  apiName: "treasuryStatusAgentSnapshot",
  one: {
    object: objBotTreasuryStatus,
    metadata: {
      apiName: "includedAgents",
      displayName: "includedAgents",
      pluralDisplayName: "includedAgents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTreasuryAgent,
    metadata: {
      apiName: "statusSnapshot",
      displayName: "statusSnapshot",
      pluralDisplayName: "statusSnapshot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "itonamiAgentTreasuryTokyo2026ToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "itonamiAgentTreasuryTokyo2026GovernedRecords",
      displayName: "itonamiAgentTreasuryTokyo2026GovernedRecords",
      pluralDisplayName: "itonamiAgentTreasuryTokyo2026GovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTreasuryAgent,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "itonamiAgentTreasuryTokyo2026ToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "itonamiAgentTreasuryTokyo2026DomainItems",
      displayName: "itonamiAgentTreasuryTokyo2026DomainItems",
      pluralDisplayName: "itonamiAgentTreasuryTokyo2026DomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTreasuryAgent,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionCaptureTreasurySnapshot = defineCreateObjectAction({
  objectType: objBotTreasuryStatus,
  apiName: "capture-treasury-snapshot",
  displayName: "Capture Treasury Snapshot",
  description: "Creates a new point-in-time snapshot of the bot economy treasury state, aggregating balances and governance posture across all active agents.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    snapshotTimestamp: reqTs(),
    totalUsdcBalance: reqDbl(),
    totalWethBalance: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunInterceptaQuickScan = defineCreateObjectAction({
  objectType: objRiskScreeningResult,
  apiName: "run-intercepta-quick-scan",
  displayName: "Run Intercepta Quick Scan",
  description: "Executes an Intercepta Quick Scan gate check for an x402 payee address, producing a CLEAR, RISKY, or UNAVAILABLE classification with risk score.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    payeeAddress: reqStr(),
    screeningStatus: reqStr(),
    riskScore: reqDbl(),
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
  description: "Queries Uniswap v3 QuoterV2 for a WETH-to-USDC quote on Base and produces an unsigned SwapRouter02 transaction plan with full pre-flight validation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    quoteId: reqStr(),
    sourceToken: reqStr(),
    targetToken: reqStr(),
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
  description: "Initiates the ENSv2 Sepolia registration preflight phase, validating name availability, resolver configuration, and preparing for browser-wallet handoff.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ensName: reqStr(),
    ownerAddress: reqStr(),
    resolverAddress: reqStr(),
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
  description: "Records cryptographic evidence of a browser-wallet handoff event, binding the user click to the associated quote plan or registration.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    handoffType: reqStr(),
    userWalletAddress: reqStr(),
    signatureDigest: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
