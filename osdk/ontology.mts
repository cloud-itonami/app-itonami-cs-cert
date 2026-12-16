import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objCandidateRecord = defineObject({
  apiName: "CandidateRecord",
  displayName: "Candidate Record",
  pluralDisplayName: "Candidate Records",
  description: "A person or entity registered to pursue a certification program, carrying identity, eligibility, and admission state.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    displayName: str(),
    registrationDate: ts(),
    eligibilityScore: dbl(),
    admissionStatus: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCertificationProgram = defineObject({
  apiName: "CertificationProgram",
  displayName: "Certification Program",
  pluralDisplayName: "Certification Programs",
  description: "A structured certification track comprising curriculum modules, assessment criteria, and credential tiers.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    programName: str(),
    tierLevel: int(),
    validityPeriodDays: int(),
    isActive: bool(),
    lastModified: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCurriculumModule = defineObject({
  apiName: "CurriculumModule",
  displayName: "Curriculum Module",
  pluralDisplayName: "Curriculum Modules",
  description: "An individual learning or assessment module within a certification program.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    moduleName: str(),
    sequenceOrder: int(),
    passingThreshold: dbl(),
    isMandatory: bool(),
    estimatedDurationMinutes: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAssessmentSession = defineObject({
  apiName: "AssessmentSession",
  displayName: "Assessment Session",
  pluralDisplayName: "Assessment Sessions",
  description: "A scheduled or completed assessment attempt by a candidate against a certification program.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    scheduledDate: ts(),
    completedDate: ts(),
    rawScore: dbl(),
    normalizedScore: dbl(),
    sessionStatus: str(),
    proctorId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCredentialIssuance = defineObject({
  apiName: "CredentialIssuance",
  displayName: "Credential Issuance",
  pluralDisplayName: "Credential Issuances",
  description: "An issued credential record linking a candidate to a certification program, with validity tracking.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    credentialId: str(),
    issuedDate: ts(),
    expiryDate: ts(),
    issuanceStatus: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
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
    submittedDate: ts(),
    requestedExtensionDays: int(),
    reviewStatus: str(),
    reviewerId: str(),
    decisionDate: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCandidateEnrollsInProgram = defineLink({
  apiName: "candidateEnrollsInProgram",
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

export const linkProgramContainsModule = defineLink({
  apiName: "programContainsModule",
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

export const linkCandidateCompletesAssessment = defineLink({
  apiName: "candidateCompletesAssessment",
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

export const linkToRepositoryAnchor = defineLink({
  apiName: "csCertCredentialLifecycleToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "csCertCredentialLifecycleGovernedRecords",
      displayName: "csCertCredentialLifecycleGovernedRecords",
      pluralDisplayName: "csCertCredentialLifecycleGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCandidateRecord,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "csCertCredentialLifecycleToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "csCertCredentialLifecycleDomainItems",
      displayName: "csCertCredentialLifecycleDomainItems",
      pluralDisplayName: "csCertCredentialLifecycleDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCandidateRecord,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterCandidate = defineCreateObjectAction({
  objectType: objCandidateRecord,
  apiName: "register-candidate",
  displayName: "Register Candidate",
  description: "Creates a new candidate record, validates prerequisite eligibility, and computes the initial admission status and validation digest.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    displayName: reqStr(),
    registrationDate: reqTs(),
    eligibilityScore: reqDbl(),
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
  description: "Schedules a new assessment session for an admitted candidate against a specific certification program, assigning a proctor and setting the scheduled date.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    scheduledDate: reqTs(),
    completedDate: reqTs(),
    rawScore: reqDbl(),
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
  description: "Issues a credential to a candidate upon successful assessment completion, computing the expiry date from the program's validity period and binding the validation digest.",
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
  description: "Submits a renewal request for an existing credential, validating that the credential is within the renewal window and not already revoked.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    submittedDate: reqTs(),
    requestedExtensionDays: reqInt(),
    reviewStatus: reqStr(),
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
  description: "Revokes an active credential, updating its issuance status and blocking further egress under the Green-Cross ADR-2608130100 posture.",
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
