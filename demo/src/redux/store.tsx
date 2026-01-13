import { createStore } from 'redux';
import counterReducer from './reducer';

const store = createStore(counterReducer);

export type RootState = ReturnType<typeof counterReducer>;

export default store;
