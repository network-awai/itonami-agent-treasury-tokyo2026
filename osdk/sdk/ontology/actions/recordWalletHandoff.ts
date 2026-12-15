import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordWalletHandoff {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    evidenceUrl: {
      displayName: 'EvidenceUrl';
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
    handoffTimestamp: {
      displayName: 'HandoffTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    handoffType: {
      displayName: 'HandoffType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    userConfirmed: {
      displayName: 'UserConfirmed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    walletProvider: {
      displayName: 'WalletProvider';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Log a browser-wallet handoff event where the user was prompted to sign an on-chain transaction.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly evidenceUrl: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly handoffTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly handoffType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly userConfirmed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly walletProvider: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Log a browser-wallet handoff event where the user was prompted to sign an on-chain transaction.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordWalletHandoff.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordWalletHandoff.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Log a browser-wallet handoff event where the user was prompted to sign an on-chain transaction.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} evidenceUrl
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [handoffTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} handoffType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} [userConfirmed]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} walletProvider
 */
export interface recordWalletHandoff extends ActionDefinition<recordWalletHandoff.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordWalletHandoff';
    description: 'Log a browser-wallet handoff event where the user was prompted to sign an on-chain transaction.';
    displayName: 'Record Wallet Handoff';
    modifiedEntities: {
      WalletHandoffEvidence: {
        created: true;
        modified: false;
      };
    };
    parameters: recordWalletHandoff.ParamsDefinition;
    rid: 'ri.action.record-wallet-handoff';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-wallet-handoff';

    signatures: recordWalletHandoff.Signatures;
  };
  apiName: 'recordWalletHandoff';
  type: 'action';
  unsanitizedApiName: 'record-wallet-handoff';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordWalletHandoff: recordWalletHandoff = {
  apiName: 'recordWalletHandoff',
  type: 'action',
  unsanitizedApiName: 'record-wallet-handoff',
  osdkMetadata: $osdkMetadata,
};
