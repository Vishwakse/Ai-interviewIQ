import React, { useState } from 'react'
import { useDebounce, useFetch, useTimer } from '../hooks/user'
import {ErrorBoundary,getErrorMessage} from "react-error-boundary"

function Dummy() {
  const user={name:"bbaaa"}
  const [search, setSearch] = useState("");

  const debouncedSearch = useDebounce(search, 500);
  console.log("debouncedSearch",debouncedSearch)

  return (
    <div>
      <input
        type="text"
        placeholder="Search..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

     
    </div>
  );
}
export default Dummy