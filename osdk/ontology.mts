import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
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

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-yem under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objTenderBidRecord = defineObject({
  apiName: "TenderBidRecord",
  displayName: "Tender Bid Record",
  pluralDisplayName: "Tender Bid Records",
  description: "A bid submitted by a contractor or supplier to a Yemeni public-sector tender, tracked per Supreme Authority for Oversight of Tenders and Auctions requirements.",
  primaryKeyPropertyApiName: "bidId",
  titlePropertyApiName: "bidId",
  implementsInterfaces: interfaceMapping,
  properties: {
    bidId: str(),
    tenderReference: str(),
    bidAmountYer: dbl(),
    submissionTimestamp: ts(),
    bidDocumentationComplete: bool(),
    contractorClassificationCertificate: str(),
    professionalPracticeLicense: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCommercialRegistryEntry = defineObject({
  apiName: "CommercialRegistryEntry",
  displayName: "Commercial Registry Entry",
  pluralDisplayName: "Commercial Registry Entrys",
  description: "A merchant or company registration record administered by the Ministry of Economy, Industry and Investment under Republican Decree-Law No. 33 of 1991.",
  primaryKeyPropertyApiName: "registryId",
  titlePropertyApiName: "registryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    registryId: str(),
    merchantName: str(),
    registrationDate: ts(),
    registrationDeadlineMet: bool(),
    companyType: str(),
    minimumCapitalYer: dbl(),
    registrationStatus: str(),
    bidId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWorkforceQuotaAssessment = defineObject({
  apiName: "WorkforceQuotaAssessment",
  displayName: "Workforce Quota Assessment",
  pluralDisplayName: "Workforce Quota Assessments",
  description: "An assessment of non-Yemeni workforce quota compliance for a market-entry entity, flagging quota-exceeded conditions.",
  primaryKeyPropertyApiName: "assessmentId",
  titlePropertyApiName: "assessmentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    assessmentId: str(),
    totalWorkforceCount: int(),
    yemeniWorkforceCount: int(),
    nonYemeniWorkforceCount: int(),
    quotaExceeded: bool(),
    assessmentTimestamp: ts(),
    requiresForeignWorkerHiring: bool(),
    registryId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceGovernorCheck = defineObject({
  apiName: "ComplianceGovernorCheck",
  displayName: "Compliance Governor Check",
  pluralDisplayName: "Compliance Governor Checks",
  description: "A single governor check within the seven-check compliance pipeline, tracking pass/fail status and override eligibility.",
  primaryKeyPropertyApiName: "checkId",
  titlePropertyApiName: "checkId",
  implementsInterfaces: interfaceMapping,
  properties: {
    checkId: str(),
    checkName: str(),
    checkPriority: int(),
    checkResult: str(),
    isHardViolation: bool(),
    checkTimestamp: ts(),
    approverOverrideEligible: bool(),
    assessmentId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStatutoryBasisCitation = defineObject({
  apiName: "StatutoryBasisCitation",
  displayName: "Statutory Basis Citation",
  pluralDisplayName: "Statutory Basis Citations",
  description: "A citation to a specific Yemeni law, decree, or regulation that grounds a compliance determination.",
  primaryKeyPropertyApiName: "citationId",
  titlePropertyApiName: "citationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    citationId: str(),
    lawName: str(),
    articleNumber: str(),
    sourceUrl: str(),
    enactmentDate: ts(),
    amendmentDate: ts(),
    checkId: str(),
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
  description: "An append-only audit record capturing a state transition in the market-entry compliance pipeline.",
  primaryKeyPropertyApiName: "ledgerEntryId",
  titlePropertyApiName: "ledgerEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ledgerEntryId: str(),
    pipelineState: str(),
    transitionTimestamp: ts(),
    actorIdentifier: str(),
    decisionOutcome: str(),
    immutable: bool(),
    bidId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkTenderBidHasRegistryEntry = defineLink({
  apiName: "tenderBidHasRegistryEntry",
  one: {
    object: objTenderBidRecord,
    metadata: {
      apiName: "registryEntries",
      displayName: "registryEntries",
      pluralDisplayName: "registryEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCommercialRegistryEntry,
    metadata: {
      apiName: "tenderBids",
      displayName: "tenderBids",
      pluralDisplayName: "tenderBids",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "bidId",
});

export const linkRegistryEntryHasQuotaAssessment = defineLink({
  apiName: "registryEntryHasQuotaAssessment",
  one: {
    object: objCommercialRegistryEntry,
    metadata: {
      apiName: "quotaAssessments",
      displayName: "quotaAssessments",
      pluralDisplayName: "quotaAssessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWorkforceQuotaAssessment,
    metadata: {
      apiName: "registryEntry",
      displayName: "registryEntry",
      pluralDisplayName: "registryEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "registryId",
});

export const linkQuotaAssessmentHasGovernorCheck = defineLink({
  apiName: "quotaAssessmentHasGovernorCheck",
  one: {
    object: objWorkforceQuotaAssessment,
    metadata: {
      apiName: "governorChecks",
      displayName: "governorChecks",
      pluralDisplayName: "governorChecks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceGovernorCheck,
    metadata: {
      apiName: "quotaAssessment",
      displayName: "quotaAssessment",
      pluralDisplayName: "quotaAssessment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "assessmentId",
});

export const linkGovernorCheckCitesStatutoryBasis = defineLink({
  apiName: "governorCheckCitesStatutoryBasis",
  one: {
    object: objComplianceGovernorCheck,
    metadata: {
      apiName: "statutoryBasisCitations",
      displayName: "statutoryBasisCitations",
      pluralDisplayName: "statutoryBasisCitations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStatutoryBasisCitation,
    metadata: {
      apiName: "governorChecks",
      displayName: "governorChecks",
      pluralDisplayName: "governorChecks",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "checkId",
});

export const linkTenderBidHasAuditLedgerEntries = defineLink({
  apiName: "tenderBidHasAuditLedgerEntries",
  one: {
    object: objTenderBidRecord,
    metadata: {
      apiName: "auditLedgerEntries",
      displayName: "auditLedgerEntries",
      pluralDisplayName: "auditLedgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "tenderBid",
      displayName: "tenderBid",
      pluralDisplayName: "tenderBid",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "bidId",
});

export const actionSubmitTenderBid = defineCreateObjectAction({
  objectType: objTenderBidRecord,
  apiName: "submit-tender-bid",
  displayName: "Submit Tender Bid",
  description: "Creates a new tender bid record and validates that all Art. 9(b) documentation is attached.",
  status: "active",
  parameterConfiguration: {
    bidId: reqStr(),
    tenderReference: reqStr(),
    bidAmountYer: reqDbl(),
    submissionTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterCommercialEntity = defineCreateObjectAction({
  objectType: objCommercialRegistryEntry,
  apiName: "register-commercial-entity",
  displayName: "Register Commercial Entity",
  description: "Registers a new merchant or company in the commercial registry and checks the 60-day deadline.",
  status: "active",
  parameterConfiguration: {
    registryId: reqStr(),
    merchantName: reqStr(),
    registrationDate: reqTs(),
    registrationDeadlineMet: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssessWorkforceQuota = defineCreateObjectAction({
  objectType: objWorkforceQuotaAssessment,
  apiName: "assess-workforce-quota",
  displayName: "Assess Workforce Quota",
  description: "Evaluates the non-Yemeni workforce quota for an entity and flags quota-exceeded conditions.",
  status: "active",
  parameterConfiguration: {
    assessmentId: reqStr(),
    totalWorkforceCount: reqInt(),
    yemeniWorkforceCount: reqInt(),
    nonYemeniWorkforceCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionExecuteGovernorCheck = defineCreateObjectAction({
  objectType: objComplianceGovernorCheck,
  apiName: "execute-governor-check",
  displayName: "Execute Governor Check",
  description: "Runs a single governor check in priority order and records pass/fail/hold result.",
  status: "active",
  parameterConfiguration: {
    checkId: reqStr(),
    checkName: reqStr(),
    checkPriority: reqInt(),
    checkResult: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordAuditLedgerEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "record-audit-ledger-entry",
  displayName: "Record Audit Ledger Entry",
  description: "Appends an immutable audit entry to the ledger capturing a pipeline state transition.",
  status: "active",
  parameterConfiguration: {
    ledgerEntryId: reqStr(),
    pipelineState: reqStr(),
    transitionTimestamp: reqTs(),
    actorIdentifier: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCiteStatutoryBasis = defineCreateObjectAction({
  objectType: objStatutoryBasisCitation,
  apiName: "cite-statutory-basis",
  displayName: "Cite Statutory Basis",
  description: "Registers a new statutory citation linking a law or decree to a compliance determination.",
  status: "active",
  parameterConfiguration: {
    citationId: reqStr(),
    lawName: reqStr(),
    articleNumber: reqStr(),
    sourceUrl: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
