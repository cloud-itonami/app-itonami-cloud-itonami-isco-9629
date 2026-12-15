export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-9629" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-962-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.elementarylaboursitescheduling" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco9629" as const;
export const ONTOLOGY_DISPLAY_NAME = "Elementary Labour Site Scheduling & Logistics Coordination" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISCO-08 9629 (Elementary Workers Not Elsewhere Classified) covering crew scheduling, site logistics, and governor-gated actor coordination for a forkable OSS elementary-labour practice." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/elementary-labour-site-scheduling-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CrewRoster": "entityId",
  "WorkSite": "entityId",
  "TaskAssignment": "entityId",
  "SupplyOrder": "entityId",
  "GovernorDecision": "entityId",
  "ActorRun": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-crew-roster": {
    "objectType": "CrewRoster",
    "primaryKey": "entityId"
  },
  "assign-task-to-crew": {
    "objectType": "TaskAssignment",
    "primaryKey": "entityId"
  },
  "place-supply-order": {
    "objectType": "SupplyOrder",
    "primaryKey": "entityId"
  },
  "record-governor-decision": {
    "objectType": "GovernorDecision",
    "primaryKey": "entityId"
  },
  "initiate-actor-run": {
    "objectType": "ActorRun",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
