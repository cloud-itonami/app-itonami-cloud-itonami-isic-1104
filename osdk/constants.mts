export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-1104" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-110-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.softdrinkbottlingops" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic1104" as const;
export const ONTOLOGY_DISPLAY_NAME = "Soft Drink & Bottled Water Manufacturing Coordination" as const;
export const ONTOLOGY_SUMMARY = "Ontology for autonomous, compliant coordination of soft-drink and bottled-water plant operations from ingredient intake through mixing, carbonation, filling, inspection, labeling, and finished-product" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/soft-drink-bottling-ops-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ProductionBatch": "batchId",
  "IngredientLot": "lotId",
  "ProcessPhase": "phaseId",
  "QualityInspection": "inspectionId",
  "AuditLedgerEntry": "entryId",
  "ComplianceCheck": "checkId"
} as const;
export const ACTION_BINDINGS = {
  "log-ingredient-intake": {
    "objectType": "IngredientLot",
    "primaryKey": "lotId"
  },
  "advance-process-phase": {
    "objectType": "ProcessPhase",
    "primaryKey": "phaseId"
  },
  "record-quality-inspection": {
    "objectType": "QualityInspection",
    "primaryKey": "inspectionId"
  },
  "append-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entryId"
  },
  "run-compliance-check": {
    "objectType": "ComplianceCheck",
    "primaryKey": "checkId"
  },
  "release-production-batch": {
    "objectType": "ProductionBatch",
    "primaryKey": "batchId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
