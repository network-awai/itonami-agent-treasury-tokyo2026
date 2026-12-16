import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { TreasuryAgent } from './TreasuryAgent.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace BotTreasuryStatus {
  export type PropertyKeys =
    | 'activeAgentCount'
    | 'canonicalTargetId'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governancePosture'
    | 'governanceStatus'
    | 'ontologyVerificationState'
    | 'pendingOperations'
    | 'repositoryAnchorId'
    | 'snapshotTimestamp'
    | 'totalUsdcBalance'
    | 'totalWethBalance'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly includedAgents: TreasuryAgent.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ActiveAgentCount'
     */
    readonly activeAgentCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CanonicalTargetId'
     */
    readonly canonicalTargetId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernancePosture'
     */
    readonly governancePosture: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PendingOperations'
     */
    readonly pendingOperations: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SnapshotTimestamp'
     */
    readonly snapshotTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TotalUsdcBalance'
     */
    readonly totalUsdcBalance: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TotalWethBalance'
     */
    readonly totalWethBalance: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<BotTreasuryStatus, BotTreasuryStatus.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof BotTreasuryStatus.Props = keyof BotTreasuryStatus.Props,
  > = $Osdk.Instance<BotTreasuryStatus, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof BotTreasuryStatus.Props = keyof BotTreasuryStatus.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface BotTreasuryStatus extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'BotTreasuryStatus';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: BotTreasuryStatus.ObjectSet;
    props: BotTreasuryStatus.Props;
    linksType: BotTreasuryStatus.Links;
    strictProps: BotTreasuryStatus.StrictProps;
    requiredProps: 'entityId';
    apiName: 'BotTreasuryStatus';
    description: 'A point-in-time snapshot of the bot economy treasury state, aggregating balances, pending operations, and governance posture.';
    displayName: 'Bot Treasury Status';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    inverseInterfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    links: {
      includedAgents: $ObjectMetadata.Link<TreasuryAgent, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ActiveAgentCount'
       */
      activeAgentCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CanonicalTargetId'
       */
      canonicalTargetId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernancePosture'
       */
      governancePosture: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PendingOperations'
       */
      pendingOperations: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SnapshotTimestamp'
       */
      snapshotTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TotalUsdcBalance'
       */
      totalUsdcBalance: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TotalWethBalance'
       */
      totalWethBalance: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.BotTreasuryStatus';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const BotTreasuryStatus = {
  type: 'object',
  apiName: 'BotTreasuryStatus',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.BotTreasuryStatus',
  },
} satisfies BotTreasuryStatus & { internalDoNotUseMetadata: { rid: string } } as BotTreasuryStatus;
