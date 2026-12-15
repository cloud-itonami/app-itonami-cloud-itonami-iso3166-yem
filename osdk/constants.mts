export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-yem" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.yemenmarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Yem" as const;
export const ONTOLOGY_DISPLAY_NAME = "Yemen Public-Sector Market-Entry & Procurement Compliance" as const;
export const ONTOLOGY_SUMMARY = "Ontology for tracking Yemeni public-sector market-entry compliance, tender eligibility, and workforce-quota governance under Yemeni statutory frameworks." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/yemen-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "TenderBidRecord": "bidId",
  "CommercialRegistryEntry": "registryId",
  "WorkforceQuotaAssessment": "assessmentId",
  "ComplianceGovernorCheck": "checkId",
  "StatutoryBasisCitation": "citationId",
  "AuditLedgerEntry": "ledgerEntryId"
} as const;
export const ACTION_BINDINGS = {
  "submit-tender-bid": {
    "objectType": "TenderBidRecord",
    "primaryKey": "bidId"
  },
  "register-commercial-entity": {
    "objectType": "CommercialRegistryEntry",
    "primaryKey": "registryId"
  },
  "assess-workforce-quota": {
    "objectType": "WorkforceQuotaAssessment",
    "primaryKey": "assessmentId"
  },
  "execute-governor-check": {
    "objectType": "ComplianceGovernorCheck",
    "primaryKey": "checkId"
  },
  "record-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "ledgerEntryId"
  },
  "cite-statutory-basis": {
    "objectType": "StatutoryBasisCitation",
    "primaryKey": "citationId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
