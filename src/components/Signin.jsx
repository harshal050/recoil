import { useContext } from "react"
import { Context } from "../store/context";
import { recoilcnt,recoilsmcnt } from "../store/atoms/cntrecoil";
import { useRecoilValue } from "recoil";
export function Signin(){
    const [cnt,setcnt] = useContext(Context);
    const cntRecoil = useRecoilValue(recoilcnt)
    const smcntRecoil = useRecoilValue(recoilsmcnt)

    return <>
        <div>
            <h1>Signin</h1>
            <input type="text" placeholder="inputdata"/>
            <h1>context count : {cnt}</h1>
            <h1>recoil count : {cntRecoil}</h1>
            <h1>Total sm : {smcntRecoil}</h1>
        </div>
    </>
}