<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# network-awai/itonami-agent-treasury-tokyo2026 — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.network-awai-itonami-agent-treasury-tokyo2026-v1`
- **Display Name**: Itonami Agent Treasury
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `itonamiAgentTreasuryTokyo2026ToRepositoryAnchor` -> `gov.RepositoryAnchor`, `itonamiAgentTreasuryTokyo2026ToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `TreasuryAgent` (PK: `entityId`) — An autonomous bot agent that manages on-chain treasury assets and executes financial operations under governance constraints.
- `RiskScreeningResult` (PK: `entityId`) — Outcome of an Intercepta Quick Scan gate check for an x402 payee, classifying the counterparty as clear, risky, or unavailable.
- `UniswapQuotePlan` (PK: `entityId`) — A planned Uniswap v3 WETH-to-USDC swap on Base with full pre-flight checks including balance, allowance, minimum-output, recipient, and deadline validation.
- `EnsV2Registration` (PK: `entityId`) — An ENSv2 name registration lifecycle on Sepolia, tracking approval, commit, and register phases with browser-wallet handoff evidence.
- `WalletHandoffEvidence` (PK: `entityId`) — Cryptographic evidence of a browser-wallet handoff event, proving that a user wallet click was required and no transaction was submitted by the project team.
- `BotTreasuryStatus` (PK: `entityId`) — A point-in-time snapshot of the bot economy treasury state, aggregating balances, pending operations, and governance posture.
