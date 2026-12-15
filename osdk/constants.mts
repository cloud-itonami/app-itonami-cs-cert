export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cs-cert" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cs-cert-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.cscertitonami" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCsCert" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami Certification Service" as const;
export const ONTOLOGY_SUMMARY = "Ontology for managing certification programs, candidate assessments, and credential issuance within the Itonami cloud services platform." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/cs-cert-itonami-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CertificationProgram": "entityId",
  "CandidateRecord": "entityId",
  "AssessmentSession": "entityId",
  "CredentialIssuance": "entityId",
  "CurriculumModule": "entityId",
  "RenewalRequest": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-candidate": {
    "objectType": "CandidateRecord",
    "primaryKey": "entityId"
  },
  "schedule-assessment": {
    "objectType": "AssessmentSession",
    "primaryKey": "entityId"
  },
  "issue-credential": {
    "objectType": "CredentialIssuance",
    "primaryKey": "entityId"
  },
  "submit-renewal": {
    "objectType": "RenewalRequest",
    "primaryKey": "entityId"
  },
  "revoke-credential": {
    "objectType": "CredentialIssuance",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
