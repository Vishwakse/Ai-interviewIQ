import { useEffect, useState } from "react";

function useFetch(url){
const [data,setData]=useState([])
const[isLoading,setIsLoading]=useState(true)
const[err,setErr]=useState({})
useEffect(()=>{
    fetch(url).then((data)=>{
        return data
    }).then((data)=>{
        setData(data.users)
    }).catch((err)=>{
        setErr(err.users)
    }).Finaly(()=>{
        setIsLoading(false)
    })
},[])


return {data,isLoading,err}
}


function useTimer(totalSeconds){
const [time,setTime]=useState(totalSeconds)
useEffect(()=>{
     const interval=setInterval(() => {
    setTime((prev)=>{
      if(prev<=0) return 0
       return prev-1
    })
  },1000);
  if(time<=0){
    clearInterval(interval)
  }
  return()=>{
    clearInterval(interval)
  }

},[])
return time
    
}



function useDebounce(value, delay ) {
  const [debouncedValue, setDebouncedValue] = useState("");
  
  useEffect(() => {
    
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    },delay);
    
    return () => {
      clearTimeout(timer);
    };
  }, [value, delay]);
  
  return debouncedValue;
}


export {useFetch,useTimer,useDebounce}