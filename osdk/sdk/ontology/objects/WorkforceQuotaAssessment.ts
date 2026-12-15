import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CommercialRegistryEntry } from './CommercialRegistryEntry.js';
import type { ComplianceGovernorCheck } from './ComplianceGovernorCheck.js';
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

export namespace WorkforceQuotaAssessment {
  export type PropertyKeys =
    | 'assessmentId'
    | 'assessmentTimestamp'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'nonYemeniWorkforceCount'
    | 'quotaExceeded'
    | 'registryId'
    | 'requiresForeignWorkerHiring'
    | 'totalWorkforceCount'
    | 'updatedAt'
    | 'validationDigest'
    | 'yemeniWorkforceCount';

  export interface Links {
    readonly governorChecks: ComplianceGovernorCheck.ObjectSet;
    readonly registryEntry: $SingleLinkAccessor<CommercialRegistryEntry>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AssessmentId'
     */
    readonly assessmentId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'AssessmentTimestamp'
     */
    readonly assessmentTimestamp: $PropType['timestamp'] | undefined;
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
     *   display name: 'NonYemeniWorkforceCount'
     */
    readonly nonYemeniWorkforceCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'QuotaExceeded'
     */
    readonly quotaExceeded: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RegistryId'
     */
    readonly registryId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RequiresForeignWorkerHiring'
     */
    readonly requiresForeignWorkerHiring: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TotalWorkforceCount'
     */
    readonly totalWorkforceCount: $PropType['integer'] | undefined;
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
    /**
     *   property status: active
     *
     *   display name: 'YemeniWorkforceCount'
     */
    readonly yemeniWorkforceCount: $PropType['integer'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<WorkforceQuotaAssessment, WorkforceQuotaAssessment.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof WorkforceQuotaAssessment.Props = keyof WorkforceQuotaAssessment.Props,
  > = $Osdk.Instance<WorkforceQuotaAssessment, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof WorkforceQuotaAssessment.Props = keyof WorkforceQuotaAssessment.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface WorkforceQuotaAssessment extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'WorkforceQuotaAssessment';
  primaryKeyApiName: 'assessmentId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: WorkforceQuotaAssessment.ObjectSet;
    props: WorkforceQuotaAssessment.Props;
    linksType: WorkforceQuotaAssessment.Links;
    strictProps: WorkforceQuotaAssessment.StrictProps;
    requiredProps: 'assessmentId';
    apiName: 'WorkforceQuotaAssessment';
    description: 'An assessment of non-Yemeni workforce quota compliance for a market-entry entity, flagging quota-exceeded conditions.';
    displayName: 'Workforce Quota Assessment';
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
      governorChecks: $ObjectMetadata.Link<ComplianceGovernorCheck, true>;
      registryEntry: $ObjectMetadata.Link<CommercialRegistryEntry, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'assessmentId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AssessmentId'
       */
      assessmentId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AssessmentTimestamp'
       */
      assessmentTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'NonYemeniWorkforceCount'
       */
      nonYemeniWorkforceCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'QuotaExceeded'
       */
      quotaExceeded: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegistryId'
       */
      registryId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RequiresForeignWorkerHiring'
       */
      requiresForeignWorkerHiring: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TotalWorkforceCount'
       */
      totalWorkforceCount: $PropertyDef<'integer', 'nullable', 'single'>;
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
      /**
       *   property status: active
       *
       *   display name: 'YemeniWorkforceCount'
       */
      yemeniWorkforceCount: $PropertyDef<'integer', 'nullable', 'single'>;
    };
    rid: 'ri.WorkforceQuotaAssessment';
    status: 'ACTIVE';
    titleProperty: 'assessmentId';
    type: 'object';
    visibility: undefined;
  };
}

export const WorkforceQuotaAssessment = {
  type: 'object',
  apiName: 'WorkforceQuotaAssessment',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'assessmentId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.WorkforceQuotaAssessment',
  },
} satisfies WorkforceQuotaAssessment & { internalDoNotUseMetadata: { rid: string } } as WorkforceQuotaAssessment;
