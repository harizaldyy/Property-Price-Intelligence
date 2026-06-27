// Mock dataset of Malaysian areas / apartments used for autocomplete.
// NO real fetching — replace with API later.

/**
 * PRICE SUMMARY
 */

export const priceSummary = [
{
unitType:"Studio",
totalUnits:5,
averagePrice:1800,
medianPrice:1750,
modePrice:1700,
fairPrice:1780,
averageSize:420
},
{
unitType:"1BR",
totalUnits:8,
averagePrice:2500,
medianPrice:2450,
modePrice:2400,
fairPrice:2480,
averageSize:650
},
{
unitType:"2BR",
totalUnits:7,
averagePrice:3400,
medianPrice:3350,
modePrice:3300,
fairPrice:3380,
averageSize:900
},
{
unitType:"3BR",
totalUnits:4,
averagePrice:4700,
medianPrice:4600,
modePrice:4500,
fairPrice:4650,
averageSize:1300
},
{
unitType:"4BR",
totalUnits:2,
averagePrice:6200,
medianPrice:6100,
modePrice:6000,
fairPrice:6150,
averageSize:1800
}
]



/**
 * UNIT LISTINGS
 */

export const listings = [
{
title:"Modern Studio Unit",
area:"Mont Kiara",
roomType:"Studio",
monthlyPrice:1800,
yearlyPrice:21600,
unitSize:420,
furniture:"Fully Furnished",

rentalCoverage:{
daily:false,
monthly:true,
yearly:true
},

url:"https://speedhome.com/"
},

{
title:"Luxury Apartment",
area:"Mont Kiara",
roomType:"2BR",
monthlyPrice:3400,
yearlyPrice:40800,
unitSize:900,
furniture:"Partially Furnished",

rentalCoverage:{
daily:false,
monthly:false,
yearly:true
},

url:"https://speedhome.com/"
},

{
title:"KL City View",
area:"KLCC",
roomType:"1BR",
monthlyPrice:2500,
yearlyPrice:30000,
unitSize:650,
furniture:"Unfurnished",

rentalCoverage:{
daily:true,
monthly:true,
yearly:true
},

url:"https://speedhome.com/"
}
]