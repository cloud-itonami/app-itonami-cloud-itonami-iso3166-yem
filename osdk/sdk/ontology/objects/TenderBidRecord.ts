import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CommercialRegistryEntry } from './CommercialRegistryEntry.js';
import type { AuditLedgerEntry } from './AuditLedgerEntry.js';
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

export namespace TenderBidRecord {
  export type PropertyKeys =
    | 'bidAmountYer'
    | 'bidDocumentationComplete'
    | 'bidId'
    | 'contractorClassificationCertificate'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'professionalPracticeLicense'
    | 'submissionTimestamp'
    | 'tenderReference'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly auditLedgerEntries: AuditLedgerEntry.ObjectSet;
    readonly registryEntries: CommercialRegistryEntry.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BidAmountYer'
     */
    readonly bidAmountYer: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'BidDocumentationComplete'
     */
    readonly bidDocumentationComplete: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'BidId'
     */
    readonly bidId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ContractorClassificationCertificate'
     */
    readonly contractorClassificationCertificate: $PropType['string'] | undefined;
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
     *   display name: 'ProfessionalPracticeLicense'
     */
    readonly professionalPracticeLicense: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SubmissionTimestamp'
     */
    readonly submissionTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TenderReference'
     */
    readonly tenderReference: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<TenderBidRecord, TenderBidRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TenderBidRecord.Props = keyof TenderBidRecord.Props,
  > = $Osdk.Instance<TenderBidRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TenderBidRecord.Props = keyof TenderBidRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface TenderBidRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'TenderBidRecord';
  primaryKeyApiName: 'bidId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: TenderBidRecord.ObjectSet;
    props: TenderBidRecord.Props;
    linksType: TenderBidRecord.Links;
    strictProps: TenderBidRecord.StrictProps;
    requiredProps: 'bidId';
    apiName: 'TenderBidRecord';
    description: 'A bid submitted by a contractor or supplier to a Yemeni public-sector tender, tracked per Supreme Authority for Oversight of Tenders and Auctions requirements.';
    displayName: 'Tender Bid Record';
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
      auditLedgerEntries: $ObjectMetadata.Link<AuditLedgerEntry, true>;
      registryEntries: $ObjectMetadata.Link<CommercialRegistryEntry, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'bidId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BidAmountYer'
       */
      bidAmountYer: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BidDocumentationComplete'
       */
      bidDocumentationComplete: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BidId'
       */
      bidId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ContractorClassificationCertificate'
       */
      contractorClassificationCertificate: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'ProfessionalPracticeLicense'
       */
      professionalPracticeLicense: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SubmissionTimestamp'
       */
      submissionTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TenderReference'
       */
      tenderReference: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.TenderBidRecord';
    status: 'ACTIVE';
    titleProperty: 'bidId';
    type: 'object';
    visibility: undefined;
  };
}

export const TenderBidRecord = {
  type: 'object',
  apiName: 'TenderBidRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'bidId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.TenderBidRecord',
  },
} satisfies TenderBidRecord & { internalDoNotUseMetadata: { rid: string } } as TenderBidRecord;
