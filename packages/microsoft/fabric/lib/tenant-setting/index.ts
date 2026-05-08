// https://registry.terraform.io/providers/microsoft/fabric/1.10.0/docs/resources/tenant_setting
// generated from terraform resource schema

import { Construct } from 'constructs';
import * as cdktf from 'cdktf';

// Configuration

export interface TenantSettingConfig extends cdktf.TerraformMetaArguments {
  /**
  * Indicates whether the tenant setting can be delegated to a capacity admin. False - Capacity admin cannot override the tenant setting. True - Capacity admin can override the tenant setting.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/microsoft/fabric/1.10.0/docs/resources/tenant_setting#delegate_to_capacity TenantSetting#delegate_to_capacity}
  */
  readonly delegateToCapacity?: boolean | cdktf.IResolvable;
  /**
  * Indicates whether the tenant setting can be delegated to a domain admin. False - Domain admin cannot override the tenant setting. True - Domain admin can override the tenant setting.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/microsoft/fabric/1.10.0/docs/resources/tenant_setting#delegate_to_domain TenantSetting#delegate_to_domain}
  */
  readonly delegateToDomain?: boolean | cdktf.IResolvable;
  /**
  * Indicates whether the tenant setting can be delegated to a workspace admin. False - Workspace admin cannot override the tenant setting. True - Workspace admin can override the tenant setting.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/microsoft/fabric/1.10.0/docs/resources/tenant_setting#delegate_to_workspace TenantSetting#delegate_to_workspace}
  */
  readonly delegateToWorkspace?: boolean | cdktf.IResolvable;
  /**
  * Indicates whether the tenant setting is disabled when deleted. NoChange - Keeps the current setting unchanged on resource deletion. If the setting is enabled it remains enabled; if disabled it remains disabled. Disable - Disables the tenant setting when the resource is deleted. Value defaults to `NoChange`. Value must be one of : `Disable`, `NoChange`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/microsoft/fabric/1.10.0/docs/resources/tenant_setting#delete_behaviour TenantSetting#delete_behaviour}
  */
  readonly deleteBehaviour?: string;
  /**
  * The status of the tenant setting. False - Disabled, True - Enabled.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/microsoft/fabric/1.10.0/docs/resources/tenant_setting#enabled TenantSetting#enabled}
  */
  readonly enabled: boolean | cdktf.IResolvable;
  /**
  * A list of enabled security groups.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/microsoft/fabric/1.10.0/docs/resources/tenant_setting#enabled_security_groups TenantSetting#enabled_security_groups}
  */
  readonly enabledSecurityGroups?: TenantSettingEnabledSecurityGroups[] | cdktf.IResolvable;
  /**
  * A list of excluded security groups.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/microsoft/fabric/1.10.0/docs/resources/tenant_setting#excluded_security_groups TenantSetting#excluded_security_groups}
  */
  readonly excludedSecurityGroups?: TenantSettingExcludedSecurityGroups[] | cdktf.IResolvable;
  /**
  * Tenant setting properties.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/microsoft/fabric/1.10.0/docs/resources/tenant_setting#properties TenantSetting#properties}
  */
  readonly properties?: TenantSettingProperties[] | cdktf.IResolvable;
  /**
  * The name of the tenant setting.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/microsoft/fabric/1.10.0/docs/resources/tenant_setting#setting_name TenantSetting#setting_name}
  */
  readonly settingName: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/microsoft/fabric/1.10.0/docs/resources/tenant_setting#timeouts TenantSetting#timeouts}
  */
  readonly timeouts?: TenantSettingTimeouts;
}
export interface TenantSettingEnabledSecurityGroups {
  /**
  * The graph ID of the security group.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/microsoft/fabric/1.10.0/docs/resources/tenant_setting#graph_id TenantSetting#graph_id}
  */
  readonly graphId: string;
}

export function tenantSettingEnabledSecurityGroupsToTerraform(struct?: TenantSettingEnabledSecurityGroups | cdktf.IResolvable): any {
  if (!cdktf.canInspect(struct) || cdktf.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktf.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdk.tf/complex-object-as-configuration");
  }
  return {
    graph_id: cdktf.stringToTerraform(struct!.graphId),
  }
}


export function tenantSettingEnabledSecurityGroupsToHclTerraform(struct?: TenantSettingEnabledSecurityGroups | cdktf.IResolvable): any {
  if (!cdktf.canInspect(struct) || cdktf.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktf.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdk.tf/complex-object-as-configuration");
  }
  const attrs = {
    graph_id: {
      value: cdktf.stringToHclTerraform(struct!.graphId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class TenantSettingEnabledSecurityGroupsOutputReference extends cdktf.ComplexObject {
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

  public get internalValue(): TenantSettingEnabledSecurityGroups | cdktf.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._graphId !== undefined) {
      hasAnyValues = true;
      internalValueResult.graphId = this._graphId;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: TenantSettingEnabledSecurityGroups | cdktf.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._graphId = undefined;
    }
    else if (cdktf.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._graphId = value.graphId;
    }
  }

  // graph_id - computed: true, optional: false, required: true
  private _graphId?: string; 
  public get graphId() {
    return this.getStringAttribute('graph_id');
  }
  public set graphId(value: string) {
    this._graphId = value;
  }
  // Temporarily expose input value. Use with caution.
  public get graphIdInput() {
    return this._graphId;
  }

  // name - computed: true, optional: false, required: false
  public get name() {
    return this.getStringAttribute('name');
  }
}

export class TenantSettingEnabledSecurityGroupsList extends cdktf.ComplexList {
  public internalValue? : TenantSettingEnabledSecurityGroups[] | cdktf.IResolvable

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
  public get(index: number): TenantSettingEnabledSecurityGroupsOutputReference {
    return new TenantSettingEnabledSecurityGroupsOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface TenantSettingExcludedSecurityGroups {
  /**
  * The graph ID of the security group.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/microsoft/fabric/1.10.0/docs/resources/tenant_setting#graph_id TenantSetting#graph_id}
  */
  readonly graphId: string;
}

export function tenantSettingExcludedSecurityGroupsToTerraform(struct?: TenantSettingExcludedSecurityGroups | cdktf.IResolvable): any {
  if (!cdktf.canInspect(struct) || cdktf.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktf.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdk.tf/complex-object-as-configuration");
  }
  return {
    graph_id: cdktf.stringToTerraform(struct!.graphId),
  }
}


export function tenantSettingExcludedSecurityGroupsToHclTerraform(struct?: TenantSettingExcludedSecurityGroups | cdktf.IResolvable): any {
  if (!cdktf.canInspect(struct) || cdktf.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktf.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdk.tf/complex-object-as-configuration");
  }
  const attrs = {
    graph_id: {
      value: cdktf.stringToHclTerraform(struct!.graphId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class TenantSettingExcludedSecurityGroupsOutputReference extends cdktf.ComplexObject {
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

  public get internalValue(): TenantSettingExcludedSecurityGroups | cdktf.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._graphId !== undefined) {
      hasAnyValues = true;
      internalValueResult.graphId = this._graphId;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: TenantSettingExcludedSecurityGroups | cdktf.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._graphId = undefined;
    }
    else if (cdktf.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._graphId = value.graphId;
    }
  }

  // graph_id - computed: true, optional: false, required: true
  private _graphId?: string; 
  public get graphId() {
    return this.getStringAttribute('graph_id');
  }
  public set graphId(value: string) {
    this._graphId = value;
  }
  // Temporarily expose input value. Use with caution.
  public get graphIdInput() {
    return this._graphId;
  }

  // name - computed: true, optional: false, required: false
  public get name() {
    return this.getStringAttribute('name');
  }
}

export class TenantSettingExcludedSecurityGroupsList extends cdktf.ComplexList {
  public internalValue? : TenantSettingExcludedSecurityGroups[] | cdktf.IResolvable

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
  public get(index: number): TenantSettingExcludedSecurityGroupsOutputReference {
    return new TenantSettingExcludedSecurityGroupsOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface TenantSettingProperties {
  /**
  * The name of the property.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/microsoft/fabric/1.10.0/docs/resources/tenant_setting#name TenantSetting#name}
  */
  readonly name?: string;
  /**
  * The type of the property. Value must be one of : `Boolean`, `FreeText`, `Integer`, `MailEnabledSecurityGroup`, `Url`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/microsoft/fabric/1.10.0/docs/resources/tenant_setting#type TenantSetting#type}
  */
  readonly type?: string;
  /**
  * The value of the property.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/microsoft/fabric/1.10.0/docs/resources/tenant_setting#value TenantSetting#value}
  */
  readonly value?: string;
}

export function tenantSettingPropertiesToTerraform(struct?: TenantSettingProperties | cdktf.IResolvable): any {
  if (!cdktf.canInspect(struct) || cdktf.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktf.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdk.tf/complex-object-as-configuration");
  }
  return {
    name: cdktf.stringToTerraform(struct!.name),
    type: cdktf.stringToTerraform(struct!.type),
    value: cdktf.stringToTerraform(struct!.value),
  }
}


export function tenantSettingPropertiesToHclTerraform(struct?: TenantSettingProperties | cdktf.IResolvable): any {
  if (!cdktf.canInspect(struct) || cdktf.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktf.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdk.tf/complex-object-as-configuration");
  }
  const attrs = {
    name: {
      value: cdktf.stringToHclTerraform(struct!.name),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    type: {
      value: cdktf.stringToHclTerraform(struct!.type),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    value: {
      value: cdktf.stringToHclTerraform(struct!.value),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class TenantSettingPropertiesOutputReference extends cdktf.ComplexObject {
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

  public get internalValue(): TenantSettingProperties | cdktf.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._name !== undefined) {
      hasAnyValues = true;
      internalValueResult.name = this._name;
    }
    if (this._type !== undefined) {
      hasAnyValues = true;
      internalValueResult.type = this._type;
    }
    if (this._value !== undefined) {
      hasAnyValues = true;
      internalValueResult.value = this._value;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: TenantSettingProperties | cdktf.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._name = undefined;
      this._type = undefined;
      this._value = undefined;
    }
    else if (cdktf.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._name = value.name;
      this._type = value.type;
      this._value = value.value;
    }
  }

  // name - computed: true, optional: true, required: false
  private _name?: string; 
  public get name() {
    return this.getStringAttribute('name');
  }
  public set name(value: string) {
    this._name = value;
  }
  public resetName() {
    this._name = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get nameInput() {
    return this._name;
  }

  // type - computed: true, optional: true, required: false
  private _type?: string; 
  public get type() {
    return this.getStringAttribute('type');
  }
  public set type(value: string) {
    this._type = value;
  }
  public resetType() {
    this._type = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get typeInput() {
    return this._type;
  }

  // value - computed: true, optional: true, required: false
  private _value?: string; 
  public get value() {
    return this.getStringAttribute('value');
  }
  public set value(value: string) {
    this._value = value;
  }
  public resetValue() {
    this._value = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get valueInput() {
    return this._value;
  }
}

export class TenantSettingPropertiesList extends cdktf.ComplexList {
  public internalValue? : TenantSettingProperties[] | cdktf.IResolvable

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
  public get(index: number): TenantSettingPropertiesOutputReference {
    return new TenantSettingPropertiesOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface TenantSettingTimeouts {
  /**
  * A string that can be [parsed as a duration](https://pkg.go.dev/time#ParseDuration) consisting of numbers and unit suffixes, such as "30s" or "2h45m". Valid time units are "s" (seconds), "m" (minutes), "h" (hours).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/microsoft/fabric/1.10.0/docs/resources/tenant_setting#create TenantSetting#create}
  */
  readonly create?: string;
  /**
  * A string that can be [parsed as a duration](https://pkg.go.dev/time#ParseDuration) consisting of numbers and unit suffixes, such as "30s" or "2h45m". Valid time units are "s" (seconds), "m" (minutes), "h" (hours). Setting a timeout for a Delete operation is only applicable if changes are saved into state before the destroy operation occurs.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/microsoft/fabric/1.10.0/docs/resources/tenant_setting#delete TenantSetting#delete}
  */
  readonly delete?: string;
  /**
  * A string that can be [parsed as a duration](https://pkg.go.dev/time#ParseDuration) consisting of numbers and unit suffixes, such as "30s" or "2h45m". Valid time units are "s" (seconds), "m" (minutes), "h" (hours). Read operations occur during any refresh or planning operation when refresh is enabled.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/microsoft/fabric/1.10.0/docs/resources/tenant_setting#read TenantSetting#read}
  */
  readonly read?: string;
  /**
  * A string that can be [parsed as a duration](https://pkg.go.dev/time#ParseDuration) consisting of numbers and unit suffixes, such as "30s" or "2h45m". Valid time units are "s" (seconds), "m" (minutes), "h" (hours).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/microsoft/fabric/1.10.0/docs/resources/tenant_setting#update TenantSetting#update}
  */
  readonly update?: string;
}

export function tenantSettingTimeoutsToTerraform(struct?: TenantSettingTimeouts | cdktf.IResolvable): any {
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


export function tenantSettingTimeoutsToHclTerraform(struct?: TenantSettingTimeouts | cdktf.IResolvable): any {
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

export class TenantSettingTimeoutsOutputReference extends cdktf.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktf.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktf.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): TenantSettingTimeouts | cdktf.IResolvable | undefined {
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

  public set internalValue(value: TenantSettingTimeouts | cdktf.IResolvable | undefined) {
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
* Represents a {@link https://registry.terraform.io/providers/microsoft/fabric/1.10.0/docs/resources/tenant_setting fabric_tenant_setting}
*/
export class TenantSetting extends cdktf.TerraformResource {

  // =================
  // STATIC PROPERTIES
  // =================
  public static readonly tfResourceType = "fabric_tenant_setting";

  // ==============
  // STATIC Methods
  // ==============
  /**
  * Generates CDKTF code for importing a TenantSetting resource upon running "cdktf plan <stack-name>"
  * @param scope The scope in which to define this construct
  * @param importToId The construct id used in the generated config for the TenantSetting to import
  * @param importFromId The id of the existing TenantSetting that should be imported. Refer to the {@link https://registry.terraform.io/providers/microsoft/fabric/1.10.0/docs/resources/tenant_setting#import import section} in the documentation of this resource for the id to use
  * @param provider? Optional instance of the provider where the TenantSetting to import is found
  */
  public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktf.TerraformProvider) {
        return new cdktf.ImportableResource(scope, importToId, { terraformResourceType: "fabric_tenant_setting", importId: importFromId, provider });
      }

  // ===========
  // INITIALIZER
  // ===========

  /**
  * Create a new {@link https://registry.terraform.io/providers/microsoft/fabric/1.10.0/docs/resources/tenant_setting fabric_tenant_setting} Resource
  *
  * @param scope The scope in which to define this construct
  * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
  * @param options TenantSettingConfig
  */
  public constructor(scope: Construct, id: string, config: TenantSettingConfig) {
    super(scope, id, {
      terraformResourceType: 'fabric_tenant_setting',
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
    this._delegateToCapacity = config.delegateToCapacity;
    this._delegateToDomain = config.delegateToDomain;
    this._delegateToWorkspace = config.delegateToWorkspace;
    this._deleteBehaviour = config.deleteBehaviour;
    this._enabled = config.enabled;
    this._enabledSecurityGroups.internalValue = config.enabledSecurityGroups;
    this._excludedSecurityGroups.internalValue = config.excludedSecurityGroups;
    this._properties.internalValue = config.properties;
    this._settingName = config.settingName;
    this._timeouts.internalValue = config.timeouts;
  }

  // ==========
  // ATTRIBUTES
  // ==========

  // can_specify_security_groups - computed: true, optional: false, required: false
  public get canSpecifySecurityGroups() {
    return this.getBooleanAttribute('can_specify_security_groups');
  }

  // delegate_to_capacity - computed: true, optional: true, required: false
  private _delegateToCapacity?: boolean | cdktf.IResolvable; 
  public get delegateToCapacity() {
    return this.getBooleanAttribute('delegate_to_capacity');
  }
  public set delegateToCapacity(value: boolean | cdktf.IResolvable) {
    this._delegateToCapacity = value;
  }
  public resetDelegateToCapacity() {
    this._delegateToCapacity = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get delegateToCapacityInput() {
    return this._delegateToCapacity;
  }

  // delegate_to_domain - computed: true, optional: true, required: false
  private _delegateToDomain?: boolean | cdktf.IResolvable; 
  public get delegateToDomain() {
    return this.getBooleanAttribute('delegate_to_domain');
  }
  public set delegateToDomain(value: boolean | cdktf.IResolvable) {
    this._delegateToDomain = value;
  }
  public resetDelegateToDomain() {
    this._delegateToDomain = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get delegateToDomainInput() {
    return this._delegateToDomain;
  }

  // delegate_to_workspace - computed: true, optional: true, required: false
  private _delegateToWorkspace?: boolean | cdktf.IResolvable; 
  public get delegateToWorkspace() {
    return this.getBooleanAttribute('delegate_to_workspace');
  }
  public set delegateToWorkspace(value: boolean | cdktf.IResolvable) {
    this._delegateToWorkspace = value;
  }
  public resetDelegateToWorkspace() {
    this._delegateToWorkspace = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get delegateToWorkspaceInput() {
    return this._delegateToWorkspace;
  }

  // delete_behaviour - computed: true, optional: true, required: false
  private _deleteBehaviour?: string; 
  public get deleteBehaviour() {
    return this.getStringAttribute('delete_behaviour');
  }
  public set deleteBehaviour(value: string) {
    this._deleteBehaviour = value;
  }
  public resetDeleteBehaviour() {
    this._deleteBehaviour = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get deleteBehaviourInput() {
    return this._deleteBehaviour;
  }

  // enabled - computed: false, optional: false, required: true
  private _enabled?: boolean | cdktf.IResolvable; 
  public get enabled() {
    return this.getBooleanAttribute('enabled');
  }
  public set enabled(value: boolean | cdktf.IResolvable) {
    this._enabled = value;
  }
  // Temporarily expose input value. Use with caution.
  public get enabledInput() {
    return this._enabled;
  }

  // enabled_security_groups - computed: true, optional: true, required: false
  private _enabledSecurityGroups = new TenantSettingEnabledSecurityGroupsList(this, "enabled_security_groups", true);
  public get enabledSecurityGroups() {
    return this._enabledSecurityGroups;
  }
  public putEnabledSecurityGroups(value: TenantSettingEnabledSecurityGroups[] | cdktf.IResolvable) {
    this._enabledSecurityGroups.internalValue = value;
  }
  public resetEnabledSecurityGroups() {
    this._enabledSecurityGroups.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get enabledSecurityGroupsInput() {
    return this._enabledSecurityGroups.internalValue;
  }

  // excluded_security_groups - computed: true, optional: true, required: false
  private _excludedSecurityGroups = new TenantSettingExcludedSecurityGroupsList(this, "excluded_security_groups", true);
  public get excludedSecurityGroups() {
    return this._excludedSecurityGroups;
  }
  public putExcludedSecurityGroups(value: TenantSettingExcludedSecurityGroups[] | cdktf.IResolvable) {
    this._excludedSecurityGroups.internalValue = value;
  }
  public resetExcludedSecurityGroups() {
    this._excludedSecurityGroups.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get excludedSecurityGroupsInput() {
    return this._excludedSecurityGroups.internalValue;
  }

  // properties - computed: true, optional: true, required: false
  private _properties = new TenantSettingPropertiesList(this, "properties", true);
  public get properties() {
    return this._properties;
  }
  public putProperties(value: TenantSettingProperties[] | cdktf.IResolvable) {
    this._properties.internalValue = value;
  }
  public resetProperties() {
    this._properties.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get propertiesInput() {
    return this._properties.internalValue;
  }

  // setting_name - computed: false, optional: false, required: true
  private _settingName?: string; 
  public get settingName() {
    return this.getStringAttribute('setting_name');
  }
  public set settingName(value: string) {
    this._settingName = value;
  }
  // Temporarily expose input value. Use with caution.
  public get settingNameInput() {
    return this._settingName;
  }

  // tenant_setting_group - computed: true, optional: false, required: false
  public get tenantSettingGroup() {
    return this.getStringAttribute('tenant_setting_group');
  }

  // timeouts - computed: false, optional: true, required: false
  private _timeouts = new TenantSettingTimeoutsOutputReference(this, "timeouts");
  public get timeouts() {
    return this._timeouts;
  }
  public putTimeouts(value: TenantSettingTimeouts) {
    this._timeouts.internalValue = value;
  }
  public resetTimeouts() {
    this._timeouts.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get timeoutsInput() {
    return this._timeouts.internalValue;
  }

  // title - computed: true, optional: false, required: false
  public get title() {
    return this.getStringAttribute('title');
  }

  // =========
  // SYNTHESIS
  // =========

  protected synthesizeAttributes(): { [name: string]: any } {
    return {
      delegate_to_capacity: cdktf.booleanToTerraform(this._delegateToCapacity),
      delegate_to_domain: cdktf.booleanToTerraform(this._delegateToDomain),
      delegate_to_workspace: cdktf.booleanToTerraform(this._delegateToWorkspace),
      delete_behaviour: cdktf.stringToTerraform(this._deleteBehaviour),
      enabled: cdktf.booleanToTerraform(this._enabled),
      enabled_security_groups: cdktf.listMapper(tenantSettingEnabledSecurityGroupsToTerraform, false)(this._enabledSecurityGroups.internalValue),
      excluded_security_groups: cdktf.listMapper(tenantSettingExcludedSecurityGroupsToTerraform, false)(this._excludedSecurityGroups.internalValue),
      properties: cdktf.listMapper(tenantSettingPropertiesToTerraform, false)(this._properties.internalValue),
      setting_name: cdktf.stringToTerraform(this._settingName),
      timeouts: tenantSettingTimeoutsToTerraform(this._timeouts.internalValue),
    };
  }

  protected synthesizeHclAttributes(): { [name: string]: any } {
    const attrs = {
      delegate_to_capacity: {
        value: cdktf.booleanToHclTerraform(this._delegateToCapacity),
        isBlock: false,
        type: "simple",
        storageClassType: "boolean",
      },
      delegate_to_domain: {
        value: cdktf.booleanToHclTerraform(this._delegateToDomain),
        isBlock: false,
        type: "simple",
        storageClassType: "boolean",
      },
      delegate_to_workspace: {
        value: cdktf.booleanToHclTerraform(this._delegateToWorkspace),
        isBlock: false,
        type: "simple",
        storageClassType: "boolean",
      },
      delete_behaviour: {
        value: cdktf.stringToHclTerraform(this._deleteBehaviour),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      enabled: {
        value: cdktf.booleanToHclTerraform(this._enabled),
        isBlock: false,
        type: "simple",
        storageClassType: "boolean",
      },
      enabled_security_groups: {
        value: cdktf.listMapperHcl(tenantSettingEnabledSecurityGroupsToHclTerraform, false)(this._enabledSecurityGroups.internalValue),
        isBlock: true,
        type: "set",
        storageClassType: "TenantSettingEnabledSecurityGroupsList",
      },
      excluded_security_groups: {
        value: cdktf.listMapperHcl(tenantSettingExcludedSecurityGroupsToHclTerraform, false)(this._excludedSecurityGroups.internalValue),
        isBlock: true,
        type: "set",
        storageClassType: "TenantSettingExcludedSecurityGroupsList",
      },
      properties: {
        value: cdktf.listMapperHcl(tenantSettingPropertiesToHclTerraform, false)(this._properties.internalValue),
        isBlock: true,
        type: "set",
        storageClassType: "TenantSettingPropertiesList",
      },
      setting_name: {
        value: cdktf.stringToHclTerraform(this._settingName),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      timeouts: {
        value: tenantSettingTimeoutsToHclTerraform(this._timeouts.internalValue),
        isBlock: true,
        type: "struct",
        storageClassType: "TenantSettingTimeouts",
      },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
  }
}
