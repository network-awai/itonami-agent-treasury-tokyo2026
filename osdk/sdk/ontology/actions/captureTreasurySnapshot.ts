import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace captureTreasurySnapshot {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    activeAgentCount: {
      displayName: 'ActiveAgentCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governancePosture: {
      displayName: 'GovernancePosture';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    pendingOperations: {
      displayName: 'PendingOperations';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    snapshotTimestamp: {
      displayName: 'SnapshotTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    totalUsdcBalance: {
      displayName: 'TotalUsdcBalance';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    totalWethBalance: {
      displayName: 'TotalWethBalance';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Creates a new point-in-time snapshot of the bot economy treasury state, aggregating balances and governance posture across all active agents.
   */
  export interface Params {
    readonly activeAgentCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governancePosture?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly pendingOperations?: ActionParam.PrimitiveType<'integer'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly snapshotTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly totalUsdcBalance: ActionParam.PrimitiveType<'double'>;

    readonly totalWethBalance: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new point-in-time snapshot of the bot economy treasury state, aggregating balances and governance posture across all active agents.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: captureTreasurySnapshot.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<captureTreasurySnapshot.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new point-in-time snapshot of the bot economy treasury state, aggregating balances and governance posture across all active agents.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [activeAgentCount]
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} [governancePosture]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"integer">} [pendingOperations]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} snapshotTimestamp
 * @param {ActionParam.PrimitiveType<"double">} totalUsdcBalance
 * @param {ActionParam.PrimitiveType<"double">} totalWethBalance
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface captureTreasurySnapshot extends ActionDefinition<captureTreasurySnapshot.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'captureTreasurySnapshot';
    description: 'Creates a new point-in-time snapshot of the bot economy treasury state, aggregating balances and governance posture across all active agents.';
    displayName: 'Capture Treasury Snapshot';
    modifiedEntities: {
      BotTreasuryStatus: {
        created: true;
        modified: false;
      };
    };
    parameters: captureTreasurySnapshot.ParamsDefinition;
    rid: 'ri.action.capture-treasury-snapshot';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'capture-treasury-snapshot';

    signatures: captureTreasurySnapshot.Signatures;
  };
  apiName: 'captureTreasurySnapshot';
  type: 'action';
  unsanitizedApiName: 'capture-treasury-snapshot';
  osdkMetadata: typeof $osdkMetadata;
}

export const captureTreasurySnapshot: captureTreasurySnapshot = {
  apiName: 'captureTreasurySnapshot',
  type: 'action',
  unsanitizedApiName: 'capture-treasury-snapshot',
  osdkMetadata: $osdkMetadata,
};
