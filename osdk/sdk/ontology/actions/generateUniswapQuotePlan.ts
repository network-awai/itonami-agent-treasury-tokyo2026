import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace generateUniswapQuotePlan {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    amountInWei: {
      displayName: 'AmountInWei';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    expectedAmountOut: {
      displayName: 'ExpectedAmountOut';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    minAmountOut: {
      displayName: 'MinAmountOut';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    quoteId: {
      displayName: 'QuoteId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sourceToken: {
      displayName: 'SourceToken';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    targetToken: {
      displayName: 'TargetToken';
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
   * Queries Uniswap v3 QuoterV2 for a WETH-to-USDC quote on Base and produces an unsigned SwapRouter02 transaction plan with full pre-flight validation.
   */
  export interface Params {
    readonly amountInWei?: ActionParam.PrimitiveType<'string'> | null;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly expectedAmountOut?: ActionParam.PrimitiveType<'double'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly minAmountOut?: ActionParam.PrimitiveType<'double'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly quoteId: ActionParam.PrimitiveType<'string'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sourceToken: ActionParam.PrimitiveType<'string'>;

    readonly targetToken: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Queries Uniswap v3 QuoterV2 for a WETH-to-USDC quote on Base and produces an unsigned SwapRouter02 transaction plan with full pre-flight validation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: generateUniswapQuotePlan.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<generateUniswapQuotePlan.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Queries Uniswap v3 QuoterV2 for a WETH-to-USDC quote on Base and produces an unsigned SwapRouter02 transaction plan with full pre-flight validation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [amountInWei]
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} [expectedAmountOut]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} [minAmountOut]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} quoteId
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} sourceToken
 * @param {ActionParam.PrimitiveType<"string">} targetToken
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface generateUniswapQuotePlan extends ActionDefinition<generateUniswapQuotePlan.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'generateUniswapQuotePlan';
    description: 'Queries Uniswap v3 QuoterV2 for a WETH-to-USDC quote on Base and produces an unsigned SwapRouter02 transaction plan with full pre-flight validation.';
    displayName: 'Generate Uniswap Quote Plan';
    modifiedEntities: {
      UniswapQuotePlan: {
        created: true;
        modified: false;
      };
    };
    parameters: generateUniswapQuotePlan.ParamsDefinition;
    rid: 'ri.action.generate-uniswap-quote-plan';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'generate-uniswap-quote-plan';

    signatures: generateUniswapQuotePlan.Signatures;
  };
  apiName: 'generateUniswapQuotePlan';
  type: 'action';
  unsanitizedApiName: 'generate-uniswap-quote-plan';
  osdkMetadata: typeof $osdkMetadata;
}

export const generateUniswapQuotePlan: generateUniswapQuotePlan = {
  apiName: 'generateUniswapQuotePlan',
  type: 'action',
  unsanitizedApiName: 'generate-uniswap-quote-plan',
  osdkMetadata: $osdkMetadata,
};
