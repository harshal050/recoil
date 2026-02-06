import {atom, selector} from 'recoil'

export const recoilcnt = atom({
   key : "recoilcnt",
   default : 0,
});

export const recoilsmcnt = selector({
   key : "recoilsmcnt",
   get : ({get})=>{
      const cnt = get(recoilcnt);
      let sm=0;
      for(let i=0;i<=cnt;i++) sm+=i;
      return sm; 
   },
});
