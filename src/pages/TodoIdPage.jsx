import { useRecoilValue, useRecoilValueLoadable } from "recoil"
import { todoAtom, todoAtomfamily } from "../store/atoms/todo";
import { Suspense } from "react";
import { Loading } from "../components/Loading";
import { useLocation, useSearchParams } from "react-router-dom";
import { AsyncFetch } from "../components/asyncFetch";
import { Error404 } from "../components/Error404";

export function TodoIdPage(){
    const location = useLocation();
    const id = parseInt(location.pathname.split('/')[2]);
    const todos = useRecoilValueLoadable(todoAtomfamily(id));
    // const todos = []


    return <>
        {
            (todos.state=='loading') ? <Loading/> :
                (todos.state=='hasValue') ? <AsyncFetch todos={todos.contents}/> : 
                    (todos.state=="hasError") ? <Error404/> : <></>
        }
    </>
}