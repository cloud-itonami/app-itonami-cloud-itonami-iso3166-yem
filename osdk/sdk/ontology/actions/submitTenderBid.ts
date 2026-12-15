import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitTenderBid {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    bidAmountYer: {
      displayName: 'BidAmountYer';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    bidDocumentationComplete: {
      displayName: 'BidDocumentationComplete';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    bidId: {
      displayName: 'BidId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    contractorClassificationCertificate: {
      displayName: 'ContractorClassificationCertificate';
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
    professionalPracticeLicense: {
      displayName: 'ProfessionalPracticeLicense';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    submissionTimestamp: {
      displayName: 'SubmissionTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    tenderReference: {
      displayName: 'TenderReference';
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
   * Creates a new tender bid record and validates that all Art. 9(b) documentation is attached.
   */
  export interface Params {
    readonly bidAmountYer: ActionParam.PrimitiveType<'double'>;

    readonly bidDocumentationComplete?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly bidId: ActionParam.PrimitiveType<'string'>;

    readonly contractorClassificationCertificate?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly professionalPracticeLicense?: ActionParam.PrimitiveType<'string'> | null;

    readonly submissionTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly tenderReference: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new tender bid record and validates that all Art. 9(b) documentation is attached.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitTenderBid.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitTenderBid.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new tender bid record and validates that all Art. 9(b) documentation is attached.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} bidAmountYer
 * @param {ActionParam.PrimitiveType<"boolean">} [bidDocumentationComplete]
 * @param {ActionParam.PrimitiveType<"string">} bidId
 * @param {ActionParam.PrimitiveType<"string">} [contractorClassificationCertificate]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [professionalPracticeLicense]
 * @param {ActionParam.PrimitiveType<"timestamp">} submissionTimestamp
 * @param {ActionParam.PrimitiveType<"string">} tenderReference
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitTenderBid extends ActionDefinition<submitTenderBid.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitTenderBid';
    description: 'Creates a new tender bid record and validates that all Art. 9(b) documentation is attached.';
    displayName: 'Submit Tender Bid';
    modifiedEntities: {
      TenderBidRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: submitTenderBid.ParamsDefinition;
    rid: 'ri.action.submit-tender-bid';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-tender-bid';

    signatures: submitTenderBid.Signatures;
  };
  apiName: 'submitTenderBid';
  type: 'action';
  unsanitizedApiName: 'submit-tender-bid';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitTenderBid: submitTenderBid = {
  apiName: 'submitTenderBid',
  type: 'action',
  unsanitizedApiName: 'submit-tender-bid',
  osdkMetadata: $osdkMetadata,
};
