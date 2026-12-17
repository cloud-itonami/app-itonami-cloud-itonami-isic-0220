import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objHarvestRecord = defineObject({
  apiName: "HarvestRecord",
  displayName: "Timber Harvest Record",
  pluralDisplayName: "Timber Harvest Records",
  description: "Administrative record of timber volume, species, and site data logged during harvesting operations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    species: str(),
    volumeCubicMeters: dbl(),
    siteCode: str(),
    harvestDate: ts(),
    operatorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFieldOperation = defineObject({
  apiName: "FieldOperation",
  displayName: "Field Operation Schedule",
  pluralDisplayName: "Field Operation Schedules",
  description: "Scheduling proposal for felling, skidding, or hauling field operations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operationType: str(),
    scheduledStart: ts(),
    scheduledEnd: ts(),
    crewSize: int(),
    equipmentList: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyConcern = defineObject({
  apiName: "SafetyConcern",
  displayName: "Safety Concern Flag",
  pluralDisplayName: "Safety Concern Flags",
  description: "Escalated flag for terrain, weather, or equipment hazards requiring immediate attention.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    hazardCategory: str(),
    severityLevel: int(),
    flaggedAt: ts(),
    resolved: bool(),
    description: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplyOrder = defineObject({
  apiName: "SupplyOrder",
  displayName: "Supply Procurement Order",
  pluralDisplayName: "Supply Procurement Orders",
  description: "Proposal for fuel, equipment, or permit-fee procurement for logging operations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    supplyCategory: str(),
    estimatedCost: dbl(),
    requestedBy: str(),
    orderDate: ts(),
    approved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "Append-only immutable record of every governor decision and actor proposal in the logging coordination system.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operationCode: str(),
    effectType: str(),
    governorVerdict: str(),
    recordedAt: ts(),
    immutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOperatorProfile = defineObject({
  apiName: "OperatorProfile",
  displayName: "Qualified Operator Profile",
  pluralDisplayName: "Qualified Operator Profiles",
  description: "Profile of a qualified operator authorized to run logging operations within the cooperative.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operatorName: str(),
    certificationLevel: str(),
    activeSince: ts(),
    cooperativeAffiliation: str(),
    safetyTrainingComplete: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkHarvestRecordBelongsToOperation = defineLink({
  apiName: "harvestRecordBelongsToOperation",
  one: {
    object: objHarvestRecord,
    metadata: {
      apiName: "harvestRecords",
      displayName: "harvestRecords",
      pluralDisplayName: "harvestRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFieldOperation,
    metadata: {
      apiName: "fieldOperation",
      displayName: "fieldOperation",
      pluralDisplayName: "fieldOperation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSafetyConcernAffectsOperation = defineLink({
  apiName: "safetyConcernAffectsOperation",
  one: {
    object: objSafetyConcern,
    metadata: {
      apiName: "safetyConcerns",
      displayName: "safetyConcerns",
      pluralDisplayName: "safetyConcerns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFieldOperation,
    metadata: {
      apiName: "fieldOperationRef2",
      displayName: "fieldOperationRef2",
      pluralDisplayName: "fieldOperationRef2",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSupplyOrderSupportsOperation = defineLink({
  apiName: "supplyOrderSupportsOperation",
  one: {
    object: objSupplyOrder,
    metadata: {
      apiName: "supplyOrders",
      displayName: "supplyOrders",
      pluralDisplayName: "supplyOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFieldOperation,
    metadata: {
      apiName: "fieldOperationRef3",
      displayName: "fieldOperationRef3",
      pluralDisplayName: "fieldOperationRef3",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOperatorExecutesOperation = defineLink({
  apiName: "operatorExecutesOperation",
  one: {
    object: objOperatorProfile,
    metadata: {
      apiName: "executedOperations",
      displayName: "executedOperations",
      pluralDisplayName: "executedOperations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFieldOperation,
    metadata: {
      apiName: "operator",
      displayName: "operator",
      pluralDisplayName: "operator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAuditEntryRecordsOperation = defineLink({
  apiName: "auditEntryRecordsOperation",
  one: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFieldOperation,
    metadata: {
      apiName: "fieldOperationRef5",
      displayName: "fieldOperationRef5",
      pluralDisplayName: "fieldOperationRef5",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionLogHarvestRecord = defineCreateObjectAction({
  objectType: objHarvestRecord,
  apiName: "log-harvest-record",
  displayName: "Log Harvest Record",
  description: "Create a new timber harvest record with volume, species, and site data. Administrative logging only — not an operational decision.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    species: reqStr(),
    volumeCubicMeters: reqDbl(),
    siteCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleFieldOperation = defineCreateObjectAction({
  objectType: objFieldOperation,
  apiName: "schedule-field-operation",
  displayName: "Schedule Field Operation",
  description: "Propose a felling, skidding, or hauling schedule. Effect is propose-only; governor must review before execution.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    operationType: reqStr(),
    scheduledStart: reqTs(),
    scheduledEnd: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagSafetyConcern = defineCreateObjectAction({
  objectType: objSafetyConcern,
  apiName: "flag-safety-concern",
  displayName: "Flag Safety Concern",
  description: "Raise a terrain, weather, or equipment hazard flag. Always escalates to the governor regardless of severity.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    hazardCategory: reqStr(),
    severityLevel: reqInt(),
    flaggedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionOrderSupplies = defineCreateObjectAction({
  objectType: objSupplyOrder,
  apiName: "order-supplies",
  displayName: "Order Supplies",
  description: "Propose procurement of fuel, equipment, or permit fees. Propose-only effect; no direct purchasing authority.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    supplyCategory: reqStr(),
    estimatedCost: reqDbl(),
    requestedBy: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterOperatorProfile = defineCreateObjectAction({
  objectType: objOperatorProfile,
  apiName: "register-operator-profile",
  displayName: "Register Operator Profile",
  description: "Register a new qualified operator with certification and cooperative affiliation details.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    operatorName: reqStr(),
    certificationLevel: reqStr(),
    activeSince: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-entry",
  displayName: "Append Audit Entry",
  description: "Append an immutable entry to the audit ledger recording a governor verdict or actor proposal.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    operationCode: reqStr(),
    effectType: reqStr(),
    governorVerdict: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
