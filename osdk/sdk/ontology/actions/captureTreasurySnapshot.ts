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
    chainId: {
      displayName: 'ChainId';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isUnavailable: {
      displayName: 'IsUnavailable';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    snapshotTimestamp: {
      displayName: 'SnapshotTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    usdcBalance: {
      displayName: 'UsdcBalance';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    wethBalance: {
      displayName: 'WethBalance';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
  };

  /**
   * Fetch and record a read-only snapshot of current bot treasury balances and positions.
   */
  export interface Params {
    readonly chainId?: ActionParam.PrimitiveType<'integer'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isUnavailable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly snapshotTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly usdcBalance: ActionParam.PrimitiveType<'double'>;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly wethBalance: ActionParam.PrimitiveType<'double'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Fetch and record a read-only snapshot of current bot treasury balances and positions.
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
 * Fetch and record a read-only snapshot of current bot treasury balances and positions.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [chainId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isUnavailable]
 * @param {ActionParam.PrimitiveType<"timestamp">} snapshotTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"double">} usdcBalance
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} wethBalance
 */
export interface captureTreasurySnapshot extends ActionDefinition<captureTreasurySnapshot.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'captureTreasurySnapshot';
    description: 'Fetch and record a read-only snapshot of current bot treasury balances and positions.';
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
