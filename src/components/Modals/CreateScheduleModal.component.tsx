import { CommonComponentProps, CommonModalProps } from '../../hooks/useModal';
import { Form, Modal, Row, Typography, message } from 'antd';
import React, { useEffect, useState } from 'react';
import TableSelector, { ITableSelectorItem } from '../TableSelector.component';
import { useCreateScheduleMutation, useUpdateScheduleMutation } from '../../store/apis/schedule.api';
import Button from '../Button.component';
import { Checkbox } from '..';
import { DefaultOptionType } from 'antd/lib/select';
import Select from '../Select.component';
import TimePicker from '../TimePicker.component';
import dayjs from 'dayjs';
import { flattenDeep } from 'lodash';
import { requiredRule } from '../../hooks/useRules';

const monthsData: ITableSelectorItem[][] = [
  [
    { key: 1, label: 'Январь' },
    { key: 2, label: 'Февраль' },
    { key: 3, label: 'Март' },
    { key: 4, label: 'Апрель' },
  ],
  [
    { key: 5, label: 'Май' },
    { key: 6, label: 'Июнь' },
    { key: 7, label: 'Июль' },
    { key: 8, label: 'Август' },
  ],
  [
    { key: 9, label: 'Сентябрь' },
    { key: 10, label: 'Октябрь' },
    { key: 11, label: 'Ноябрь' },
    { key: 12, label: 'Декабрь' },
  ],
];

const daysData: ITableSelectorItem[][] = [
  [
    { key: 1, label: 'Пн' },
    { key: 2, label: 'Вт' },
    { key: 3, label: 'Ср' },
    { key: 4, label: 'Чт' },
    { key: 5, label: 'Пт' },
    { key: 6, label: 'Сб' },
    { key: 7, label: 'Вс' },
  ],
];

const monthsOptions: DefaultOptionType[] = [
  { label: 'Только на текущий месяц', value: 1 },
  { label: 'На месяц вперед', value: 2 },
  { label: 'На 2 месяца вперед', value: 3 },
];

const timesOptions: DefaultOptionType[] = [
  { label: '15 минут', value: '00:15' },
  { label: '30 минут', value: '00:30' },
  { label: '45 минут', value: '00:45' },
  { label: '1 час', value: '01:00' },
];

interface SubmitData {
  end_time: dayjs.Dayjs;
  start_time: dayjs.Dayjs;
  months_shift: number;
  times_shift: string;
  start_rest?: dayjs.Dayjs;
  end_rest?: dayjs.Dayjs;
}

const { Text } = Typography;

interface ICreateScheduleModalProps extends CommonComponentProps {
  branchId: number;
  schedule?: ISchedule;
}

const CreateScheduleModal: React.FC<CommonModalProps<ICreateScheduleModalProps, ICreateScheduleProps>> = ({ props, ...modalProps }) => {
  const [selectedMonths, setSelectedMonths] = useState<ITableSelectorItem[]>([]);
  const [selectedDays, setSelectedDays] = useState<ITableSelectorItem[]>([]);
  const [createSchedule] = useCreateScheduleMutation();
  const [updateSchedule] = useUpdateScheduleMutation();
  const [hasRest, setHasRest] = useState(false);
  const [form] = Form.useForm();

  const validateSubmitData = (data: any): data is SubmitData => data.end_time && data.start_time && data.months_shift && data.times_shift;

  const handleSubmit = async (values: any) => {
    if (!validateSubmitData(values)) return;
    const months = selectedMonths
      .map((item) => item.key)
      .sort((a, b) => Number(a) - Number(b))
      .join(';');
    const week_days = selectedDays
      .map((item) => item.key)
      .sort((a, b) => Number(a) - Number(b))
      .join(';');
    const { months_shift, times_shift, start_time, end_time, start_rest, end_rest } = values;
    const body: ICreateScheduleProps = {
      months_shift,
      times_shift,
      months,
      week_days,
      start_time: start_time.format('HH:mm:ss'),
      end_time: end_time.format('HH:mm:ss'),
    };
    if (start_rest) body['start_rest'] = start_rest.format('HH:mm:ss');
    if (end_rest) body['end_rest'] = end_rest.format('HH:mm:ss');
    if (props.schedule) {
      updateSchedule({ body, branchId: props.branchId, scheduleId: Number(props.schedule.id) })
        .unwrap()
        .then(() => {
          message.success('Расписание обновлено');
          onCancel({} as any);
        })
        .catch(() => message.error('Ошибка при обновлении расписания'));
    } else {
      createSchedule({ body, branchId: props.branchId })
        .unwrap()
        .then(() => {
          message.success('Расписание создано');
          onCancel({} as any);
        })
        .catch(() => message.error('Ошибка при создании расписания'));
    }
  };

  const onCancel = (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
    form.resetFields();
    setSelectedDays([]);
    setSelectedMonths([]);
    setHasRest(false);
    modalProps.onCancel?.(e);
  };

  useEffect(() => {
    if (!props.schedule) return;
    const { schedule } = props;
    const curDate = dayjs().format('YYYY-MM-DD');
    const monthsArr = schedule.months.split(';').map((x) => Number(x));
    const daysArr = schedule.week_days.split(';').map((x) => Number(x));
    const months: ITableSelectorItem[] = flattenDeep(monthsData).filter((item) => monthsArr.includes(Number(item.key)));
    const days: ITableSelectorItem[] = flattenDeep(daysData).filter((item) => daysArr.includes(Number(item.key)));
    setSelectedMonths(months);
    setSelectedDays(days);
    const fields = [
      { name: 'months_shift', value: schedule.months_shift },
      { name: 'start_time', value: dayjs(`${curDate} ${schedule.start_time}`) },
      { name: 'end_time', value: dayjs(`${curDate} ${schedule.end_time}`) },
      { name: 'times_shift', value: schedule.times_shift },
    ];
    const { start_rest, end_rest } = schedule;
    if (start_rest && end_rest) {
      setHasRest(true);
      fields.push({ name: 'start_rest', value: dayjs(`${curDate} ${start_rest}`) });
      fields.push({ name: 'end_rest', value: dayjs(`${curDate} ${end_rest}`) });
    }
    form.setFields(fields);
  }, [props]);

  return (
    <Modal {...modalProps} onCancel={onCancel} title={`${props.schedule ? 'Обновление' : 'Создание'} расписания`} footer={<></>}>
      <Form form={form} layout="vertical" onFinish={handleSubmit}>
        <Form.Item label="Выберите месяц">
          <TableSelector
            items={monthsData}
            selectedItems={selectedMonths}
            onSelect={(item) =>
              setSelectedMonths((x) => {
                if (x.includes(item)) {
                  return x.filter((y) => y.key !== item.key);
                } else {
                  return [...x, item];
                }
              })
            }
          />
        </Form.Item>
        <Row justify="center">
          <Form.Item label="Клиент может записаться" name="months_shift" required={false} rules={[requiredRule]}>
            <Select options={monthsOptions} />
          </Form.Item>
        </Row>
        <Form.Item label="Выберите рабочие дни">
          <TableSelector
            items={daysData}
            selectedItems={selectedDays}
            onSelect={(item) =>
              setSelectedDays((x) => {
                if (x.includes(item)) {
                  return x.filter((y) => y.key !== item.key);
                } else {
                  return [...x, item];
                }
              })
            }
          />
        </Form.Item>
        <Form.Item label="Укажите рабочее время" style={{ marginBottom: 0 }}>
          <Row justify="space-between" align="middle">
            <Form.Item>
              <Text>с</Text>
            </Form.Item>
            <Form.Item style={{ minWidth: '45%', width: '45%', justifyContent: 'center' }} name="start_time" rules={[requiredRule]}>
              <TimePicker placeholder="10:00" style={{ minWidth: '100%', width: '100%' }} wrapperStyle={{ width: 'unset', marginBottom: 0 }} />
            </Form.Item>
            <Form.Item>
              <Text>до</Text>
            </Form.Item>
            <Form.Item style={{ minWidth: '45%', width: '45%' }} name="end_time" rules={[requiredRule]}>
              <TimePicker placeholder="20:00" style={{ minWidth: '100%', width: '100%' }} wrapperStyle={{ width: 'unset', marginBottom: 0 }} />
            </Form.Item>
          </Row>
        </Form.Item>
        <Form.Item label="Обеденный перерыв" style={{ marginBottom: 0 }}>
          <Checkbox checked={hasRest} onChange={() => setHasRest((x) => !x)}>
            Есть обеденный перерыв
          </Checkbox>
          {hasRest && (
            <Row justify="space-between" align="middle">
              <Form.Item>
                <Text>с</Text>
              </Form.Item>
              <Form.Item style={{ minWidth: '45%', width: '45%', justifyContent: 'center' }} name="start_rest" rules={[requiredRule]}>
                <TimePicker placeholder="12:00" style={{ minWidth: '100%', width: '100%' }} wrapperStyle={{ width: 'unset', marginBottom: 0 }} />
              </Form.Item>
              <Form.Item>
                <Text>до</Text>
              </Form.Item>
              <Form.Item style={{ minWidth: '45%', width: '45%' }} name="end_rest" rules={[requiredRule]}>
                <TimePicker placeholder="13:00" style={{ minWidth: '100%', width: '100%' }} wrapperStyle={{ width: 'unset', marginBottom: 0 }} />
              </Form.Item>
            </Row>
          )}
        </Form.Item>
        <Row justify="center">
          <Form.Item label="Перерыв между записями" name="times_shift" required={false} rules={[requiredRule]}>
            <Select options={timesOptions} />
          </Form.Item>
        </Row>
        <Form.Item>
          <Row justify="center">
            <Button htmlType="submit">{props.schedule ? 'Обновить' : 'Создать'}</Button>
          </Row>
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default CreateScheduleModal;
