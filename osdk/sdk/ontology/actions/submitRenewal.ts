import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitRenewal {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    feeAmount: {
      displayName: 'FeeAmount';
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
    isApproved: {
      displayName: 'IsApproved';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    requestDate: {
      displayName: 'RequestDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    requestedExtensionMonths: {
      displayName: 'RequestedExtensionMonths';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    reviewerNotes: {
      displayName: 'ReviewerNotes';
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
   * Initiates a renewal request for an expiring credential.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly feeAmount?: ActionParam.PrimitiveType<'double'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isApproved: ActionParam.PrimitiveType<'boolean'>;

    readonly requestDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly requestedExtensionMonths: ActionParam.PrimitiveType<'integer'>;

    readonly reviewerNotes?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates a renewal request for an expiring credential.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitRenewal.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitRenewal.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates a renewal request for an expiring credential.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} [feeAmount]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isApproved
 * @param {ActionParam.PrimitiveType<"timestamp">} requestDate
 * @param {ActionParam.PrimitiveType<"integer">} requestedExtensionMonths
 * @param {ActionParam.PrimitiveType<"string">} [reviewerNotes]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitRenewal extends ActionDefinition<submitRenewal.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitRenewal';
    description: 'Initiates a renewal request for an expiring credential.';
    displayName: 'Submit Renewal';
    modifiedEntities: {
      RenewalRequest: {
        created: true;
        modified: false;
      };
    };
    parameters: submitRenewal.ParamsDefinition;
    rid: 'ri.action.submit-renewal';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-renewal';

    signatures: submitRenewal.Signatures;
  };
  apiName: 'submitRenewal';
  type: 'action';
  unsanitizedApiName: 'submit-renewal';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitRenewal: submitRenewal = {
  apiName: 'submitRenewal',
  type: 'action',
  unsanitizedApiName: 'submit-renewal',
  osdkMetadata: $osdkMetadata,
};
