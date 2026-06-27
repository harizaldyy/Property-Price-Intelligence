'use client'

import {
    ResponsiveContainer,
    LineChart,
    Line,
    CartesianGrid,
    XAxis,
    YAxis,
    Tooltip
}


from 'recharts'

export default function PriceChart({
    data=[]
}){
    
    const sortedData=[...data].sort((a,b)=>Number(a.label.match(/\d+/)[0]) - Number(b.label.match(/\d+/)[0]))
    
    return(
        <div className="h-[320px]">
            <ResponsiveContainer>
                <LineChart data={sortedData}>
                <CartesianGrid strokeDasharray="3 3"/>
                <XAxis dataKey="label"/>
                <YAxis/>
                <Tooltip/>
                <Line type="monotone" dataKey="value" strokeWidth={3} dot={{r:5}}/>
                </LineChart>
                </ResponsiveContainer>
                </div>
    )
}