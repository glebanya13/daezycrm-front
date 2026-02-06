import { Button, Checkbox, Modal, Row, Space, Tabs, Tooltip, Typography, message } from 'antd';
import { CreateServiceGroupModal, CreateServiceModal, CreateSuperGroupModal } from './Modals';
import { EditOutlined, InfoOutlined } from '@ant-design/icons';
import React, { useCallback, useEffect, useState } from 'react';
import { isServiceGroupGuard, isSuperGroupGuard } from '../hooks/useGuards';
import { useDeleteSuperGroupMutation, useGetServicesQuery } from '../store/apis/service.api';
import { cloneDeep } from 'lodash';
import { useGetEmployeeQuery } from '../store/apis/employee.api';
import useModal from '../hooks/useModal';
import useService from '../hooks/useService';

const { Text } = Typography;

const SelectServiceItem: React.FC<ISelectServiceItemProps> = ({ item, isEdit, isCommonGroup, onEditService, checked, onSelectService }) => {
  const { getServicePrice } = useService();

  const content = (
    <Space size={5} direction="vertical">
      <span>{item.title}</span>
      <span style={{ fontWeight: 600, fontSize: '0.75rem', lineHeight: 1 }}>{getServicePrice(item)}</span>
    </Space>
  );

  return (
    <Row justify="space-between" align="middle" style={{ display: 'grid', gridTemplateColumns: '1fr auto', alignItems: 'flex-start' }}>
      {isEdit && !isCommonGroup ? (
        <span style={{ padding: '0 15px' }}>{content}</span>
      ) : (
        <Checkbox checked={checked} onChange={() => onSelectService(item.id)} className="service_radio_button">
          {content}
        </Checkbox>
      )}
      {!!item.description && !isEdit && (
        <Tooltip title={item.description} placement="top">
          <div className="effect__border" style={{ margin: 0, borderRadius: '50%' }}>
            <InfoOutlined className="tooltip_icon" />
          </div>
        </Tooltip>
      )}
      {isEdit && (
        <Row justify="center" align="middle" style={{ height: '100%' }}>
          <EditOutlined onClick={() => onEditService(item)} />
        </Row>
      )}
    </Row>
  );
};

const ServiceGroup: React.FC<IServiceGroupProps> = ({
  group,
  isEdit,
  onSelectService,
  selectedServices,
  branchId,
  availableServices,
  setSelectedServices,
  superGroupId,
  isLastInSuperGroup,
}) => {
  const isCommonGroup = group.id === -1;
  const [openServiceModal, createServiceModal] = useModal(CreateServiceModal, { key: 'serviceModal', branchId });
  const [openServiceGroupModal, createServiceGroupModal] = useModal(CreateServiceGroupModal, {
    key: 'serviceGroupModal',
    branchId,
    services: [],
  });

  const onEditService = useCallback(
    (service: IService) => {
      return openServiceModal({
        key: 'serviceModal',
        branchId,
        service,
        groupId: group.services.length === 1 && group.id !== -1 ? group.id : undefined,
        superGroupId: isLastInSuperGroup && superGroupId !== -1 ? superGroupId : undefined,
      });
    },
    [openServiceModal, group]
  );

  const onCreate = () => {
    return openServiceGroupModal({
      key: 'serviceGroupModal',
      branchId,
      services: isCommonGroup ? group.services : [...group.services, ...availableServices],
      selectedServices: isCommonGroup ? selectedServices : group.services.map((item) => item.id),
      title: isCommonGroup ? undefined : group.title,
      id: isCommonGroup ? undefined : group.id,
      onSubmit: () => setSelectedServices([]),
    });
  };

  const getControls = () => {
    if (!isEdit || (isCommonGroup && !selectedServices.length)) return null;
    return (
      <Button block onClick={onCreate}>
        {isCommonGroup ? 'Объединить в категорию' : 'Редактировать категорию'}
      </Button>
    );
  };

  return (
    <>
      <Space direction="vertical" style={{ width: '100%' }}>
        {group.services.map((item, i) => (
          <SelectServiceItem
            key={i}
            onSelectService={onSelectService}
            checked={selectedServices.includes(item.id)}
            item={item}
            isEdit={isEdit}
            isCommonGroup={isCommonGroup}
            onEditService={onEditService}
          />
        ))}
        {getControls()}
      </Space>
      {createServiceModal}
      {createServiceGroupModal}
    </>
  );
};

const SelectService: React.FC<ISelectServiceProps> = (props) => {
  const { data, isSuccess, isError } = useGetServicesQuery({ branchId: props.branchId });
  const { data: employee } = useGetEmployeeQuery(
    { branchId: String(props.branchId), employeeId: String(props.employeeId) },
    { skip: !props.employeeId }
  ); 
  const [superGroups, setSuperGroups] = useState<ISuperGroup[]>([]);
  const [availableServices, setAvailableServices] = useState<IService[]>([]);
  const [availableGroups, setAvailableGroups] = useState<IServiceGroup[]>([]);
  const [selectedSuperGroup, setSelectedSuperGroup] = useState<ISuperGroup>();
  const [deleteSuperGroup] = useDeleteSuperGroupMutation();
  const [selectedServices, setSelectedServices] = useState<number[]>(props.selectedServices ?? []);
  const onSelectService = (id: number) => {
    let res: number[] = cloneDeep(selectedServices);
    if (res.includes(id)) {
      res = res.filter((item) => item !== id);
    } else {
      res = props.isMultiple ? [...res, id] : [id];
    }
    setSelectedServices(res);
    props.onSelect?.(res);
  };

  const [openSuperGroupModal, createSuperGroupModal] = useModal(CreateSuperGroupModal, {
    key: 'superGroupModal',
    branchId: props.branchId,
    groups: availableGroups,
  });

  useEffect(() => {
    const servicesObj = employee?.services ?? data;
    if(!servicesObj) return;
    const { services } = servicesObj;
    const groups = servicesObj.groups.filter((item) => isServiceGroupGuard(item)).map((item) => item as IServiceGroup);
    const superGroups = servicesObj.groups.filter((item) => isSuperGroupGuard(item)).map((item) => item as ISuperGroup);
    if (groups.length || services.length) {
      const superGroup: ISuperGroup = { id: -1, title: 'Услуги', sub_groups: cloneDeep(groups) };
      if (services.length) superGroup.sub_groups.unshift({ id: -1, title: 'Без категории', services });
      superGroups.unshift(superGroup);
    }
    setSelectedSuperGroup(superGroups.find((item) => item.id === selectedSuperGroup?.id) ?? superGroups[0]);
    setAvailableGroups(groups);
    setAvailableServices(services);
    setSuperGroups(superGroups);
  }, [data]);

  const onEdit = (e: React.MouseEvent | React.KeyboardEvent | string, action: 'add' | 'remove') => {
    const id = Number(e);
    switch (action) {
      case 'add':
        return openSuperGroupModal();
      case 'remove':
        if (!isNaN(id)) onDeleteSuperGroup(id);
        return;
    }
  };

  const onEditSuperGroup = () => {
    if (!selectedSuperGroup) return;
    return openSuperGroupModal({
      key: 'superGroupModal',
      branchId: props.branchId,
      groups: [...selectedSuperGroup.sub_groups, ...availableGroups],
      id: selectedSuperGroup.id,
      selectedGroups: selectedSuperGroup.sub_groups.map((item) => item.id),
      title: selectedSuperGroup.title,
    });
  };

  const onSelectSuperGroup = (id: string) => {
    const superGroup = superGroups.find((item) => item.id === Number(id));
    setSelectedSuperGroup(superGroup);
  };

  const onDeleteSuperGroup = async (id: number) => {
    const superGroup = superGroups.find((item) => item.id === id);
    if (!superGroup) return;
    const { title } = superGroup;
    Modal.confirm({
      title: 'Подтвердите действие',
      content: `Удалить раздел "${title}"? Все категории сохранятся и перейдут в раздел "Услуги"`,
      okText: 'Да, удалить',
      cancelText: 'Нет, оставить',
      onOk: async () =>
        await deleteSuperGroup({ branchId: props.branchId, id })
          .then(() => {
            message.success(`Раздел "${title}" удален`);
            if (id === selectedSuperGroup?.id) setSelectedSuperGroup(superGroups[0]);
          })
          .catch(() => message.error('Ошибка при удалении раздела')),
    });
  };

  if (isSuccess && !superGroups.length) return <Text>Услуги не добавлены</Text>;
  if (isError) return <Text>Услуги филиала не найдены</Text>;

  return (
    <div className="effect__border rounded" style={{ borderTopLeftRadius: 0, borderTopRightRadius: 0, marginTop: 40 }}>
      <div className="component__select_service rounded shadow">
        <Tabs
          destroyInactiveTabPane
          className="select_service__super_groups_list"
          items={superGroups.map((item) => ({ key: String(item.id), label: item.title, closable: !!props.isEdit && item.id !== -1 }))}
          hideAdd={!props.isEdit || !availableGroups.length}
          type="editable-card"
          activeKey={String(selectedSuperGroup?.id)}
          onChange={onSelectSuperGroup}
          onEdit={onEdit}
        />
        <Tabs
          destroyInactiveTabPane
          className="select_service__groups_list"
          items={selectedSuperGroup?.sub_groups.map((item) => ({
            key: String(item.id),
            label: item.title,
            children: (
              <ServiceGroup
                isLastInSuperGroup={selectedSuperGroup?.sub_groups.length === 1}
                superGroupId={Number(selectedSuperGroup.id)}
                selectedServices={selectedServices}
                setSelectedServices={setSelectedServices}
                onSelectService={onSelectService}
                availableServices={availableServices}
                group={item}
                {...props}
              />
            ),
          }))}
        />
        {props.isEdit && selectedSuperGroup?.id !== -1 && (
          <div style={{ width: '100%', padding: '0 1rem', marginTop: '0.5rem' }}>
            <Button block onClick={onEditSuperGroup}>
              Редактировать раздел
            </Button>
          </div>
        )}
        {createSuperGroupModal}
      </div>
    </div>
  );
};

export default SelectService;
