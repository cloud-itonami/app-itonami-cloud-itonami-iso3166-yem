import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { TenderBidRecord } from './TenderBidRecord.js';
import type { WorkforceQuotaAssessment } from './WorkforceQuotaAssessment.js';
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

export namespace CommercialRegistryEntry {
  export type PropertyKeys =
    | 'bidId'
    | 'companyType'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'merchantName'
    | 'minimumCapitalYer'
    | 'registrationDate'
    | 'registrationDeadlineMet'
    | 'registrationStatus'
    | 'registryId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly quotaAssessments: WorkforceQuotaAssessment.ObjectSet;
    readonly tenderBids: $SingleLinkAccessor<TenderBidRecord>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BidId'
     */
    readonly bidId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CompanyType'
     */
    readonly companyType: $PropType['string'] | undefined;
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
     *   display name: 'MerchantName'
     */
    readonly merchantName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MinimumCapitalYer'
     */
    readonly minimumCapitalYer: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RegistrationDate'
     */
    readonly registrationDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RegistrationDeadlineMet'
     */
    readonly registrationDeadlineMet: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RegistrationStatus'
     */
    readonly registrationStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RegistryId'
     */
    readonly registryId: $PropType['string'];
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

  export interface ObjectSet extends $ObjectSet<CommercialRegistryEntry, CommercialRegistryEntry.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CommercialRegistryEntry.Props = keyof CommercialRegistryEntry.Props,
  > = $Osdk.Instance<CommercialRegistryEntry, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CommercialRegistryEntry.Props = keyof CommercialRegistryEntry.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CommercialRegistryEntry extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CommercialRegistryEntry';
  primaryKeyApiName: 'registryId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CommercialRegistryEntry.ObjectSet;
    props: CommercialRegistryEntry.Props;
    linksType: CommercialRegistryEntry.Links;
    strictProps: CommercialRegistryEntry.StrictProps;
    requiredProps: 'registryId';
    apiName: 'CommercialRegistryEntry';
    description: 'A merchant or company registration record administered by the Ministry of Economy, Industry and Investment under Republican Decree-Law No. 33 of 1991.';
    displayName: 'Commercial Registry Entry';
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
      quotaAssessments: $ObjectMetadata.Link<WorkforceQuotaAssessment, true>;
      tenderBids: $ObjectMetadata.Link<TenderBidRecord, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'registryId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BidId'
       */
      bidId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CompanyType'
       */
      companyType: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'MerchantName'
       */
      merchantName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MinimumCapitalYer'
       */
      minimumCapitalYer: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegistrationDate'
       */
      registrationDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegistrationDeadlineMet'
       */
      registrationDeadlineMet: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegistrationStatus'
       */
      registrationStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegistryId'
       */
      registryId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
    rid: 'ri.CommercialRegistryEntry';
    status: 'ACTIVE';
    titleProperty: 'registryId';
    type: 'object';
    visibility: undefined;
  };
}

export const CommercialRegistryEntry = {
  type: 'object',
  apiName: 'CommercialRegistryEntry',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'registryId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CommercialRegistryEntry',
  },
} satisfies CommercialRegistryEntry & { internalDoNotUseMetadata: { rid: string } } as CommercialRegistryEntry;
