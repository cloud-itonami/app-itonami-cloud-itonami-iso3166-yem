import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerCommercialEntity {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    bidId: {
      displayName: 'BidId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    companyType: {
      displayName: 'CompanyType';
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
    merchantName: {
      displayName: 'MerchantName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    minimumCapitalYer: {
      displayName: 'MinimumCapitalYer';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    registrationDate: {
      displayName: 'RegistrationDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    registrationDeadlineMet: {
      displayName: 'RegistrationDeadlineMet';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    registrationStatus: {
      displayName: 'RegistrationStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    registryId: {
      displayName: 'RegistryId';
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
   * Registers a new merchant or company in the commercial registry and checks the 60-day deadline.
   */
  export interface Params {
    readonly bidId?: ActionParam.PrimitiveType<'string'> | null;

    readonly companyType?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly merchantName: ActionParam.PrimitiveType<'string'>;

    readonly minimumCapitalYer?: ActionParam.PrimitiveType<'double'> | null;

    readonly registrationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly registrationDeadlineMet: ActionParam.PrimitiveType<'boolean'>;

    readonly registrationStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly registryId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new merchant or company in the commercial registry and checks the 60-day deadline.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerCommercialEntity.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerCommercialEntity.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new merchant or company in the commercial registry and checks the 60-day deadline.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [bidId]
 * @param {ActionParam.PrimitiveType<"string">} [companyType]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} merchantName
 * @param {ActionParam.PrimitiveType<"double">} [minimumCapitalYer]
 * @param {ActionParam.PrimitiveType<"timestamp">} registrationDate
 * @param {ActionParam.PrimitiveType<"boolean">} registrationDeadlineMet
 * @param {ActionParam.PrimitiveType<"string">} [registrationStatus]
 * @param {ActionParam.PrimitiveType<"string">} registryId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerCommercialEntity extends ActionDefinition<registerCommercialEntity.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerCommercialEntity';
    description: 'Registers a new merchant or company in the commercial registry and checks the 60-day deadline.';
    displayName: 'Register Commercial Entity';
    modifiedEntities: {
      CommercialRegistryEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: registerCommercialEntity.ParamsDefinition;
    rid: 'ri.action.register-commercial-entity';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-commercial-entity';

    signatures: registerCommercialEntity.Signatures;
  };
  apiName: 'registerCommercialEntity';
  type: 'action';
  unsanitizedApiName: 'register-commercial-entity';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerCommercialEntity: registerCommercialEntity = {
  apiName: 'registerCommercialEntity',
  type: 'action',
  unsanitizedApiName: 'register-commercial-entity',
  osdkMetadata: $osdkMetadata,
};
