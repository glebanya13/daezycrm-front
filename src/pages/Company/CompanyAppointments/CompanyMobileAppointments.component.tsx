import { DownOutlined, UpOutlined } from '@ant-design/icons';
import Table, { ColumnsType } from 'antd/lib/table';
import { Appointments } from './CompanyAppointments.component';
import { Collapse } from 'antd';
import { EmployeeCard } from '../../../components';
import React from 'react';
import dayjs from 'dayjs';

interface ICompanyMobileAppointmentsProps {
  appointments: Appointments;
  date: dayjs.Dayjs;
  columns: ColumnsType<DataType>;
  dataSource: DataType[];
  employees: IEmployee[];
}

const CompanyMobileAppointments: React.FC<ICompanyMobileAppointmentsProps> = ({ appointments, date, columns, employees, dataSource }) => {
  return (
    <Collapse
      ghost
      expandIconPosition="end"
      expandIcon={({ isActive, className }) => {
        return isActive ? (
          <UpOutlined className={className + ' component__more_button'} />
        ) : (
          <DownOutlined className={className + ' component__more_button'} />
        );
      }}
    >
      {employees.map((item, i) => (
        <Collapse.Panel style={{ maxWidth: '90vw' }} key={i} header={<EmployeeCard employee={item} />}>
          <Table
            showHeader={false}
            style={{ maxWidth: '90vw', width: '90vw' }}
            rowClassName="appointments_table__row"
            className="component__appointments_table"
            pagination={false}
            columns={columns.filter((x) => x.key === 'time' || x.key === item.id)}
            dataSource={dataSource}
          />
        </Collapse.Panel>
      ))}
    </Collapse>
  );
};

export default CompanyMobileAppointments;
