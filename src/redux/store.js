import { configureStore } from '@reduxjs/toolkit';
import resumeReducer from './resumeSlice';

// Load state from localStorage
const loadState = () => {
    try {
        const serializedState = localStorage.getItem('resumeState');
        if (serializedState === null) {
            return undefined;
        }
        return JSON.parse(serializedState);
    } catch (err) {
        return undefined;
    }
};

// Save state to localStorage
const saveState = (state) => {
    try {
        const serializedState = JSON.stringify(state);
        localStorage.setItem('resumeState', serializedState);
    } catch {
        // ignore write errors
    }
};

const preloadedState = loadState();

export const store = configureStore({
    reducer: {
        resume: resumeReducer,
    },
    preloadedState: preloadedState ? { resume: preloadedState } : undefined,
});

store.subscribe(() => {
    saveState(store.getState().resume);
});
