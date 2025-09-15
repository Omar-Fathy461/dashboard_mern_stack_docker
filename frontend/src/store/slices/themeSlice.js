import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    mode: 'dark',
    userId: '68c1035bba873d96b8a45fbc'
}

const themeSlice = createSlice({
    name: "theme",
    initialState,
    reducers: {
        setMood: (state) => {
            state.mode = state.mode === 'light' ? 'dark' : 'light'
        }
    }
});

export const {setMood} = themeSlice.actions
export default themeSlice.reducer;