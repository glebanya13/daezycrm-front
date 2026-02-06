import { useAppActions } from './useAppActions';
import { useAppSelector } from './useAppSelector';
import { useCookies } from 'react-cookie';


const useAuth = () => {
  const [cookies, setCookies, removeCookies] = useCookies(['daezy_token']);
  const { getMeThunk, setToken, logoutThunk, setAuthState } = useAppActions();
  const { state } = useAppSelector(store => store.client);

  const tryAuth = async (token?: string) => {
    token ??= cookies.daezy_token;
    if (!token) {
      setAuthState('unauth');
      return removeCookies('daezy_token');
    }
    setToken(token);
    const res = await getMeThunk() as any;
    if (res.error) {
      removeCookies('daezy_token');
    }
  };


  const doAuth = async (data: ISuccessAuthResponse, longSession: boolean) => {
    await tryAuth(data.token)
      .then(() => setCookies('daezy_token', data.token, { path: '/', expires: longSession ? new Date(data.expiry) : undefined }));
  };

  const logOut = async () => {
    await logoutThunk();
    await setAuthState('unauth');
    await setToken(undefined);
    await removeCookies('daezy_token');
    await getMeThunk();
  };

  return { tryAuth, doAuth, logOut, state };

};

export default useAuth;