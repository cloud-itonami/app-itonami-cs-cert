<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-cs-cert — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-cs-cert-v1`
- **Display Name**: ITonami Certification Credential Lifecycle
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `csCertCredentialLifecycleToRepositoryAnchor` -> `gov.RepositoryAnchor`, `csCertCredentialLifecycleToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `CandidateRecord` (PK: `entityId`) — A person or entity registered to pursue a certification program, carrying identity, eligibility, and admission state.
- `CertificationProgram` (PK: `entityId`) — A structured certification track comprising curriculum modules, assessment criteria, and credential tiers.
- `CurriculumModule` (PK: `entityId`) — An individual learning or assessment module within a certification program.
- `AssessmentSession` (PK: `entityId`) — A scheduled or completed assessment attempt by a candidate against a certification program.
- `CredentialIssuance` (PK: `entityId`) — An issued credential record linking a candidate to a certification program, with validity tracking.
- `RenewalRequest` (PK: `entityId`) — A request to renew or extend the validity of an existing credential.
