import { useState } from 'react';
import {Context} from '../store/context'

export function ContextProvider({children}){
    const [count,setcount] = useState(0);
    return <>
        <Context.Provider value={[count,setcount]}>
            {children}
        </Context.Provider>
    </>
}