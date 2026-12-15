import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordQualityInspection {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    batchId: {
      displayName: 'BatchId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    brixReading: {
      displayName: 'BrixReading';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    co2Volumes: {
      displayName: 'Co2Volumes';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    fillVolumeMl: {
      displayName: 'FillVolumeMl';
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
    inspectedAt: {
      displayName: 'InspectedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    inspectionId: {
      displayName: 'InspectionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    microbialLoad: {
      displayName: 'MicrobialLoad';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    mineralContent: {
      displayName: 'MineralContent';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
   * Log inspection measurements (Brix, CO2 volumes, microbial load, mineral content, fill volume) and record pass/fail outcome.
   */
  export interface Params {
    readonly batchId?: ActionParam.PrimitiveType<'string'> | null;

    readonly brixReading: ActionParam.PrimitiveType<'double'>;

    readonly co2Volumes: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fillVolumeMl?: ActionParam.PrimitiveType<'double'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly inspectedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly inspectionId: ActionParam.PrimitiveType<'string'>;

    readonly microbialLoad: ActionParam.PrimitiveType<'double'>;

    readonly mineralContent?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Log inspection measurements (Brix, CO2 volumes, microbial load, mineral content, fill volume) and record pass/fail outcome.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordQualityInspection.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordQualityInspection.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Log inspection measurements (Brix, CO2 volumes, microbial load, mineral content, fill volume) and record pass/fail outcome.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [batchId]
 * @param {ActionParam.PrimitiveType<"double">} brixReading
 * @param {ActionParam.PrimitiveType<"double">} co2Volumes
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} [fillVolumeMl]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [inspectedAt]
 * @param {ActionParam.PrimitiveType<"string">} inspectionId
 * @param {ActionParam.PrimitiveType<"double">} microbialLoad
 * @param {ActionParam.PrimitiveType<"double">} [mineralContent]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordQualityInspection extends ActionDefinition<recordQualityInspection.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordQualityInspection';
    description: 'Log inspection measurements (Brix, CO2 volumes, microbial load, mineral content, fill volume) and record pass/fail outcome.';
    displayName: 'Record Quality Inspection';
    modifiedEntities: {
      QualityInspection: {
        created: true;
        modified: false;
      };
    };
    parameters: recordQualityInspection.ParamsDefinition;
    rid: 'ri.action.record-quality-inspection';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-quality-inspection';

    signatures: recordQualityInspection.Signatures;
  };
  apiName: 'recordQualityInspection';
  type: 'action';
  unsanitizedApiName: 'record-quality-inspection';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordQualityInspection: recordQualityInspection = {
  apiName: 'recordQualityInspection',
  type: 'action',
  unsanitizedApiName: 'record-quality-inspection',
  osdkMetadata: $osdkMetadata,
};
