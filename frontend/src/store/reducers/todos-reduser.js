import { ACTION_TYPE } from "../actions/action-type"; //импортируем модель

const initialState = [];

export const todosReducer = (state = initialState, action) => {
    console.log("todosResucer", action.payload);
    switch (action.type) {
        case ACTION_TYPE.FETCH_TASKS:
            return action.payload; // payload = массив задач
        case ACTION_TYPE.ADD_TASK:
            return [...state, action.payload];
        case ACTION_TYPE.ADD_IMAGE:
            return state.map((task)=>{
                 if(task._id === action.payload.id ) {
                  return {
                      ...task,
                      images: [...task.images, action.payload.imageUrl]
                  }
                }
                 return task
            })
        case ACTION_TYPE.ADD_COMMENTS:{
            return state.map((task)=>{
                if(task._id === action.payload.id){
                    return{
                        ...task,
                        comments:[...task.comments, action.payload.comments]
                    }
                }
                return  task
            })
        }
        default:
            return state; // обязательно!
    }
};
