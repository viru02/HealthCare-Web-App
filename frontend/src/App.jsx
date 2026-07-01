import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { fetchCrmData } from './features/crm/crmSlice';
import AppRoutes from './routes/AppRoutes';
import './App.css';

const App = () => {
  const dispatch = useDispatch();
  useEffect(() => { dispatch(fetchCrmData()); }, [dispatch]);
  return <AppRoutes />;
};
export default App;
