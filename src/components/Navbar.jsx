import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { Context } from "../store/context";
import { useSetRecoilState} from "recoil";
import { recoilcnt } from "../store/atoms/cntrecoil";

export function Navbar(){
    const navigat = useNavigate();
    const [cnt,setcnt] = useContext(Context);
    const setcntRecoil = useSetRecoilState(recoilcnt)
    return <>
        <div>
            <button onClick={()=>navigat("/")}>Home</button>
            <button onClick={()=>navigat("/signin")}>signin</button>
            <button onClick={()=>setcnt(cnt=>cnt+1)}>context cnt</button>
            <button onClick={()=>setcntRecoil(cnt=>cnt+1)}>recoil cnt</button>
            <button onClick={()=>navigat('/todo')}>Todos</button>
        </div>
    </>
}