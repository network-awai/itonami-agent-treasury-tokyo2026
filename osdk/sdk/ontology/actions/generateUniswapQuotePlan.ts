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
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    deadline: {
      displayName: 'Deadline';
      multiplicity: false;
      nullable: true;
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
    inputAmount: {
      displayName: 'InputAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    minOutputAmount: {
      displayName: 'MinOutputAmount';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    outputAmount: {
      displayName: 'OutputAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    quoteId: {
      displayName: 'QuoteId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    recipientAddress: {
      displayName: 'RecipientAddress';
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
   * Query QuoterV2 for a WETH-to-USDC quote on Base and produce an unsigned SwapRouter02 transaction plan with pre-flight checks.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deadline?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly inputAmount: ActionParam.PrimitiveType<'double'>;

    readonly minOutputAmount?: ActionParam.PrimitiveType<'double'> | null;

    readonly outputAmount: ActionParam.PrimitiveType<'double'>;

    readonly quoteId: ActionParam.PrimitiveType<'string'>;

    readonly recipientAddress?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Query QuoterV2 for a WETH-to-USDC quote on Base and produce an unsigned SwapRouter02 transaction plan with pre-flight checks.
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
 * Query QuoterV2 for a WETH-to-USDC quote on Base and produce an unsigned SwapRouter02 transaction plan with pre-flight checks.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [deadline]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} inputAmount
 * @param {ActionParam.PrimitiveType<"double">} [minOutputAmount]
 * @param {ActionParam.PrimitiveType<"double">} outputAmount
 * @param {ActionParam.PrimitiveType<"string">} quoteId
 * @param {ActionParam.PrimitiveType<"string">} [recipientAddress]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface generateUniswapQuotePlan extends ActionDefinition<generateUniswapQuotePlan.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'generateUniswapQuotePlan';
    description: 'Query QuoterV2 for a WETH-to-USDC quote on Base and produce an unsigned SwapRouter02 transaction plan with pre-flight checks.';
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
