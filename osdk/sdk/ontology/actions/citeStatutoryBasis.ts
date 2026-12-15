import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace citeStatutoryBasis {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    amendmentDate: {
      displayName: 'AmendmentDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    articleNumber: {
      displayName: 'ArticleNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    checkId: {
      displayName: 'CheckId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    citationId: {
      displayName: 'CitationId';
      multiplicity: false;
      nullable: false;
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
    enactmentDate: {
      displayName: 'EnactmentDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    lawName: {
      displayName: 'LawName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sourceUrl: {
      displayName: 'SourceUrl';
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
   * Registers a new statutory citation linking a law or decree to a compliance determination.
   */
  export interface Params {
    readonly amendmentDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly articleNumber: ActionParam.PrimitiveType<'string'>;

    readonly checkId?: ActionParam.PrimitiveType<'string'> | null;

    readonly citationId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly enactmentDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lawName: ActionParam.PrimitiveType<'string'>;

    readonly sourceUrl: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new statutory citation linking a law or decree to a compliance determination.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: citeStatutoryBasis.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<citeStatutoryBasis.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new statutory citation linking a law or decree to a compliance determination.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [amendmentDate]
 * @param {ActionParam.PrimitiveType<"string">} articleNumber
 * @param {ActionParam.PrimitiveType<"string">} [checkId]
 * @param {ActionParam.PrimitiveType<"string">} citationId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} [enactmentDate]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} lawName
 * @param {ActionParam.PrimitiveType<"string">} sourceUrl
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface citeStatutoryBasis extends ActionDefinition<citeStatutoryBasis.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'citeStatutoryBasis';
    description: 'Registers a new statutory citation linking a law or decree to a compliance determination.';
    displayName: 'Cite Statutory Basis';
    modifiedEntities: {
      StatutoryBasisCitation: {
        created: true;
        modified: false;
      };
    };
    parameters: citeStatutoryBasis.ParamsDefinition;
    rid: 'ri.action.cite-statutory-basis';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'cite-statutory-basis';

    signatures: citeStatutoryBasis.Signatures;
  };
  apiName: 'citeStatutoryBasis';
  type: 'action';
  unsanitizedApiName: 'cite-statutory-basis';
  osdkMetadata: typeof $osdkMetadata;
}

export const citeStatutoryBasis: citeStatutoryBasis = {
  apiName: 'citeStatutoryBasis',
  type: 'action',
  unsanitizedApiName: 'cite-statutory-basis',
  osdkMetadata: $osdkMetadata,
};
