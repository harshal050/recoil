import { useRecoilValue } from "recoil"
import { todoAtom } from "../store/atoms/todo";
import { Suspense } from "react";
import { Loading } from "../components/Loading";

export function TodoPage(){
    const todos = useRecoilValue(todoAtom);
    return <>
        <Suspense fallback={Loading()}>
        {
            todos.todos.map((todo)=>{
                return <>
                    <p>{todo.id}</p>
                    <p>{todo.todo}</p>
                    <p>{todo.completed}</p>
                    <p>{todo.userId}</p>
                </>
            })
        }
        </Suspense>
    </>
}