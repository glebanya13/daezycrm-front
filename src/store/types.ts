interface ICompanyBranch {
  id: number;
  city: string;
  address: string;
  work_phone: string;
  zone: string;
  expiration_date: string;
}

interface ILink {
  icon: string;
  id: number;
  link: string;
  title: string;
}

interface ICompany {
  id: number;
  slug: string;
  title: string;
  logo: string;
  description: string;
  work_email: string;
  is_test_period_finished: boolean;
  links: ILink[];
  branches: ICompanyBranch[];
  background_desktop: string;
  background_mobile: string;
  base_color: string;
  first_color: string;
  first_color_hover: string;
  second_color: string;
  second_color_hover: string;
  button_color: string;
  placeholder_color: string;
  box_shadow_color: string;
  checkbox_color: string;
  text_color: string;
  text_color_hover: string;
  header_one_color: string;
  header_two_color: string;
  border_color: string;
  gallery_photos: IPhoto[];
  icon_namespace: unknown;
}

interface IService {
  id: number;
  title: string;
  price_from_field?: string;
  price_to_field?: string;
  is_price_visible_field?: boolean;
  duration: string;
  description?: string;
}

interface IServiceGroup {
  id: number;
  title: string;
  services: IService[];
}

interface ISuperGroup {
  id: number;
  title: string;
  sub_groups: IServiceGroup[];
}

interface IServices {
  groups: (IServiceGroup | ISuperGroup)[];
  services: IService[];
}

interface ISocialLink {
  id: number;
  title: string;
  icon: string;
  link: string;
}

interface IEmployee {
  id: number;
  name: string;
  discharge: string;
  services: IServices;
  schedule_id: number;
  photo: string;
  branch_id: number;
  rating: number;
  social_links: ISocialLink[];
  email: string;
}

interface IPhoto {
  id: number;
  photo: string;
}

type ClientRole = 'employee' | 'client' | 'company';

interface IClient {
  info?: IClientInfo;
  state: AuthState;
  token?: string;
  appointment: IAppointmentData;
  role?: ClientRole;
}

type AuthState = 'wait' | 'auth' | 'unauth';

type AppointmentStep = keyof IAppointmentData | 'confirm';

interface IAppointmentData {
  service?: IService;
  date?: dayjs.Dayjs;
  time?: string;
  id?: number;
}

interface IRetrieveUser {
  avatar: string;
  phone_number: string;
  surname: string;
  name: string;
  instagram: string;
  rating: number;
  photos: IPhoto[];
  additional_info: string;
}

interface IClientInfo {
  id: number;
  avatar: string;
  surname: string;
  name: string;
  phone_number: string;
  instagram: string;
  is_client: boolean;
  is_employee: boolean;
  client_info_id: number;
  company_id: number;
  branch_id: number;
  branch_company_id: number;
  employee: IEmployee;
  employee_company_id: number;
  rating: number;
  photos: IPhoto[];
  additional_info: string;
}

interface IAppointmentSchedule {
  schedule_id: number;
  start_date: string;
  start_week_day_by_months: Record<string, number>;
  days_by_months: Record<string, number[]>;
}

interface ISchedule {
  id: number;
  start_time: string;
  end_time: string;
  months: string;
  months_shift: number;
  week_days: string;
  times_shift: string;
  end_rest?: string;
  start_rest?: string;
}
