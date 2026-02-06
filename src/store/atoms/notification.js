import {atom, selector} from 'recoil'
export const notification = atom({
    key:"notification",
    default:{
        networkkcount:0,
        jobscount:2,
        notificationcount:0,
        messagingcount:4
    }
});

export const Totalnotifications = selector({
    key:"Totalnotifications",
    get : ({get})=>{
        const allnotification = get(notification);
        return allnotification.networkkcount + allnotification.jobscount + allnotification.notificationcount + allnotification.messagingcount;
    }
})