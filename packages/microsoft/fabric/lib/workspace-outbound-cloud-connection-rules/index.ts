// https://registry.terraform.io/providers/microsoft/fabric/1.10.0/docs/resources/workspace_outbound_cloud_connection_rules
// generated from terraform resource schema

import { Construct } from 'constructs';
import * as cdktf from 'cdktf';

// Configuration

export interface WorkspaceOutboundCloudConnectionRulesConfig extends cdktf.TerraformMetaArguments {
  /**
  * Defines the default behavior for all cloud connection types that are not explicitly listed in the rules array. If set to "Allow", all unspecified connection types are permitted by default. If set to "Deny", all unspecified connection types are blocked by default unless explicitly allowed. This setting acts as a global fallback policy and is critical for enforcing a secure default posture in environments where only known and trusted connections should be permitted. Value must be one of : `Allow`, `Deny`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/microsoft/fabric/1.10.0/docs/resources/workspace_outbound_cloud_connection_rules#default_action WorkspaceOutboundCloudConnectionRules#default_action}
  */
  readonly defaultAction: string;
  /**
  * A set of rules that define outbound access behavior for specific cloud connection types. Each rule may include endpoint-based or workspace-based restrictions depending on supported connection types. Value defaults to `[]`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/microsoft/fabric/1.10.0/docs/resources/workspace_outbound_cloud_connection_rules#rules WorkspaceOutboundCloudConnectionRules#rules}
  */
  readonly rules?: WorkspaceOutboundCloudConnectionRulesRules[] | cdktf.IResolvable;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/microsoft/fabric/1.10.0/docs/resources/workspace_outbound_cloud_connection_rules#timeouts WorkspaceOutboundCloudConnectionRules#timeouts}
  */
  readonly timeouts?: WorkspaceOutboundCloudConnectionRulesTimeouts;
  /**
  * <i style="color:red;font-weight: bold">(ForceNew)</i> The Workspace ID.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/microsoft/fabric/1.10.0/docs/resources/workspace_outbound_cloud_connection_rules#workspace_id WorkspaceOutboundCloudConnectionRules#workspace_id}
  */
  readonly workspaceId: string;
}
export interface WorkspaceOutboundCloudConnectionRulesRulesAllowedEndpoints {
  /**
  * A wildcard-supported pattern that defines the allowed external endpoint. Examples include *.microsoft.com, api.contoso.com, or data.partner.org.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/microsoft/fabric/1.10.0/docs/resources/workspace_outbound_cloud_connection_rules#hostname_pattern WorkspaceOutboundCloudConnectionRules#hostname_pattern}
  */
  readonly hostnamePattern: string;
}

export function workspaceOutboundCloudConnectionRulesRulesAllowedEndpointsToTerraform(struct?: WorkspaceOutboundCloudConnectionRulesRulesAllowedEndpoints | cdktf.IResolvable): any {
  if (!cdktf.canInspect(struct) || cdktf.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktf.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdk.tf/complex-object-as-configuration");
  }
  return {
    hostname_pattern: cdktf.stringToTerraform(struct!.hostnamePattern),
  }
}


export function workspaceOutboundCloudConnectionRulesRulesAllowedEndpointsToHclTerraform(struct?: WorkspaceOutboundCloudConnectionRulesRulesAllowedEndpoints | cdktf.IResolvable): any {
  if (!cdktf.canInspect(struct) || cdktf.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktf.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdk.tf/complex-object-as-configuration");
  }
  const attrs = {
    hostname_pattern: {
      value: cdktf.stringToHclTerraform(struct!.hostnamePattern),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class WorkspaceOutboundCloudConnectionRulesRulesAllowedEndpointsOutputReference extends cdktf.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktf.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param complexObjectIndex the index of this item in the list
  * @param complexObjectIsFromSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  public constructor(terraformResource: cdktf.IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean) {
    super(terraformResource, terraformAttribute, complexObjectIsFromSet, complexObjectIndex);
  }

  public get internalValue(): WorkspaceOutboundCloudConnectionRulesRulesAllowedEndpoints | cdktf.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._hostnamePattern !== undefined) {
      hasAnyValues = true;
      internalValueResult.hostnamePattern = this._hostnamePattern;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: WorkspaceOutboundCloudConnectionRulesRulesAllowedEndpoints | cdktf.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._hostnamePattern = undefined;
    }
    else if (cdktf.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._hostnamePattern = value.hostnamePattern;
    }
  }

  // hostname_pattern - computed: true, optional: false, required: true
  private _hostnamePattern?: string; 
  public get hostnamePattern() {
    return this.getStringAttribute('hostname_pattern');
  }
  public set hostnamePattern(value: string) {
    this._hostnamePattern = value;
  }
  // Temporarily expose input value. Use with caution.
  public get hostnamePatternInput() {
    return this._hostnamePattern;
  }
}

export class WorkspaceOutboundCloudConnectionRulesRulesAllowedEndpointsList extends cdktf.ComplexList {
  public internalValue? : WorkspaceOutboundCloudConnectionRulesRulesAllowedEndpoints[] | cdktf.IResolvable

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param wrapsSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  constructor(protected terraformResource: cdktf.IInterpolatingParent, protected terraformAttribute: string, protected wrapsSet: boolean) {
    super(terraformResource, terraformAttribute, wrapsSet)
  }

  /**
  * @param index the index of the item to return
  */
  public get(index: number): WorkspaceOutboundCloudConnectionRulesRulesAllowedEndpointsOutputReference {
    return new WorkspaceOutboundCloudConnectionRulesRulesAllowedEndpointsOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface WorkspaceOutboundCloudConnectionRulesRulesAllowedWorkspaces {
  /**
  * The unique identifier (GUID) of the target workspace that is allowed to be connected from current workspace.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/microsoft/fabric/1.10.0/docs/resources/workspace_outbound_cloud_connection_rules#workspace_id WorkspaceOutboundCloudConnectionRules#workspace_id}
  */
  readonly workspaceId: string;
}

export function workspaceOutboundCloudConnectionRulesRulesAllowedWorkspacesToTerraform(struct?: WorkspaceOutboundCloudConnectionRulesRulesAllowedWorkspaces | cdktf.IResolvable): any {
  if (!cdktf.canInspect(struct) || cdktf.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktf.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdk.tf/complex-object-as-configuration");
  }
  return {
    workspace_id: cdktf.stringToTerraform(struct!.workspaceId),
  }
}


export function workspaceOutboundCloudConnectionRulesRulesAllowedWorkspacesToHclTerraform(struct?: WorkspaceOutboundCloudConnectionRulesRulesAllowedWorkspaces | cdktf.IResolvable): any {
  if (!cdktf.canInspect(struct) || cdktf.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktf.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdk.tf/complex-object-as-configuration");
  }
  const attrs = {
    workspace_id: {
      value: cdktf.stringToHclTerraform(struct!.workspaceId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class WorkspaceOutboundCloudConnectionRulesRulesAllowedWorkspacesOutputReference extends cdktf.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktf.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param complexObjectIndex the index of this item in the list
  * @param complexObjectIsFromSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  public constructor(terraformResource: cdktf.IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean) {
    super(terraformResource, terraformAttribute, complexObjectIsFromSet, complexObjectIndex);
  }

  public get internalValue(): WorkspaceOutboundCloudConnectionRulesRulesAllowedWorkspaces | cdktf.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._workspaceId !== undefined) {
      hasAnyValues = true;
      internalValueResult.workspaceId = this._workspaceId;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: WorkspaceOutboundCloudConnectionRulesRulesAllowedWorkspaces | cdktf.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._workspaceId = undefined;
    }
    else if (cdktf.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._workspaceId = value.workspaceId;
    }
  }

  // workspace_id - computed: true, optional: false, required: true
  private _workspaceId?: string; 
  public get workspaceId() {
    return this.getStringAttribute('workspace_id');
  }
  public set workspaceId(value: string) {
    this._workspaceId = value;
  }
  // Temporarily expose input value. Use with caution.
  public get workspaceIdInput() {
    return this._workspaceId;
  }
}

export class WorkspaceOutboundCloudConnectionRulesRulesAllowedWorkspacesList extends cdktf.ComplexList {
  public internalValue? : WorkspaceOutboundCloudConnectionRulesRulesAllowedWorkspaces[] | cdktf.IResolvable

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param wrapsSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  constructor(protected terraformResource: cdktf.IInterpolatingParent, protected terraformAttribute: string, protected wrapsSet: boolean) {
    super(terraformResource, terraformAttribute, wrapsSet)
  }

  /**
  * @param index the index of the item to return
  */
  public get(index: number): WorkspaceOutboundCloudConnectionRulesRulesAllowedWorkspacesOutputReference {
    return new WorkspaceOutboundCloudConnectionRulesRulesAllowedWorkspacesOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface WorkspaceOutboundCloudConnectionRulesRules {
  /**
  * Defines a set of explicitly permitted external endpoints for the connectionType. Each entry in the array represents a hostname pattern that is allowed for outbound communication from the workspace. This field is applicable only to connection types that support endpoint-based filtering (e.g., SQL, MySQL, Web, etc.). If defaultAction is set to "Deny" for the connection type, only the endpoints listed here will be allowed; all others will be blocked. Value defaults to `[]`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/microsoft/fabric/1.10.0/docs/resources/workspace_outbound_cloud_connection_rules#allowed_endpoints WorkspaceOutboundCloudConnectionRules#allowed_endpoints}
  */
  readonly allowedEndpoints?: WorkspaceOutboundCloudConnectionRulesRulesAllowedEndpoints[] | cdktf.IResolvable;
  /**
  * Specifies a set of workspace IDs that are explicitly permitted for outbound communication for the given fabric connectionType. This field is applicable only to fabric connection types that support workspace-based filtering, limited to Lakehouse, Warehouse, FabricSql, and PowerPlatformDataflows. When defaultAction is set to "Deny" for a connection type, only the workspaces listed in allowedWorkspaces will be allowed for outbound access; all others will be blocked. Value defaults to `[]`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/microsoft/fabric/1.10.0/docs/resources/workspace_outbound_cloud_connection_rules#allowed_workspaces WorkspaceOutboundCloudConnectionRules#allowed_workspaces}
  */
  readonly allowedWorkspaces?: WorkspaceOutboundCloudConnectionRulesRulesAllowedWorkspaces[] | cdktf.IResolvable;
  /**
  * Specifies the cloud connection type to which the rule applies. The behavior and applicability of other rule properties (such as allowedEndpoints or allowedWorkspaces) may vary depending on the capabilities of connection type.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/microsoft/fabric/1.10.0/docs/resources/workspace_outbound_cloud_connection_rules#connection_type WorkspaceOutboundCloudConnectionRules#connection_type}
  */
  readonly connectionType: string;
  /**
  * Defines the default outbound access behavior for the connectionType. This field determines whether connections of this type are permitted or blocked by default, unless further refined by allowedEndpoints or allowedWorkspaces. If set to "Allow": All connections of this type are permitted unless explicitly denied by a more specific rule. This field provides fine-grained control over each connection type and complements the global fallback behavior defined by defaultAction. Value must be one of : `Allow`, `Deny`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/microsoft/fabric/1.10.0/docs/resources/workspace_outbound_cloud_connection_rules#default_action WorkspaceOutboundCloudConnectionRules#default_action}
  */
  readonly defaultAction: string;
}

export function workspaceOutboundCloudConnectionRulesRulesToTerraform(struct?: WorkspaceOutboundCloudConnectionRulesRules | cdktf.IResolvable): any {
  if (!cdktf.canInspect(struct) || cdktf.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktf.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdk.tf/complex-object-as-configuration");
  }
  return {
    allowed_endpoints: cdktf.listMapper(workspaceOutboundCloudConnectionRulesRulesAllowedEndpointsToTerraform, false)(struct!.allowedEndpoints),
    allowed_workspaces: cdktf.listMapper(workspaceOutboundCloudConnectionRulesRulesAllowedWorkspacesToTerraform, false)(struct!.allowedWorkspaces),
    connection_type: cdktf.stringToTerraform(struct!.connectionType),
    default_action: cdktf.stringToTerraform(struct!.defaultAction),
  }
}


export function workspaceOutboundCloudConnectionRulesRulesToHclTerraform(struct?: WorkspaceOutboundCloudConnectionRulesRules | cdktf.IResolvable): any {
  if (!cdktf.canInspect(struct) || cdktf.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktf.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdk.tf/complex-object-as-configuration");
  }
  const attrs = {
    allowed_endpoints: {
      value: cdktf.listMapperHcl(workspaceOutboundCloudConnectionRulesRulesAllowedEndpointsToHclTerraform, false)(struct!.allowedEndpoints),
      isBlock: true,
      type: "set",
      storageClassType: "WorkspaceOutboundCloudConnectionRulesRulesAllowedEndpointsList",
    },
    allowed_workspaces: {
      value: cdktf.listMapperHcl(workspaceOutboundCloudConnectionRulesRulesAllowedWorkspacesToHclTerraform, false)(struct!.allowedWorkspaces),
      isBlock: true,
      type: "set",
      storageClassType: "WorkspaceOutboundCloudConnectionRulesRulesAllowedWorkspacesList",
    },
    connection_type: {
      value: cdktf.stringToHclTerraform(struct!.connectionType),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    default_action: {
      value: cdktf.stringToHclTerraform(struct!.defaultAction),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class WorkspaceOutboundCloudConnectionRulesRulesOutputReference extends cdktf.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktf.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param complexObjectIndex the index of this item in the list
  * @param complexObjectIsFromSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  public constructor(terraformResource: cdktf.IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean) {
    super(terraformResource, terraformAttribute, complexObjectIsFromSet, complexObjectIndex);
  }

  public get internalValue(): WorkspaceOutboundCloudConnectionRulesRules | cdktf.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._allowedEndpoints?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.allowedEndpoints = this._allowedEndpoints?.internalValue;
    }
    if (this._allowedWorkspaces?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.allowedWorkspaces = this._allowedWorkspaces?.internalValue;
    }
    if (this._connectionType !== undefined) {
      hasAnyValues = true;
      internalValueResult.connectionType = this._connectionType;
    }
    if (this._defaultAction !== undefined) {
      hasAnyValues = true;
      internalValueResult.defaultAction = this._defaultAction;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: WorkspaceOutboundCloudConnectionRulesRules | cdktf.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._allowedEndpoints.internalValue = undefined;
      this._allowedWorkspaces.internalValue = undefined;
      this._connectionType = undefined;
      this._defaultAction = undefined;
    }
    else if (cdktf.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._allowedEndpoints.internalValue = value.allowedEndpoints;
      this._allowedWorkspaces.internalValue = value.allowedWorkspaces;
      this._connectionType = value.connectionType;
      this._defaultAction = value.defaultAction;
    }
  }

  // allowed_endpoints - computed: true, optional: true, required: false
  private _allowedEndpoints = new WorkspaceOutboundCloudConnectionRulesRulesAllowedEndpointsList(this, "allowed_endpoints", true);
  public get allowedEndpoints() {
    return this._allowedEndpoints;
  }
  public putAllowedEndpoints(value: WorkspaceOutboundCloudConnectionRulesRulesAllowedEndpoints[] | cdktf.IResolvable) {
    this._allowedEndpoints.internalValue = value;
  }
  public resetAllowedEndpoints() {
    this._allowedEndpoints.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get allowedEndpointsInput() {
    return this._allowedEndpoints.internalValue;
  }

  // allowed_workspaces - computed: true, optional: true, required: false
  private _allowedWorkspaces = new WorkspaceOutboundCloudConnectionRulesRulesAllowedWorkspacesList(this, "allowed_workspaces", true);
  public get allowedWorkspaces() {
    return this._allowedWorkspaces;
  }
  public putAllowedWorkspaces(value: WorkspaceOutboundCloudConnectionRulesRulesAllowedWorkspaces[] | cdktf.IResolvable) {
    this._allowedWorkspaces.internalValue = value;
  }
  public resetAllowedWorkspaces() {
    this._allowedWorkspaces.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get allowedWorkspacesInput() {
    return this._allowedWorkspaces.internalValue;
  }

  // connection_type - computed: true, optional: false, required: true
  private _connectionType?: string; 
  public get connectionType() {
    return this.getStringAttribute('connection_type');
  }
  public set connectionType(value: string) {
    this._connectionType = value;
  }
  // Temporarily expose input value. Use with caution.
  public get connectionTypeInput() {
    return this._connectionType;
  }

  // default_action - computed: true, optional: false, required: true
  private _defaultAction?: string; 
  public get defaultAction() {
    return this.getStringAttribute('default_action');
  }
  public set defaultAction(value: string) {
    this._defaultAction = value;
  }
  // Temporarily expose input value. Use with caution.
  public get defaultActionInput() {
    return this._defaultAction;
  }
}

export class WorkspaceOutboundCloudConnectionRulesRulesList extends cdktf.ComplexList {
  public internalValue? : WorkspaceOutboundCloudConnectionRulesRules[] | cdktf.IResolvable

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param wrapsSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  constructor(protected terraformResource: cdktf.IInterpolatingParent, protected terraformAttribute: string, protected wrapsSet: boolean) {
    super(terraformResource, terraformAttribute, wrapsSet)
  }

  /**
  * @param index the index of the item to return
  */
  public get(index: number): WorkspaceOutboundCloudConnectionRulesRulesOutputReference {
    return new WorkspaceOutboundCloudConnectionRulesRulesOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface WorkspaceOutboundCloudConnectionRulesTimeouts {
  /**
  * A string that can be [parsed as a duration](https://pkg.go.dev/time#ParseDuration) consisting of numbers and unit suffixes, such as "30s" or "2h45m". Valid time units are "s" (seconds), "m" (minutes), "h" (hours).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/microsoft/fabric/1.10.0/docs/resources/workspace_outbound_cloud_connection_rules#create WorkspaceOutboundCloudConnectionRules#create}
  */
  readonly create?: string;
  /**
  * A string that can be [parsed as a duration](https://pkg.go.dev/time#ParseDuration) consisting of numbers and unit suffixes, such as "30s" or "2h45m". Valid time units are "s" (seconds), "m" (minutes), "h" (hours). Setting a timeout for a Delete operation is only applicable if changes are saved into state before the destroy operation occurs.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/microsoft/fabric/1.10.0/docs/resources/workspace_outbound_cloud_connection_rules#delete WorkspaceOutboundCloudConnectionRules#delete}
  */
  readonly delete?: string;
  /**
  * A string that can be [parsed as a duration](https://pkg.go.dev/time#ParseDuration) consisting of numbers and unit suffixes, such as "30s" or "2h45m". Valid time units are "s" (seconds), "m" (minutes), "h" (hours). Read operations occur during any refresh or planning operation when refresh is enabled.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/microsoft/fabric/1.10.0/docs/resources/workspace_outbound_cloud_connection_rules#read WorkspaceOutboundCloudConnectionRules#read}
  */
  readonly read?: string;
  /**
  * A string that can be [parsed as a duration](https://pkg.go.dev/time#ParseDuration) consisting of numbers and unit suffixes, such as "30s" or "2h45m". Valid time units are "s" (seconds), "m" (minutes), "h" (hours).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/microsoft/fabric/1.10.0/docs/resources/workspace_outbound_cloud_connection_rules#update WorkspaceOutboundCloudConnectionRules#update}
  */
  readonly update?: string;
}

export function workspaceOutboundCloudConnectionRulesTimeoutsToTerraform(struct?: WorkspaceOutboundCloudConnectionRulesTimeouts | cdktf.IResolvable): any {
  if (!cdktf.canInspect(struct) || cdktf.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktf.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdk.tf/complex-object-as-configuration");
  }
  return {
    create: cdktf.stringToTerraform(struct!.create),
    delete: cdktf.stringToTerraform(struct!.delete),
    read: cdktf.stringToTerraform(struct!.read),
    update: cdktf.stringToTerraform(struct!.update),
  }
}


export function workspaceOutboundCloudConnectionRulesTimeoutsToHclTerraform(struct?: WorkspaceOutboundCloudConnectionRulesTimeouts | cdktf.IResolvable): any {
  if (!cdktf.canInspect(struct) || cdktf.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktf.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdk.tf/complex-object-as-configuration");
  }
  const attrs = {
    create: {
      value: cdktf.stringToHclTerraform(struct!.create),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    delete: {
      value: cdktf.stringToHclTerraform(struct!.delete),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    read: {
      value: cdktf.stringToHclTerraform(struct!.read),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    update: {
      value: cdktf.stringToHclTerraform(struct!.update),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class WorkspaceOutboundCloudConnectionRulesTimeoutsOutputReference extends cdktf.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktf.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktf.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): WorkspaceOutboundCloudConnectionRulesTimeouts | cdktf.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._create !== undefined) {
      hasAnyValues = true;
      internalValueResult.create = this._create;
    }
    if (this._delete !== undefined) {
      hasAnyValues = true;
      internalValueResult.delete = this._delete;
    }
    if (this._read !== undefined) {
      hasAnyValues = true;
      internalValueResult.read = this._read;
    }
    if (this._update !== undefined) {
      hasAnyValues = true;
      internalValueResult.update = this._update;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: WorkspaceOutboundCloudConnectionRulesTimeouts | cdktf.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._create = undefined;
      this._delete = undefined;
      this._read = undefined;
      this._update = undefined;
    }
    else if (cdktf.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._create = value.create;
      this._delete = value.delete;
      this._read = value.read;
      this._update = value.update;
    }
  }

  // create - computed: false, optional: true, required: false
  private _create?: string; 
  public get create() {
    return this.getStringAttribute('create');
  }
  public set create(value: string) {
    this._create = value;
  }
  public resetCreate() {
    this._create = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get createInput() {
    return this._create;
  }

  // delete - computed: false, optional: true, required: false
  private _delete?: string; 
  public get delete() {
    return this.getStringAttribute('delete');
  }
  public set delete(value: string) {
    this._delete = value;
  }
  public resetDelete() {
    this._delete = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get deleteInput() {
    return this._delete;
  }

  // read - computed: false, optional: true, required: false
  private _read?: string; 
  public get read() {
    return this.getStringAttribute('read');
  }
  public set read(value: string) {
    this._read = value;
  }
  public resetRead() {
    this._read = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get readInput() {
    return this._read;
  }

  // update - computed: false, optional: true, required: false
  private _update?: string; 
  public get update() {
    return this.getStringAttribute('update');
  }
  public set update(value: string) {
    this._update = value;
  }
  public resetUpdate() {
    this._update = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get updateInput() {
    return this._update;
  }
}

/**
* Represents a {@link https://registry.terraform.io/providers/microsoft/fabric/1.10.0/docs/resources/workspace_outbound_cloud_connection_rules fabric_workspace_outbound_cloud_connection_rules}
*/
export class WorkspaceOutboundCloudConnectionRules extends cdktf.TerraformResource {

  // =================
  // STATIC PROPERTIES
  // =================
  public static readonly tfResourceType = "fabric_workspace_outbound_cloud_connection_rules";

  // ==============
  // STATIC Methods
  // ==============
  /**
  * Generates CDKTF code for importing a WorkspaceOutboundCloudConnectionRules resource upon running "cdktf plan <stack-name>"
  * @param scope The scope in which to define this construct
  * @param importToId The construct id used in the generated config for the WorkspaceOutboundCloudConnectionRules to import
  * @param importFromId The id of the existing WorkspaceOutboundCloudConnectionRules that should be imported. Refer to the {@link https://registry.terraform.io/providers/microsoft/fabric/1.10.0/docs/resources/workspace_outbound_cloud_connection_rules#import import section} in the documentation of this resource for the id to use
  * @param provider? Optional instance of the provider where the WorkspaceOutboundCloudConnectionRules to import is found
  */
  public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktf.TerraformProvider) {
        return new cdktf.ImportableResource(scope, importToId, { terraformResourceType: "fabric_workspace_outbound_cloud_connection_rules", importId: importFromId, provider });
      }

  // ===========
  // INITIALIZER
  // ===========

  /**
  * Create a new {@link https://registry.terraform.io/providers/microsoft/fabric/1.10.0/docs/resources/workspace_outbound_cloud_connection_rules fabric_workspace_outbound_cloud_connection_rules} Resource
  *
  * @param scope The scope in which to define this construct
  * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
  * @param options WorkspaceOutboundCloudConnectionRulesConfig
  */
  public constructor(scope: Construct, id: string, config: WorkspaceOutboundCloudConnectionRulesConfig) {
    super(scope, id, {
      terraformResourceType: 'fabric_workspace_outbound_cloud_connection_rules',
      terraformGeneratorMetadata: {
        providerName: 'fabric',
        providerVersion: '1.10.0'
      },
      provider: config.provider,
      dependsOn: config.dependsOn,
      count: config.count,
      lifecycle: config.lifecycle,
      provisioners: config.provisioners,
      connection: config.connection,
      forEach: config.forEach
    });
    this._defaultAction = config.defaultAction;
    this._rules.internalValue = config.rules;
    this._timeouts.internalValue = config.timeouts;
    this._workspaceId = config.workspaceId;
  }

  // ==========
  // ATTRIBUTES
  // ==========

  // default_action - computed: false, optional: false, required: true
  private _defaultAction?: string; 
  public get defaultAction() {
    return this.getStringAttribute('default_action');
  }
  public set defaultAction(value: string) {
    this._defaultAction = value;
  }
  // Temporarily expose input value. Use with caution.
  public get defaultActionInput() {
    return this._defaultAction;
  }

  // rules - computed: true, optional: true, required: false
  private _rules = new WorkspaceOutboundCloudConnectionRulesRulesList(this, "rules", true);
  public get rules() {
    return this._rules;
  }
  public putRules(value: WorkspaceOutboundCloudConnectionRulesRules[] | cdktf.IResolvable) {
    this._rules.internalValue = value;
  }
  public resetRules() {
    this._rules.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get rulesInput() {
    return this._rules.internalValue;
  }

  // timeouts - computed: false, optional: true, required: false
  private _timeouts = new WorkspaceOutboundCloudConnectionRulesTimeoutsOutputReference(this, "timeouts");
  public get timeouts() {
    return this._timeouts;
  }
  public putTimeouts(value: WorkspaceOutboundCloudConnectionRulesTimeouts) {
    this._timeouts.internalValue = value;
  }
  public resetTimeouts() {
    this._timeouts.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get timeoutsInput() {
    return this._timeouts.internalValue;
  }

  // workspace_id - computed: false, optional: false, required: true
  private _workspaceId?: string; 
  public get workspaceId() {
    return this.getStringAttribute('workspace_id');
  }
  public set workspaceId(value: string) {
    this._workspaceId = value;
  }
  // Temporarily expose input value. Use with caution.
  public get workspaceIdInput() {
    return this._workspaceId;
  }

  // =========
  // SYNTHESIS
  // =========

  protected synthesizeAttributes(): { [name: string]: any } {
    return {
      default_action: cdktf.stringToTerraform(this._defaultAction),
      rules: cdktf.listMapper(workspaceOutboundCloudConnectionRulesRulesToTerraform, false)(this._rules.internalValue),
      timeouts: workspaceOutboundCloudConnectionRulesTimeoutsToTerraform(this._timeouts.internalValue),
      workspace_id: cdktf.stringToTerraform(this._workspaceId),
    };
  }

  protected synthesizeHclAttributes(): { [name: string]: any } {
    const attrs = {
      default_action: {
        value: cdktf.stringToHclTerraform(this._defaultAction),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      rules: {
        value: cdktf.listMapperHcl(workspaceOutboundCloudConnectionRulesRulesToHclTerraform, false)(this._rules.internalValue),
        isBlock: true,
        type: "set",
        storageClassType: "WorkspaceOutboundCloudConnectionRulesRulesList",
      },
      timeouts: {
        value: workspaceOutboundCloudConnectionRulesTimeoutsToHclTerraform(this._timeouts.internalValue),
        isBlock: true,
        type: "struct",
        storageClassType: "WorkspaceOutboundCloudConnectionRulesTimeouts",
      },
      workspace_id: {
        value: cdktf.stringToHclTerraform(this._workspaceId),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
  }
}
