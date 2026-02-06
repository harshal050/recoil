import { useRecoilValue } from "recoil";
import { notification, Totalnotifications } from "../store/atoms/notification";
import { useEffect } from "react";
export function Footer(){
    const notifications = useRecoilValue(notification);
    const totalnotifications = useRecoilValue(Totalnotifications);
    // useEffect(()=>{
    //     async function apicall(){
    //         await fetch('')
    //     }
    //     apicall();
    // },[])
    return <div>
        <p>netwokks {notifications.networkkcount}</p>
        <p>jobs {notifications.jobscount}</p>
        <p>notifications {notifications.notificationcount}</p>
        <p>messages {notifications.messagingcount}</p>
        <p>total notification {totalnotifications}</p>
    </div>
}