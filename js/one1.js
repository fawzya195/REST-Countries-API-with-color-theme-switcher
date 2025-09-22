console.log(window.location.href);
let params = new URLSearchParams(window.location.search);
let countryname = params.get("name");
console.log(countryname);
document.title = countryname;


(async function getAPI() {
    try {
        var api = await fetch("../data.json");
        if (!api.ok) throw new Error("Failed to fetch data");
        var finalResult = await api.json();

        let data = ""; // يتم بناء النص هنا
        finalResult.forEach((element) => {
            if (element.name === countryname) {
                console.log(element);
                data = `
                   
                            <div class="col-sm-6 mt-5">
                                <img src="${element.flags.svg}" class="img-fluid w-100" alt="${element.name} flag">
                            </div>
                            <div class="col-sm-6">
                            <h1 class="mt-5">${element.name}</h1>
                            <br>
                            <div class="d-flex justify-content-between d-flex-wrap coustom-flex p-3 rounded align-items-start align-content-center">
                            <div class="first">
                            <p><strong>Native Name:</strong> ${element.nativeName || element.name}</p>
                            <p><strong>Population:</strong> ${element.population.toLocaleString()}</p>
                            <p><strong>Region:</strong> ${element.region}</p>
                            <p><strong>Sub Region:</strong> ${element.subregion}</p>
                            <p><strong>Capital:</strong> ${element.capital}</p>
                            </div>
                               <div>
                               <p><strong>Top Level Domain:</strong> ${element.topLevelDomain ? element.topLevelDomain[0] : 'N/A'}</p>
                               <p><strong>Currencies:</strong> ${element.currencies ? element.currencies.map(c => c.name).join(", ") : 'N/A'}</p>
                               <p><strong>Languages:</strong> ${element.languages ? element.languages.map(l => l.name).join(", ") : 'N/A'}</p>
                              
                               </div>
                            </div>
                            <div class="border-countries mt-5">
                                <span><strong>Border Countries:</strong></span>
                                ${element.borders ? element.borders.map(border => `<span class="mx-3">${border}</span>`).join(" ") : 'None'}
                            </div>
                            </div>
                     
                `;
            }
        });

        // تعيين المحتوى في DOM بعد الانتهاء من البناء
        if (data) {
            document.querySelector(".test").innerHTML = data;
        } else {
            document.querySelector(".test").innerHTML = "<h1>Country not found</h1>";
        }
    } catch (error) {
        console.error("Error:", error);
        document.querySelector(".test").innerHTML = "<h1>Error loading data</h1>";
    }
})();


//dark mood
document.querySelector(".nour").addEventListener("click", function() {
    if (document.querySelector(".nour i").classList.contains("fa-moon")) {
        document.querySelector(".nour i").classList.replace("fa-moon", "fa-sun");
        document.querySelector("#back").style.backgroundColor="#3c4650a2";
        document.querySelector("#back").style.color="#ffffffff";
        document.querySelector("#back").style.borderColor="#ffffffff";
        document.body.classList.add("text-white");
        document.body.classList.add("bg-dark");
       


       
    }
    else {
        document.querySelector(".nour i").classList.replace("fa-sun", "fa-moon");
         document.querySelector(".navbar").classList.remove("in");                
        document.body.classList.remove("text-white");
         document.body.classList.remove("bg-dark");
               
    }});
    
     document.querySelector("#back").addEventListener("click",function(){
       window.location.href= "../index.html" ;
 })
