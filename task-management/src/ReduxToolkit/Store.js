import { thunk } from "redux-thunk";
import { configureStore, combineReducers } from ("@reduxjs/toolkit");




const rootReducer=combineReducers({

})
const store=configureStore({
    reducer:rootReducer,
    middleware:(getDefaultMiddleware)=>getDefaultMiddleware().concat(thunk)

})

export default store;