import { isServiceGroupGuard, isSuperGroupGuard } from "../hooks/useGuards";

export const getServiceArray = (data: IServices): IService[] => {
    const { services } = data;
    const groups = data.groups.filter((item) => isServiceGroupGuard(item)).map((item) => item as IServiceGroup);
    const superGroups = data.groups.filter((item) => isSuperGroupGuard(item)).map((item) => item as ISuperGroup);
    const allGroups = [...groups, ...superGroups.reduce((acc, item) => acc.concat(item.sub_groups), [] as IServiceGroup[])];
    return [...services, ...allGroups.reduce((acc, item) => acc.concat(item.services), [] as IService[])];
};