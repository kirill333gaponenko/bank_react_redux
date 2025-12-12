import {DEPOSIT,WITHDRAW} from "../action/accountAction.js";

export const accountReducer =(state,action)=>{
    console.log(state)
    switch(action.type){
        case DEPOSIT:
            return {...state,balance:state.balance + action.payload};
        case WITHDRAW :
            return {...state,balance:state.balance -action.payload>=0?state.balance - action.payload : state.balance}
        default:
            return state;
    }
}