const form = document.querySelector("form");

const flag1 = document.querySelector(".image1");
const flag2 = document.querySelector(".image2");

const select_country1 = document.querySelector(".f");
const select_country2 = document.querySelector(".g");

const swap = document.querySelector(".swap");
const button = document.querySelector(".btn");

const countryList = {
  USD: "US",
  INR: "IN",
  GBP: "GB",
  JPY: "JP",
  AUD: "AU",
  CAD: "CA",
  CNY: "CN",
  BRL: "BR",
  RUB: "RU",
  CHF: "CH",
  SGD: "SG",
  HKD: "HK",
  NZD: "NZ",
  SEK: "SE",
  DKK: "DK",
  PLN: "PL",
  ZAR: "ZA",
  AED: "AE",
  SAR: "SA",
  PKR: "PK",
  BDT: "BD",
  LKR: "LK",
  NPR: "NP",
  THB: "TH",
  MYR: "MY",
  IDR: "ID",
  PHP: "PH",
  KRW: "KR",
  VND: "VN",
  MXN: "MX",
  ARS: "AR",
  CLP: "CL",
  COP: "CO",
  EGP: "EG",
  NGN: "NG",
  KES: "KE",
  TRY: "TR",
  ILS: "IL",
  QAR: "QA",
  KWD: "KW",
  OMR: "OM",
  BHD: "BH",
  CZK: "CZ",
  HUF: "HU",
  RON: "RO",
  BGN: "BG",
  RSD: "RS",
  UAH: "UA",
  ISK: "IS"
};

let frm = "USD";//initial value
let to = "INR";//initial value


function populateDropdown(select, defaultCurrency) {//making drop down options
    for (let currency in countryList) {
        let option = document.createElement("option");

        option.value = countryList[currency];
        option.textContent = currency;

        if (currency === defaultCurrency) {
            option.selected = true;
        }

        select.appendChild(option);
    }
}

populateDropdown(select_country1, "USD");//to make it default value
populateDropdown(select_country2, "INR");//to make it default value



function updateCountry(select, img, textClass, isFrom) {

    let countryCode = select.value;

    img.src = `https://flagsapi.com/${countryCode}/flat/64.png`;

    let currency = Object.keys(countryList).find(
        key => countryList[key] === countryCode
    );

    document.querySelector(textClass).textContent = currency;

    if (isFrom){
        frm = currency;
    }
    else{
        to = currency;
    }
}

updateCountry(select_country1, flag1, ".frmcntry", true);
updateCountry(select_country2, flag2, ".tocntry", false);

select_country1.addEventListener("change", ()=>{
    updateCountry(select_country1, flag1, ".frmcntry", true)
});

select_country2.addEventListener("change", ()=>{
    updateCountry(select_country2, flag2, ".tocntry", false)
});


form.addEventListener("submit", (e)=>{
e.preventDefault();//stopping the form from reloading page
} );



swap.addEventListener("click", () => {


    // Swap selected options
    let temp = select_country1.selectedIndex;
    select_country1.selectedIndex = select_country2.selectedIndex;
    select_country2.selectedIndex = temp;

    frm = select_country2.options[select_country1.selectedIndex].text;//latest from country afterswapping
    to = select_country1.options[select_country2.selectedIndex].text;//latest to country afterswapping

    document.querySelector(".frmcntry").textContent = frm;
    document.querySelector(".tocntry").textContent = to;

    //flag swapping
    updateCountry(select_country1, flag1, ".frmcntry", true)
    updateCountry(select_country2, flag2, ".tocntry", false)
    
     //so that we have to click the button again
    document.querySelector(".fnlmsg").style.display = "none";

});


button.addEventListener("click", async()=>{//async function

    // Always read the current dropdown values
    frm = select_country1.options[select_country1.selectedIndex].text;//currrent select value
    to = select_country2.options[select_country2.selectedIndex].text;//currrent select value

    if (frm === to) {
        alert("Please select two different currencies.");
        return;
    }

    try {
        const response = await fetch(//api call
            `https://v6.exchangerate-api.com/v6/ebd9e730bbede476836dc5b1/pair/${frm}/${to}`
        );

        

        const data = await response.json();
        // console.log(frm)
        // console.log(to)
        // console.log(data);
        document.querySelector(".value").textContent = data.conversion_rate;
        document.querySelector(".fnlmsg").style.display = "initial";

    } catch (err) {
        console.log(err);
        alert("Failed to fetch exchange rate.");
    }
});