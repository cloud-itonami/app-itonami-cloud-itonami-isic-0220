export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-0220" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-022-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.loggingoperations" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic0220" as const;
export const ONTOLOGY_DISPLAY_NAME = "Logging Operations Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for autonomous logging coordination covering harvest records, field operations, safety concerns, and supply procurement within ISIC Rev.5 0220." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/logging-operations-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "HarvestRecord": "entityId",
  "FieldOperation": "entityId",
  "SafetyConcern": "entityId",
  "SupplyOrder": "entityId",
  "AuditLedgerEntry": "entityId",
  "OperatorProfile": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "log-harvest-record": {
    "objectType": "HarvestRecord",
    "primaryKey": "entityId"
  },
  "schedule-field-operation": {
    "objectType": "FieldOperation",
    "primaryKey": "entityId"
  },
  "flag-safety-concern": {
    "objectType": "SafetyConcern",
    "primaryKey": "entityId"
  },
  "order-supplies": {
    "objectType": "SupplyOrder",
    "primaryKey": "entityId"
  },
  "register-operator-profile": {
    "objectType": "OperatorProfile",
    "primaryKey": "entityId"
  },
  "append-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
