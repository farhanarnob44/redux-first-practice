import { configureStore } from "@reduxjs/toolkit";
import baseApi from "./features/api/baseApi";
// import counterReducer from "./features/counter/counterSlice"
// import taskReducer from "./features/Task/taskSLice"
// import userReducer from ".//features/User/userSlice"


export const store = configureStore({
    reducer : {
        // counter : counterReducer,
        // todo : taskReducer,
        // user : userReducer,
        [baseApi.reducerPath] : baseApi.reducer
    },
    middleware : (getDefaultMiddleware) => getDefaultMiddleware().concat(baseApi.middleware)
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;