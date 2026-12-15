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
  description: "Common governed interface for cloud-itonami/app-itonami-cs-cert under ADR-2608130100 and ADR-0093.",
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

export const objCertificationProgram = defineObject({
  apiName: "CertificationProgram",
  displayName: "Certification Program",
  pluralDisplayName: "Certification Programs",
  description: "A structured certification track offered by Itonami, defining scope, prerequisites, and validity period.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    programCode: str(),
    programName: str(),
    validityMonths: int(),
    isActive: bool(),
    lastUpdated: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCandidateRecord = defineObject({
  apiName: "CandidateRecord",
  displayName: "Candidate Record",
  pluralDisplayName: "Candidate Records",
  description: "An individual pursuing one or more certifications, tracking enrollment status and assessment history.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    candidateName: str(),
    organizationAffiliation: str(),
    enrollmentDate: ts(),
    assessmentCount: int(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAssessmentSession = defineObject({
  apiName: "AssessmentSession",
  displayName: "Assessment Session",
  pluralDisplayName: "Assessment Sessions",
  description: "A scheduled or completed examination event linked to a candidate and certification program.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sessionCode: str(),
    scheduledDate: ts(),
    score: dbl(),
    passingThreshold: dbl(),
    isCompleted: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCredentialIssuance = defineObject({
  apiName: "CredentialIssuance",
  displayName: "Credential Issuance",
  pluralDisplayName: "Credential Issuances",
  description: "A formal credential granted to a candidate upon successful completion of a certification program.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    credentialId: str(),
    issuedDate: ts(),
    expiryDate: ts(),
    isRevoked: bool(),
    issuingAuthority: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCurriculumModule = defineObject({
  apiName: "CurriculumModule",
  displayName: "Curriculum Module",
  pluralDisplayName: "Curriculum Modules",
  description: "A discrete learning unit within a certification program covering specific knowledge domains.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    moduleCode: str(),
    moduleTitle: str(),
    durationHours: int(),
    isMandatory: bool(),
    contentVersion: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRenewalRequest = defineObject({
  apiName: "RenewalRequest",
  displayName: "Renewal Request",
  pluralDisplayName: "Renewal Requests",
  description: "A request to renew or extend the validity of an existing credential.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    requestDate: ts(),
    requestedExtensionMonths: int(),
    isApproved: bool(),
    reviewerNotes: str(),
    feeAmount: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkProgramHasModule = defineLink({
  apiName: "programHasModule",
  one: {
    object: objCertificationProgram,
    metadata: {
      apiName: "curriculumModules",
      displayName: "curriculumModules",
      pluralDisplayName: "curriculumModules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCurriculumModule,
    metadata: {
      apiName: "parentProgram",
      displayName: "parentProgram",
      pluralDisplayName: "parentProgram",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCandidateEnrolledInProgram = defineLink({
  apiName: "candidateEnrolledInProgram",
  one: {
    object: objCandidateRecord,
    metadata: {
      apiName: "enrolledPrograms",
      displayName: "enrolledPrograms",
      pluralDisplayName: "enrolledPrograms",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCertificationProgram,
    metadata: {
      apiName: "enrolledCandidates",
      displayName: "enrolledCandidates",
      pluralDisplayName: "enrolledCandidates",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCandidateHasAssessment = defineLink({
  apiName: "candidateHasAssessment",
  one: {
    object: objCandidateRecord,
    metadata: {
      apiName: "assessmentSessions",
      displayName: "assessmentSessions",
      pluralDisplayName: "assessmentSessions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAssessmentSession,
    metadata: {
      apiName: "candidate",
      displayName: "candidate",
      pluralDisplayName: "candidate",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAssessmentYieldsCredential = defineLink({
  apiName: "assessmentYieldsCredential",
  one: {
    object: objAssessmentSession,
    metadata: {
      apiName: "issuedCredentials",
      displayName: "issuedCredentials",
      pluralDisplayName: "issuedCredentials",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCredentialIssuance,
    metadata: {
      apiName: "sourceAssessment",
      displayName: "sourceAssessment",
      pluralDisplayName: "sourceAssessment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCredentialHasRenewal = defineLink({
  apiName: "credentialHasRenewal",
  one: {
    object: objCredentialIssuance,
    metadata: {
      apiName: "renewalRequests",
      displayName: "renewalRequests",
      pluralDisplayName: "renewalRequests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRenewalRequest,
    metadata: {
      apiName: "parentCredential",
      displayName: "parentCredential",
      pluralDisplayName: "parentCredential",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterCandidate = defineCreateObjectAction({
  objectType: objCandidateRecord,
  apiName: "register-candidate",
  displayName: "Register Candidate",
  description: "Creates a new candidate record and initiates enrollment tracking.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    candidateName: reqStr(),
    organizationAffiliation: reqStr(),
    enrollmentDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleAssessment = defineCreateObjectAction({
  objectType: objAssessmentSession,
  apiName: "schedule-assessment",
  displayName: "Schedule Assessment",
  description: "Creates a new assessment session linked to a candidate and program.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sessionCode: reqStr(),
    scheduledDate: reqTs(),
    score: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueCredential = defineCreateObjectAction({
  objectType: objCredentialIssuance,
  apiName: "issue-credential",
  displayName: "Issue Credential",
  description: "Grants a credential to a candidate upon passing the final assessment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    credentialId: reqStr(),
    issuedDate: reqTs(),
    expiryDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitRenewal = defineCreateObjectAction({
  objectType: objRenewalRequest,
  apiName: "submit-renewal",
  displayName: "Submit Renewal",
  description: "Initiates a renewal request for an expiring credential.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    requestDate: reqTs(),
    requestedExtensionMonths: reqInt(),
    isApproved: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRevokeCredential = defineCreateObjectAction({
  objectType: objCredentialIssuance,
  apiName: "revoke-credential",
  displayName: "Revoke Credential",
  description: "Marks an issued credential as revoked for policy violations.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    credentialId: reqStr(),
    issuedDate: reqTs(),
    expiryDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
