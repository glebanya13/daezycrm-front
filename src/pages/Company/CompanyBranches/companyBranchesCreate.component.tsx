import { BackButton, Button, Input, Select } from '../../../components';
import { Form, Row, message } from 'antd';
import React, { useEffect } from 'react';
import { phoneRule, requiredRule } from '../../../hooks/useRules';
import { useCreateCompanyBranchMutation, useGetCompanyBranchQuery, useUpdateCompanyBranchMutation } from '../../../store/apis/company.api';
import { useNavigate, useSearchParams } from 'react-router-dom';
import ContentWrapper from '../../../components/ContentWrapper.component';
import { DefaultOptionType } from 'antd/lib/select';
import { useAppSelector } from '../../../hooks/useAppSelector';
import usePhoneNumber from '../../../hooks/usePhoneNumber';

const timezones: DefaultOptionType[] = [
  { label: '(GMT -12:00) Эниветок, Кваджалейн', value: '-12:00' },
  { label: '(GMT -11:00) Остров Мидуэй, Самоа', value: '-11:00' },
  { label: '(GMT -10:00) Гавайи', value: '-10:00' },
  { label: '(GMT -9:30) Тайохэ', value: '-09:30' },
  { label: '(GMT -9:00) Аляска', value: '-09:00' },
  { label: '(GMT -8:00) Тихоокеанский часовой пояс', value: '-08:00' },
  { label: '(GMT -7:00) Горное время', value: '-07:00' },
  { label: '(GMT -6:00) Центральное время, Мехико', value: '-06:00' },
  { label: '(GMT -5:00) Восточное время, Богота, Лима ', value: '-05:00' },
  { label: '(GMT -4:30) Каракас', value: '-04:30' },
  { label: '(GMT -4:00) Атлантическое время, Каракас, Ла-Пас ', value: '-04:00' },
  { label: '(GMT -3:30) Ньюфаундленд', value: '-03:30' },
  { label: '(GMT -3:00) Бразилия, Буэнос-Айрес, Джорджтаун ', value: '-03:00' },
  { label: '(GMT -2:00) Среднеатлантический', value: '-02:00' },
  { label: '(GMT -1:00) Азорские острова, Острова Зеленого Мыса ', value: '-01:00' },
  { label: '(GMT) Западноевропейское время, Лондон ', value: '+00:00' },
  { label: '(GMT +1:00) Брюссель, Копенгаген, Мадрид, Париж ', value: '+01:00' },
  { label: '(GMT +2:00) Калининград, ЮАР', value: '+02:00' },
  { label: '(GMT +3:00) Москва, Санкт-Петербург', value: '+03:00' },
  { label: '(GMT +3:30) Тегеран', value: '+03:30' },
  { label: '(GMT +4:00) Абу-Даби, Маскат, Баку, Тбилиси ', value: '+04:00' },
  { label: '(GMT +4:30) Кабул', value: '+04:30' },
  { label: '(GMT +5:00) Екатеринбург, Исламабад, Ташкент', value: '+05:00' },
  { label: '(GMT +5:30) Бомбей, Калькутта, Мадрас', value: '+05:50' },
  { label: '(GMT +5:45) Катманду, Покхара', value: '+05:45' },
  { label: '(GMT +6:00) Алматы, Дакка, Коломбо', value: '+06:00' },
  { label: '(GMT +6:30) Янгон, Мандалай', value: '+06:30' },
  { label: '(GMT +7:00) Бангкок, Ханой, Джакарта', value: '+07:00' },
  { label: '(GMT +8:00) Пекин, Перт, Сингапур', value: '+08:00' },
  { label: '(GMT +8:45) Евкла', value: '+08:45' },
  { label: '(GMT +9:00) Токио, Осака, Саппоро, Якутск ', value: '+09:00' },
  { label: '(GMT +9:30) Аделаида, Дарвин', value: '+09:30' },
  { label: '(GMT +10:00) Восточная Австралия, Владивосток ', value: '+10:00' },
  { label: '(GMT +10:30) Остров Лорд-Хау', value: '+10:30' },
  { label: '(GMT +11:00) Магадан, Соломоновы острова ', value: '+11:00' },
  { label: '(GMT +11:30) Остров Норфолк', value: '+11:30' },
  { label: '(GMT +12:00) Окленд, Веллингтон, Фиджи', value: '+12:00' },
  { label: '(GMT +12:45) Острова Чатем', value: '+12:45' },
  { label: '(GMT +13:00) Апиа, Нукуалофа', value: '+13:00' },
  { label: '(GMT +14:00) Острова Лайн, Токелау', value: '+14:00' },
];

const checkBranchForm = (data: any): data is ICreateCompanyBranchProps =>
  'name' in data && 'surname' in data && 'city' in data && 'address' in data && 'work_phone' in data && 'phone_number' in data && 'zone' in data;

const CompanyBranchesCreate: React.FC = () => {
  const { info } = useAppSelector((state) => state.client);
  const nav = useNavigate();
  const [createBranch] = useCreateCompanyBranchMutation();
  const [updateBranch] = useUpdateCompanyBranchMutation();
  const [searchParams] = useSearchParams();
  const branchId = searchParams.get('branchId');
  const { data: branch, isFetching } = useGetCompanyBranchQuery(
    { branchId: String(branchId), companyId: String(info?.company_id) },
    { skip: !branchId || !info?.company_id }
  );
  const [form] = Form.useForm();
  const { validate } = usePhoneNumber();

  const handleCreate = (data: any) => {
    const body = { ...data, work_phone: validate(data.work_phone), phone_number: validate(data.phone_number) };
    if (!checkBranchForm(body) || !info) return;
    createBranch({ body, companyId: info.company_id })
      .unwrap()
      .then(() => {
        message.success('Филиал создан');
        nav('..');
      })
      .catch(() => message.error('Ошибка при создании филиала'));
  };

  const handleUpdate = (data: any) => {
    message.info('Обновлю позже');
    // if (!info || !branch) return;
    // const body = { ...data, name: 'test' };
    // updateBranch({ body, companyId: info.company_id, brunchId: branch.id })
    //   .unwrap()
    //   .then(() => message.success('Филиал обновлен'))
    //   .catch(() => message.error('Ошибка при обновлении филиала'));
    nav('..');
  };

  useEffect(() => {
    if (!branch) return;
    form.setFields([
      { name: 'address', value: branch.address },
      { name: 'city', value: branch.city },
      { name: 'work_phone', value: branch.work_phone },
    ]);
  }, [branch]);

  return (
    <ContentWrapper title={`${branch ? 'Обновление' : 'Добавление'} филиала`} loading={isFetching}>
      <Form form={form} layout="vertical" onFinish={branch ? handleUpdate : handleCreate}>
        <Form.Item label="Основная информация">
          <Form.Item name="city" rules={[requiredRule]}>
            <Input placeholder="Город" />
          </Form.Item>
          <Form.Item name="address" rules={[requiredRule]}>
            <Input placeholder="Адрес" />
          </Form.Item>
          <Form.Item name="work_phone" rules={[requiredRule, phoneRule]}>
            <Input placeholder="Телефон филиала" />
          </Form.Item>
          <Form.Item name="zone" hidden={!!branch} initialValue="+05:00" rules={[requiredRule]}>
            <Select placeholder="Смещение" options={timezones} />
          </Form.Item>
        </Form.Item>
        <Form.Item label="Информация об управляющем" hidden={!!branch}>
          <Form.Item name="name" rules={[requiredRule]}>
            <Input placeholder="Имя управляющего" />
          </Form.Item>
          <Form.Item name="surname" rules={[requiredRule]}>
            <Input placeholder="Фамилия управляющего" />
          </Form.Item>
          <Form.Item name="phone_number" rules={[requiredRule, phoneRule]}>
            <Input placeholder="Телефон управляющего" />
          </Form.Item>
        </Form.Item>
        <Form.Item>
          <Button htmlType="submit">Сохранить</Button>
          <Row justify="center">
            <BackButton />
          </Row>
        </Form.Item>
      </Form>
    </ContentWrapper>
  );
};

export default CompanyBranchesCreate;
