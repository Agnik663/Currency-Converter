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

let frm = "USD";
let to = "INR";


function populateDropdown(select, defaultCurrency) {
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

populateDropdown(select_country1, "USD");
populateDropdown(select_country2, "INR");



function updateCountry(select, img, textClass, isFrom) {

    let countryCode = select.value;

    img.src = `https://flagsapi.com/${countryCode}/flat/64.png`;

    let currency = Object.keys(countryList).find(
        key => countryList[key] === countryCode
    );

    document.querySelector(textClass).textContent = currency;

    if (isFrom)
        frm = currency;
    else
        to = currency;
}

updateCountry(select_country1, flag1, ".frmcntry", true);
updateCountry(select_country2, flag2, ".tocntry", false);

select_country1.addEventListener("change", () =>
    updateCountry(select_country1, flag1, ".frmcntry", true)
);

select_country2.addEventListener("change", () =>
    updateCountry(select_country2, flag2, ".tocntry", false)
);


form.addEventListener("submit", e => e.preventDefault());



swap.addEventListener("click", () => {

    // Swap selected options
    let temp = select_country1.selectedIndex;
    select_country1.selectedIndex = select_country2.selectedIndex;
    select_country2.selectedIndex = temp;

    // Trigger the change events so frm and to are updated
    select_country1.dispatchEvent(new Event("change"));
    select_country2.dispatchEvent(new Event("change"));

});


button.addEventListener("click", async () => {

    // Always read the current dropdown values
    frm = select_country1.options[select_country1.selectedIndex].text;
    to = select_country2.options[select_country2.selectedIndex].text;

    if (frm === to) {
        alert("Please select two different currencies.");
        return;
    }

    try {
        const response = await fetch(
            `https://api.frankfurter.dev/v1/latest?from=${frm}&to=${to}`
        );

        if (!response.ok) {
            throw new Error("API Error");
        }

        const data = await response.json();

        document.querySelector(".value").textContent = data.rates[to];
        document.querySelector(".fnlmsg").style.display = "block";

    } catch (err) {
        console.log(err);
        alert("Failed to fetch exchange rate.");
    }
});