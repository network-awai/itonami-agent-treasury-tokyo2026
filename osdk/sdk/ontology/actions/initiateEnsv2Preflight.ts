import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace initiateEnsv2Preflight {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    commitTxHash: {
      displayName: 'CommitTxHash';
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
    ensName: {
      displayName: 'EnsName';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    ownerAddress: {
      displayName: 'OwnerAddress';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    registerTxHash: {
      displayName: 'RegisterTxHash';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    registrationPhase: {
      displayName: 'RegistrationPhase';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    resolverAddress: {
      displayName: 'ResolverAddress';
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
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Initiates the ENSv2 Sepolia registration preflight phase, validating name availability, resolver configuration, and preparing for browser-wallet handoff.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly commitTxHash?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly ensName: ActionParam.PrimitiveType<'string'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly ownerAddress: ActionParam.PrimitiveType<'string'>;

    readonly registerTxHash?: ActionParam.PrimitiveType<'string'> | null;

    readonly registrationPhase?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly resolverAddress: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates the ENSv2 Sepolia registration preflight phase, validating name availability, resolver configuration, and preparing for browser-wallet handoff.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: initiateEnsv2Preflight.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<initiateEnsv2Preflight.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates the ENSv2 Sepolia registration preflight phase, validating name availability, resolver configuration, and preparing for browser-wallet handoff.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"string">} [commitTxHash]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} ensName
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} ownerAddress
 * @param {ActionParam.PrimitiveType<"string">} [registerTxHash]
 * @param {ActionParam.PrimitiveType<"string">} [registrationPhase]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} resolverAddress
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface initiateEnsv2Preflight extends ActionDefinition<initiateEnsv2Preflight.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'initiateEnsv2Preflight';
    description: 'Initiates the ENSv2 Sepolia registration preflight phase, validating name availability, resolver configuration, and preparing for browser-wallet handoff.';
    displayName: 'Initiate ENSv2 Preflight';
    modifiedEntities: {
      EnsV2Registration: {
        created: true;
        modified: false;
      };
    };
    parameters: initiateEnsv2Preflight.ParamsDefinition;
    rid: 'ri.action.initiate-ensv2-preflight';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'initiate-ensv2-preflight';

    signatures: initiateEnsv2Preflight.Signatures;
  };
  apiName: 'initiateEnsv2Preflight';
  type: 'action';
  unsanitizedApiName: 'initiate-ensv2-preflight';
  osdkMetadata: typeof $osdkMetadata;
}

export const initiateEnsv2Preflight: initiateEnsv2Preflight = {
  apiName: 'initiateEnsv2Preflight',
  type: 'action',
  unsanitizedApiName: 'initiate-ensv2-preflight',
  osdkMetadata: $osdkMetadata,
};
