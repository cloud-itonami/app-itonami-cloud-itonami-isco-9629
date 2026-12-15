import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace initiateActorRun {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    advisorEngagedFlag: {
      displayName: 'AdvisorEngagedFlag';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    runLabel: {
      displayName: 'RunLabel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    startedAt: {
      displayName: 'StartedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    stepCount: {
      displayName: 'StepCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    successFlag: {
      displayName: 'SuccessFlag';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Start a new ElementaryWorkActor state-graph execution, engaging the advisor and governor nodes.
   */
  export interface Params {
    readonly advisorEngagedFlag: ActionParam.PrimitiveType<'boolean'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly runLabel: ActionParam.PrimitiveType<'string'>;

    readonly startedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly stepCount: ActionParam.PrimitiveType<'integer'>;

    readonly successFlag?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Start a new ElementaryWorkActor state-graph execution, engaging the advisor and governor nodes.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: initiateActorRun.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<initiateActorRun.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Start a new ElementaryWorkActor state-graph execution, engaging the advisor and governor nodes.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} advisorEngagedFlag
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} runLabel
 * @param {ActionParam.PrimitiveType<"timestamp">} [startedAt]
 * @param {ActionParam.PrimitiveType<"integer">} stepCount
 * @param {ActionParam.PrimitiveType<"boolean">} [successFlag]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface initiateActorRun extends ActionDefinition<initiateActorRun.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'initiateActorRun';
    description: 'Start a new ElementaryWorkActor state-graph execution, engaging the advisor and governor nodes.';
    displayName: 'Initiate Actor Run';
    modifiedEntities: {
      ActorRun: {
        created: true;
        modified: false;
      };
    };
    parameters: initiateActorRun.ParamsDefinition;
    rid: 'ri.action.initiate-actor-run';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'initiate-actor-run';

    signatures: initiateActorRun.Signatures;
  };
  apiName: 'initiateActorRun';
  type: 'action';
  unsanitizedApiName: 'initiate-actor-run';
  osdkMetadata: typeof $osdkMetadata;
}

export const initiateActorRun: initiateActorRun = {
  apiName: 'initiateActorRun',
  type: 'action',
  unsanitizedApiName: 'initiate-actor-run',
  osdkMetadata: $osdkMetadata,
};
