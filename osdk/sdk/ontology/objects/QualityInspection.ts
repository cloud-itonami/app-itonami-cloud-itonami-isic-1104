import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ProductionBatch } from './ProductionBatch.js';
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

export namespace QualityInspection {
  export type PropertyKeys =
    | 'batchId'
    | 'brixReading'
    | 'co2Volumes'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'fillVolumeMl'
    | 'governanceStatus'
    | 'inspectedAt'
    | 'inspectionId'
    | 'microbialLoad'
    | 'mineralContent'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly parentBatch: $SingleLinkAccessor<ProductionBatch>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BatchId'
     */
    readonly batchId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'BrixReading'
     */
    readonly brixReading: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Co2Volumes'
     */
    readonly co2Volumes: $PropType['double'] | undefined;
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
     *   display name: 'FillVolumeMl'
     */
    readonly fillVolumeMl: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'InspectedAt'
     */
    readonly inspectedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'InspectionId'
     */
    readonly inspectionId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'MicrobialLoad'
     */
    readonly microbialLoad: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MineralContent'
     */
    readonly mineralContent: $PropType['double'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<QualityInspection, QualityInspection.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof QualityInspection.Props = keyof QualityInspection.Props,
  > = $Osdk.Instance<QualityInspection, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof QualityInspection.Props = keyof QualityInspection.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface QualityInspection extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'QualityInspection';
  primaryKeyApiName: 'inspectionId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: QualityInspection.ObjectSet;
    props: QualityInspection.Props;
    linksType: QualityInspection.Links;
    strictProps: QualityInspection.StrictProps;
    requiredProps: 'inspectionId';
    apiName: 'QualityInspection';
    description: 'A recorded quality inspection event on a production batch, covering Brix, CO2 volumes, microbial load, mineral content, and fill-volume measurements.';
    displayName: 'Quality Inspection';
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
      parentBatch: $ObjectMetadata.Link<ProductionBatch, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'inspectionId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BatchId'
       */
      batchId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BrixReading'
       */
      brixReading: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Co2Volumes'
       */
      co2Volumes: $PropertyDef<'double', 'nullable', 'single'>;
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
       *   display name: 'FillVolumeMl'
       */
      fillVolumeMl: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'InspectedAt'
       */
      inspectedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'InspectionId'
       */
      inspectionId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MicrobialLoad'
       */
      microbialLoad: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MineralContent'
       */
      mineralContent: $PropertyDef<'double', 'nullable', 'single'>;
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
    rid: 'ri.QualityInspection';
    status: 'ACTIVE';
    titleProperty: 'inspectionId';
    type: 'object';
    visibility: undefined;
  };
}

export const QualityInspection = {
  type: 'object',
  apiName: 'QualityInspection',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'inspectionId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.QualityInspection',
  },
} satisfies QualityInspection & { internalDoNotUseMetadata: { rid: string } } as QualityInspection;
