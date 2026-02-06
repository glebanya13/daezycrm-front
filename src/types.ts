type MenuItem = {
  icon: JSX.Element;
  title: string;
  path: string;
  scope: ClientRole[];
};


interface IAppointmentCardContentProps {
  appointment: IAppointment;
}


interface IAppointmentCardProps extends IAppointmentCardContentProps {
  onEdit?(): void;
}


interface IEmployeeCardProps {
  employee: IEmployee
  appointment?: IAppointmentData;
  hoverable?: boolean;
  isDisabled?: boolean;
  onDelete?(id: number): void;
  onClick?(): void;
  wrapperStyle?: React.CSSProperties;
}

interface IAppointment {
  id: number;
  name: string;
  phone_number: string;
  employee: IEmployee;
  service: IService;
  date: string;
  time: string;
  company_id: number;
  final_price?: string;
  is_active: boolean;
  is_unvisited: boolean;
  is_deleted: boolean;
}

type LoginMode = 'client' | 'company';

type DataType = Record<string, React.ReactNode>;

interface ISelectServiceProps {
  branchId: number;
  onSelect?(values: number[]): void;
  isEdit?: boolean;
  isMultiple?: boolean;
  employeeId?: number;
  selectedServices?: number[];
}

interface IServiceGroupProps extends ISelectServiceProps {
  group: IServiceGroup;
  superGroupId: number;
  isLastInSuperGroup: boolean;
  availableServices: IService[];
  selectedServices: number[];
  setSelectedServices: React.Dispatch<React.SetStateAction<number[]>>;
  onSelectService: (id: number) => void;
}

interface ISelectServiceItemProps {
  item: IService;
  isCommonGroup: boolean;
  isEdit?: boolean;
  onEditService(service: IService): void;
  onSelectService: (id: number) => void;
  checked: boolean;
}

type OpenModalFn = (isCommonGroup: boolean, group: IServiceGroup, setSelectedServices: (data: number[]) => void, selectedServices: number[]) => void;
