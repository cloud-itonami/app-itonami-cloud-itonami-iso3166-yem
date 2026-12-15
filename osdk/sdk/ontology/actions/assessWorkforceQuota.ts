import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace assessWorkforceQuota {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assessmentId: {
      displayName: 'AssessmentId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    assessmentTimestamp: {
      displayName: 'AssessmentTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    nonYemeniWorkforceCount: {
      displayName: 'NonYemeniWorkforceCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    quotaExceeded: {
      displayName: 'QuotaExceeded';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    registryId: {
      displayName: 'RegistryId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    requiresForeignWorkerHiring: {
      displayName: 'RequiresForeignWorkerHiring';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    totalWorkforceCount: {
      displayName: 'TotalWorkforceCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    yemeniWorkforceCount: {
      displayName: 'YemeniWorkforceCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
  };

  /**
   * Evaluates the non-Yemeni workforce quota for an entity and flags quota-exceeded conditions.
   */
  export interface Params {
    readonly assessmentId: ActionParam.PrimitiveType<'string'>;

    readonly assessmentTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly nonYemeniWorkforceCount: ActionParam.PrimitiveType<'integer'>;

    readonly quotaExceeded?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly registryId?: ActionParam.PrimitiveType<'string'> | null;

    readonly requiresForeignWorkerHiring?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly totalWorkforceCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly yemeniWorkforceCount: ActionParam.PrimitiveType<'integer'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Evaluates the non-Yemeni workforce quota for an entity and flags quota-exceeded conditions.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: assessWorkforceQuota.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<assessWorkforceQuota.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Evaluates the non-Yemeni workforce quota for an entity and flags quota-exceeded conditions.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} assessmentId
 * @param {ActionParam.PrimitiveType<"timestamp">} [assessmentTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} nonYemeniWorkforceCount
 * @param {ActionParam.PrimitiveType<"boolean">} [quotaExceeded]
 * @param {ActionParam.PrimitiveType<"string">} [registryId]
 * @param {ActionParam.PrimitiveType<"boolean">} [requiresForeignWorkerHiring]
 * @param {ActionParam.PrimitiveType<"integer">} totalWorkforceCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"integer">} yemeniWorkforceCount
 */
export interface assessWorkforceQuota extends ActionDefinition<assessWorkforceQuota.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'assessWorkforceQuota';
    description: 'Evaluates the non-Yemeni workforce quota for an entity and flags quota-exceeded conditions.';
    displayName: 'Assess Workforce Quota';
    modifiedEntities: {
      WorkforceQuotaAssessment: {
        created: true;
        modified: false;
      };
    };
    parameters: assessWorkforceQuota.ParamsDefinition;
    rid: 'ri.action.assess-workforce-quota';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'assess-workforce-quota';

    signatures: assessWorkforceQuota.Signatures;
  };
  apiName: 'assessWorkforceQuota';
  type: 'action';
  unsanitizedApiName: 'assess-workforce-quota';
  osdkMetadata: typeof $osdkMetadata;
}

export const assessWorkforceQuota: assessWorkforceQuota = {
  apiName: 'assessWorkforceQuota',
  type: 'action',
  unsanitizedApiName: 'assess-workforce-quota',
  osdkMetadata: $osdkMetadata,
};
