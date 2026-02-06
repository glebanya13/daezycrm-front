import { useEffect, useState } from 'react';

const DEFAULT_TITLE = 'Daezy CRM';

const getTitle = (text: string) => `${text} | ${DEFAULT_TITLE}`;

const usePageTitle = (def?: string) => {
  const [title, setTitle] = useState(() => def ? getTitle(def) : DEFAULT_TITLE);

  useEffect(() => {
    document.title = title;
    return () => {
      document.title = DEFAULT_TITLE;
    };
  }, [title]);


  const changeTitle = (newTitle?: string) => {
    setTitle(newTitle ? getTitle(newTitle) : DEFAULT_TITLE);
  };

  return { changeTitle };
};

export default usePageTitle;
