import {atom,atomFamily,selector, selectorFamily} from 'recoil';

export const todoAtom = atom({
    key : "todoAtom",
    default: selector({
        key:"todoselector",
        get : async()=>{
            const res = await fetch('https://dummyjson.com/todos');
            const data = await res.json();
            return data;
        }
    })
})


export const todoAtomfamily = atomFamily({
    key :"todoAtomfamily",
    default : selectorFamily({
        get : (id)=>{
            return async({get})=>{
                const res = await fetch('https://dummyjson.com/todos');
                const data = await res.json();
                return [data.todos.find(d => d.id===id)];
            }
        }
    })
})