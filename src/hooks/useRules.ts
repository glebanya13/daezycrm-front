import { Rule } from 'antd/lib/form';
import usePhoneNumber from './usePhoneNumber';

const emailValidator = (email: string) => {
  const re = /\S+@\S+\.\S+/;
  return re.test(email);
};
const { isPossibleAndValid } = usePhoneNumber();

export const requiredRule: Rule = {
  required: true,
  message: 'Обязательное поле',
};

export const phoneCodeRule: Rule = {
  len: 6,
  message: 'Введите код из 6 цифр',
};

export const textRule: Rule = {
  max: 100,
  message: 'Поле содержит более 100 символов',
};

export const emailRule: Rule = {
  message: 'Введите корректную почту',
  validator: async (_, value) => {
    if (!emailValidator(value)) throw new Error('Wrong email');
  },
};

export const phoneRule: Rule = {
  message: 'Введите корректный номер телефона',
  validator: async (_, value) => {
    if (!isPossibleAndValid(value)) throw new Error('Wrong phone');
  },
};

export const samePassword = (password: string): Rule => {
  return {
    message: 'Пароли не совпадают',
    validator: async (_, value) => {
      if (value !== password) throw new Error('Wrong password');
    },
  };
};
