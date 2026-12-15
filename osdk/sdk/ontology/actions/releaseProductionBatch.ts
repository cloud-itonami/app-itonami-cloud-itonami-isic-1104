import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace releaseProductionBatch {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actualVolumeLiters: {
      displayName: 'ActualVolumeLiters';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    batchId: {
      displayName: 'BatchId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    batchStatus: {
      displayName: 'BatchStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    completedAt: {
      displayName: 'CompletedAt';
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
    plannedVolumeLiters: {
      displayName: 'PlannedVolumeLiters';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    productCode: {
      displayName: 'ProductCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    startedAt: {
      displayName: 'StartedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Mark a production batch as released for distribution after all phases, inspections, and compliance checks have passed.
   */
  export interface Params {
    readonly actualVolumeLiters: ActionParam.PrimitiveType<'double'>;

    readonly batchId: ActionParam.PrimitiveType<'string'>;

    readonly batchStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly completedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly plannedVolumeLiters: ActionParam.PrimitiveType<'double'>;

    readonly productCode: ActionParam.PrimitiveType<'string'>;

    readonly startedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark a production batch as released for distribution after all phases, inspections, and compliance checks have passed.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: releaseProductionBatch.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<releaseProductionBatch.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mark a production batch as released for distribution after all phases, inspections, and compliance checks have passed.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} actualVolumeLiters
 * @param {ActionParam.PrimitiveType<"string">} batchId
 * @param {ActionParam.PrimitiveType<"string">} [batchStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} [completedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} plannedVolumeLiters
 * @param {ActionParam.PrimitiveType<"string">} productCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [startedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface releaseProductionBatch extends ActionDefinition<releaseProductionBatch.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'releaseProductionBatch';
    description: 'Mark a production batch as released for distribution after all phases, inspections, and compliance checks have passed.';
    displayName: 'Release Production Batch';
    modifiedEntities: {
      ProductionBatch: {
        created: true;
        modified: false;
      };
    };
    parameters: releaseProductionBatch.ParamsDefinition;
    rid: 'ri.action.release-production-batch';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'release-production-batch';

    signatures: releaseProductionBatch.Signatures;
  };
  apiName: 'releaseProductionBatch';
  type: 'action';
  unsanitizedApiName: 'release-production-batch';
  osdkMetadata: typeof $osdkMetadata;
}

export const releaseProductionBatch: releaseProductionBatch = {
  apiName: 'releaseProductionBatch',
  type: 'action',
  unsanitizedApiName: 'release-production-batch',
  osdkMetadata: $osdkMetadata,
};
