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

export const objCrewRoster = defineObject({
  apiName: "CrewRoster",
  displayName: "Crew Roster",
  pluralDisplayName: "Crew Rosters",
  description: "A registered crew of elementary workers assigned to a site, managed under the governor-gated actor.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    crewName: str(),
    headcount: int(),
    iscoCode: str(),
    activeFlag: bool(),
    lastUpdated: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWorkSite = defineObject({
  apiName: "WorkSite",
  displayName: "Work Site",
  pluralDisplayName: "Work Sites",
  description: "A physical or logical site where elementary labour tasks are scheduled and coordinated.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    siteName: str(),
    capacity: int(),
    safetyLevel: str(),
    operationalFlag: bool(),
    lastInspection: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTaskAssignment = defineObject({
  apiName: "TaskAssignment",
  displayName: "Task Assignment",
  pluralDisplayName: "Task Assignments",
  description: "A discrete elementary-labour task assigned to a crew member at a specific site.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    taskDescription: str(),
    estimatedHours: dbl(),
    priority: str(),
    completedFlag: bool(),
    assignedAt: ts(),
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
  displayName: "Supply Order",
  pluralDisplayName: "Supply Orders",
  description: "A logistics coordination record for materials or equipment needed at a work site.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    itemDescription: str(),
    quantity: int(),
    unitCost: dbl(),
    fulfilledFlag: bool(),
    orderedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorDecision = defineObject({
  apiName: "GovernorDecision",
  displayName: "Governor Decision",
  pluralDisplayName: "Governor Decisions",
  description: "An audit-ledger record of a governor-gated decision made by the ElementaryWorkGovernor actor.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionType: str(),
    rationale: str(),
    physicsScore: dbl(),
    governorActiveFlag: bool(),
    decidedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objActorRun = defineObject({
  apiName: "ActorRun",
  displayName: "Actor Run",
  pluralDisplayName: "Actor Runs",
  description: "A single execution of the ElementaryWorkActor state-graph, tracking advisor and governor interactions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    runLabel: str(),
    stepCount: int(),
    advisorEngagedFlag: bool(),
    successFlag: bool(),
    startedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCrewAssignedToSite = defineLink({
  apiName: "crewAssignedToSite",
  one: {
    object: objCrewRoster,
    metadata: {
      apiName: "assignedSites",
      displayName: "assignedSites",
      pluralDisplayName: "assignedSites",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWorkSite,
    metadata: {
      apiName: "assignedCrews",
      displayName: "assignedCrews",
      pluralDisplayName: "assignedCrews",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTaskAssignedToCrew = defineLink({
  apiName: "taskAssignedToCrew",
  one: {
    object: objTaskAssignment,
    metadata: {
      apiName: "assignedTasks",
      displayName: "assignedTasks",
      pluralDisplayName: "assignedTasks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCrewRoster,
    metadata: {
      apiName: "assignedCrew",
      displayName: "assignedCrew",
      pluralDisplayName: "assignedCrew",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSupplyOrderedForSite = defineLink({
  apiName: "supplyOrderedForSite",
  one: {
    object: objSupplyOrder,
    metadata: {
      apiName: "siteSupplyOrders",
      displayName: "siteSupplyOrders",
      pluralDisplayName: "siteSupplyOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWorkSite,
    metadata: {
      apiName: "orderedSite",
      displayName: "orderedSite",
      pluralDisplayName: "orderedSite",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorReviewedTask = defineLink({
  apiName: "governorReviewedTask",
  one: {
    object: objGovernorDecision,
    metadata: {
      apiName: "reviewedTasks",
      displayName: "reviewedTasks",
      pluralDisplayName: "reviewedTasks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTaskAssignment,
    metadata: {
      apiName: "reviewingDecision",
      displayName: "reviewingDecision",
      pluralDisplayName: "reviewingDecision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkActorRunProducedDecision = defineLink({
  apiName: "actorRunProducedDecision",
  one: {
    object: objActorRun,
    metadata: {
      apiName: "producedDecisions",
      displayName: "producedDecisions",
      pluralDisplayName: "producedDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorDecision,
    metadata: {
      apiName: "producingRun",
      displayName: "producingRun",
      pluralDisplayName: "producingRun",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterCrewRoster = defineCreateObjectAction({
  objectType: objCrewRoster,
  apiName: "register-crew-roster",
  displayName: "Register Crew Roster",
  description: "Create a new crew roster entry with validated headcount and ISCO-08 9629 code assignment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    crewName: reqStr(),
    headcount: reqInt(),
    iscoCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssignTaskToCrew = defineCreateObjectAction({
  objectType: objTaskAssignment,
  apiName: "assign-task-to-crew",
  displayName: "Assign Task to Crew",
  description: "Assign a discrete elementary-labour task to a crew roster, triggering governor review if priority is critical.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    taskDescription: reqStr(),
    estimatedHours: reqDbl(),
    priority: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPlaceSupplyOrder = defineCreateObjectAction({
  objectType: objSupplyOrder,
  apiName: "place-supply-order",
  displayName: "Place Supply Order",
  description: "Create a logistics coordination supply order linked to a work site with quantity and cost validation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    itemDescription: reqStr(),
    quantity: reqInt(),
    unitCost: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordGovernorDecision = defineCreateObjectAction({
  objectType: objGovernorDecision,
  apiName: "record-governor-decision",
  displayName: "Record Governor Decision",
  description: "Log a governor-gated decision into the audit ledger with physics-score evaluation from the robotics solver.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionType: reqStr(),
    rationale: reqStr(),
    physicsScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInitiateActorRun = defineCreateObjectAction({
  objectType: objActorRun,
  apiName: "initiate-actor-run",
  displayName: "Initiate Actor Run",
  description: "Start a new ElementaryWorkActor state-graph execution, engaging the advisor and governor nodes.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    runLabel: reqStr(),
    stepCount: reqInt(),
    advisorEngagedFlag: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
