import { clientSlice, getMeThunk, logoutThunk } from '../store/slices/client.slice';
import { bindActionCreators } from '@reduxjs/toolkit';
import { useDispatch } from 'react-redux';

const actions = {
  ...clientSlice.actions,
  getMeThunk,
  logoutThunk
};

export const useAppActions = () => {
  const dispatch = useDispatch();
  return bindActionCreators(actions, dispatch);
};