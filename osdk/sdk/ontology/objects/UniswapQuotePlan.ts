import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { TreasuryAgent } from './TreasuryAgent.js';
import type { WalletHandoffEvidence } from './WalletHandoffEvidence.js';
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

export namespace UniswapQuotePlan {
  export type PropertyKeys =
    | 'createdAt'
    | 'deadline'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'inputAmount'
    | 'minOutputAmount'
    | 'outputAmount'
    | 'quoteId'
    | 'recipientAddress'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly agent: $SingleLinkAccessor<TreasuryAgent>;
    readonly handoffRecords: WalletHandoffEvidence.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Deadline'
     */
    readonly deadline: $PropType['timestamp'] | undefined;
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
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'InputAmount'
     */
    readonly inputAmount: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MinOutputAmount'
     */
    readonly minOutputAmount: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OutputAmount'
     */
    readonly outputAmount: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'QuoteId'
     */
    readonly quoteId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RecipientAddress'
     */
    readonly recipientAddress: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<UniswapQuotePlan, UniswapQuotePlan.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof UniswapQuotePlan.Props = keyof UniswapQuotePlan.Props,
  > = $Osdk.Instance<UniswapQuotePlan, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof UniswapQuotePlan.Props = keyof UniswapQuotePlan.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface UniswapQuotePlan extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'UniswapQuotePlan';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: UniswapQuotePlan.ObjectSet;
    props: UniswapQuotePlan.Props;
    linksType: UniswapQuotePlan.Links;
    strictProps: UniswapQuotePlan.StrictProps;
    requiredProps: 'entityId';
    apiName: 'UniswapQuotePlan';
    description: 'A planned Uniswap v3 WETH-to-USDC swap on Base with pre-flight balance, allowance, minimum-output, recipient, and deadline checks.';
    displayName: 'Uniswap Quote Plan';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      agent: $ObjectMetadata.Link<TreasuryAgent, false>;
      handoffRecords: $ObjectMetadata.Link<WalletHandoffEvidence, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Deadline'
       */
      deadline: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'InputAmount'
       */
      inputAmount: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MinOutputAmount'
       */
      minOutputAmount: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OutputAmount'
       */
      outputAmount: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'QuoteId'
       */
      quoteId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RecipientAddress'
       */
      recipientAddress: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.UniswapQuotePlan';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const UniswapQuotePlan = {
  type: 'object',
  apiName: 'UniswapQuotePlan',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.UniswapQuotePlan',
  },
} satisfies UniswapQuotePlan & { internalDoNotUseMetadata: { rid: string } } as UniswapQuotePlan;
