import { createStore } from 'redux';
import { combineReducers } from 'redux';
import todoReducer from './reducers';

const rootReducer = combineReducers({
  todosState: todoReducer,
});

const store = createStore(rootReducer);

export default store;
