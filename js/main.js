//show all countries
(async function getAPI() {
    try {
        let api = await fetch("../data.json");
        if (!api.ok) throw new Error("Failed to fetch data");
        let finalResult = await api.json();
        console.log(finalResult);

        var alldata = "";
        finalResult.forEach((element) => {
            var data = `  
                <div class="col-md-3 text-center mb-4 complete  rounded">
                    <div class="text-center p-2 inner" data-name="${element.name}">
                        <img src="${element.flags.svg}" class="img-fluid w-100">
                        <h4>${element.name}</h4>
                        <p>Population: ${element.population}</p>
                        <p>Region: ${element.region}</p>
                        <p>Capital: ${element.capital}</p>
                    </div>
                </div>`;
            alldata += data;
        });
        document.querySelector(".test").innerHTML = alldata;

        document.querySelectorAll(".inner").forEach((element) => {
            element.addEventListener("click", function() {
                window.location.href = `one.html?name=${encodeURIComponent(element.dataset.name)}`;
            });
        });
    } catch (error) {
        console.error("Error:", error);
    }
})();



//dark mood
document.querySelector(".nour").addEventListener("click", function() {
    if (document.querySelector(".nour i").classList.contains("fa-moon")) {
        document.querySelector(".nour i").classList.replace("fa-moon", "fa-sun");
        document.querySelector(".navbar").classList.add("in");
        document.querySelector("#search").classList.add("in");
        document.querySelector("#region-filter").classList.add("in");
        document.body.classList.add("back");
        document.body.classList.add("text-white");
        document.querySelectorAll(".complete").forEach(element=>{
            element.classList.add("in");
           

        });
    
       
    }
    else {
        document.querySelector(".nour i").classList.replace("fa-sun", "fa-moon");
         document.querySelector(".navbar").classList.remove("in");
                document.querySelector("#search").classList.remove("in");
        document.querySelector("#region-filter").classList.remove("in");
         document.body.classList.remove("back");
        document.body.classList.remove("text-white");
         document.querySelectorAll(".complete").forEach(element=>{
            element.classList.remove("in");
           

        });
      
    }});
    
//search for a country
    document.querySelector("#search").addEventListener("input", function() {
        let searchTerm = this.value.toLowerCase();  
        var temp=true;
        document.querySelectorAll(".inner").forEach((element) => {
            let countryName = element.dataset.name.toLowerCase();
            if (countryName.includes(searchTerm)) {
                element.parentElement.style.display = "block";
               
                
            } else {
                element.parentElement.style.display = "none";
            }
        });
    });


    //filter by region
    document.querySelector("#region-filter").addEventListener("change", function() {
        let selectedRegion = this.value;
        document.querySelectorAll(".inner").forEach((element) => {
            let countryRegion = element.querySelector("p:nth-of-type(2)").textContent.split(": ")[1];
            if (selectedRegion === "" || countryRegion === selectedRegion) {
                element.parentElement.style.display = "block";
            }
            else {
                element.parentElement.style.display = "none";
            }
        });
    });