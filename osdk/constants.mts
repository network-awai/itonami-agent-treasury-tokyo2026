export const REPO_FULL_NAME = "network-awai/itonami-agent-treasury-tokyo2026" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.network-awai-itonami-agent-treasury-tokyo2026-v1" as const;
export const ONTOLOGY_NAMESPACE = "network.awai.itonamiagenttreasurytokyo2026" as const;
export const ONTOLOGY_API_NAME = "networkAwaiItonamiAgentTreasuryTokyo2026" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami Agent Treasury" as const;
export const ONTOLOGY_SUMMARY = "Ontology for autonomous agent treasury operations including risk screening, DEX quote planning, ENSv2 registration, and wallet handoff evidence across Base and Sepolia networks." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/itonami-agent-treasury-tokyo2026-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "TreasuryAgent": "entityId",
  "RiskScreeningResult": "entityId",
  "UniswapQuotePlan": "entityId",
  "EnsV2Registration": "entityId",
  "WalletHandoffEvidence": "entityId",
  "BotTreasuryStatus": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "run-intercepta-quick-scan": {
    "objectType": "RiskScreeningResult",
    "primaryKey": "entityId"
  },
  "generate-uniswap-quote-plan": {
    "objectType": "UniswapQuotePlan",
    "primaryKey": "entityId"
  },
  "initiate-ensv2-preflight": {
    "objectType": "EnsV2Registration",
    "primaryKey": "entityId"
  },
  "record-wallet-handoff": {
    "objectType": "WalletHandoffEvidence",
    "primaryKey": "entityId"
  },
  "capture-treasury-snapshot": {
    "objectType": "BotTreasuryStatus",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
