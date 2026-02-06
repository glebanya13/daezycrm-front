export const isSuperGroupGuard = (data: any): data is ISuperGroup => 'sub_groups' in data;
export const isServiceGroupGuard = (data: any): data is IServiceGroup => 'services' in data;