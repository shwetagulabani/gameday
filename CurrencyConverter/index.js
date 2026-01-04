// Real-time Currency Converter

// Fetch real-time exchange rates from an API (e.g., https://api.exchangerate-api.com).

// Allow users to convert amounts between two selected currencies.

// Display the converted amount dynamically.

// User Friendly UI is must

let countryOne=document.querySelector('#countryOne')
let countryTwo=document.querySelector('#countryTwo')

//getCountries()
start()

let btn=document.querySelector('#btn')
btn.addEventListener('click',convert)

function start()
{
    fetch('https://v6.exchangerate-api.com/v6//latest/USD')
    .then((response)=>response.json())
    .then((value)=>{
        console.log(value)
       
       getCountries(value.conversion_rates)
    })

    
}

function getCountries(countries)
{
    let x=``
    x+=`<option value=''>Choose country</option>`
            //console.log(i)
    for(let i in countries)
       {
             x+=`<option value='${i}'>${i}</option>`
            //console.log(i)
       }
       countryOne.innerHTML=x
       countryTwo.innerHTML=x
}




// function getValues(countries){
//     for (const value of Object.values(countries)) {
//     console.log(value);
// }
// }
let ip=document.querySelector('#ip')
let p=document.querySelector('#p')
let pp=document.querySelector('#pp')
function convert(){
    let val1=countryOne.value;
    let val2=countryTwo.value;
    console.log(val1,val2)
    fetch("https://v6.exchangerate-api.com/v6//pair/"+val1+"/"+val2)
    .then((response)=>response.json())
    .then((value)=>{
        console.log(value)

        let ans=ip.value*value.conversion_rate
        console.log(ans)
        p.textContent=ans
        pp.setAttribute('style','display:block')

    })
}

