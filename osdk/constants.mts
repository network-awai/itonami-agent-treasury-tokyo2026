export const REPO_FULL_NAME = "network-awai/itonami-agent-treasury-tokyo2026" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.network-awai-itonami-agent-treasury-tokyo2026-v1" as const;
export const ONTOLOGY_NAMESPACE = "network.awai.itonamiagenttreasurytokyo2026" as const;
export const ONTOLOGY_API_NAME = "networkAwaiItonamiAgentTreasuryTokyo2026" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami Agent Treasury" as const;
export const ONTOLOGY_SUMMARY = "Ontology for autonomous bot treasury operations on Base, covering risk screening, Uniswap quote planning, ENSv2 registration, wallet handoff evidence, and treasury agent lifecycle management." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "itonamiAgentTreasuryTokyo2026ToRepositoryAnchor",
    "fromObject": "TreasuryAgent",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "itonamiAgentTreasuryTokyo2026ToCanonicalParent",
    "fromObject": "TreasuryAgent",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 3 as const;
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
  "capture-treasury-snapshot": {
    "objectType": "BotTreasuryStatus",
    "primaryKey": "entityId"
  },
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
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
