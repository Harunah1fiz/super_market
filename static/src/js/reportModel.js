import { dayDiff } from "./helper.js";

export const state = {
    reportDate: new Date(),
    selectedDate: new Date(),
}

export const previousDay = function(){
    state.selectedDate.setDate(
        state.selectedDate.getDate() - 1
    )
}

export const nextDay = function(){
    const today = new Date();

    if(state.selectedDate < today){
        state.selectedDate.setDate(
            state.selectedDate.getDate() + 1
        )
    }
}

export const canGoNext = function(){
    const today = new Date();
    return state.selectedDate.toDateString() !== today.toDateString();
}

export const getLabel = function(){
    const today = new Date();

    const yesterday = new Date();
    yesterday.setDate(today.getDate() - 1);

    if(today.toDateString() === state.selectedDate.toDateString())
        return "Today";
    if(yesterday.toDateString() === state.selectedDate.toDateString())
        return "Yesterday";

    const daypassed = dayDiff(today, state.selectedDate);
    if(daypassed > 1 && daypassed < 7)
        return state.selectedDate.toLocaleDateString("en-US", { weekday: 'long' });
    
    return state.selectedDate.toLocaleDateString("en-US", { day: 'numeric', month: 'short', year: 'numeric' });
}