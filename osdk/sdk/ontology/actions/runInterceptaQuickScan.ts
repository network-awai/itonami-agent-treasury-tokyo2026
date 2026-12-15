import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace runInterceptaQuickScan {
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
    isGatePassed: {
      displayName: 'IsGatePassed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    payeeAddress: {
      displayName: 'PayeeAddress';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    riskClassification: {
      displayName: 'RiskClassification';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    scanTimestamp: {
      displayName: 'ScanTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    screeningSource: {
      displayName: 'ScreeningSource';
      multiplicity: false;
      nullable: true;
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
   * Execute an Intercepta Quick Scan gate for a given x402 payee address and produce a risk classification result.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isGatePassed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly payeeAddress: ActionParam.PrimitiveType<'string'>;

    readonly riskClassification: ActionParam.PrimitiveType<'string'>;

    readonly scanTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly screeningSource?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Execute an Intercepta Quick Scan gate for a given x402 payee address and produce a risk classification result.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: runInterceptaQuickScan.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<runInterceptaQuickScan.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Execute an Intercepta Quick Scan gate for a given x402 payee address and produce a risk classification result.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isGatePassed]
 * @param {ActionParam.PrimitiveType<"string">} payeeAddress
 * @param {ActionParam.PrimitiveType<"string">} riskClassification
 * @param {ActionParam.PrimitiveType<"timestamp">} scanTimestamp
 * @param {ActionParam.PrimitiveType<"string">} [screeningSource]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface runInterceptaQuickScan extends ActionDefinition<runInterceptaQuickScan.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'runInterceptaQuickScan';
    description: 'Execute an Intercepta Quick Scan gate for a given x402 payee address and produce a risk classification result.';
    displayName: 'Run Intercepta Quick Scan';
    modifiedEntities: {
      RiskScreeningResult: {
        created: true;
        modified: false;
      };
    };
    parameters: runInterceptaQuickScan.ParamsDefinition;
    rid: 'ri.action.run-intercepta-quick-scan';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'run-intercepta-quick-scan';

    signatures: runInterceptaQuickScan.Signatures;
  };
  apiName: 'runInterceptaQuickScan';
  type: 'action';
  unsanitizedApiName: 'run-intercepta-quick-scan';
  osdkMetadata: typeof $osdkMetadata;
}

export const runInterceptaQuickScan: runInterceptaQuickScan = {
  apiName: 'runInterceptaQuickScan',
  type: 'action',
  unsanitizedApiName: 'run-intercepta-quick-scan',
  osdkMetadata: $osdkMetadata,
};
