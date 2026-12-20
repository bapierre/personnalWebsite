import { useEffect, useState } from "react"
export function Bad() { const [n, setN] = useState(0); useEffect(() => { setN(1) }, []); return <p>don't {n}</p> }
