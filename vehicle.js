
async function searchVehicle(event){
    event.preventDefault();
    const rego = document.getElementById("rego").value.trim();
    const message = document.getElementById("message");
    const results = document.getElementById("results");

    if(!results){
        console.error("Results div not found");
        return;
    }


    results.innerHTML = "";

    if(rego === "") {
        message.textContent = "Error";
        return;
    }

    

    const {data, error} = await db
            .from("Vehicle")
            .select("*, Person(*)")
            .ilike("VehicleID",`%${rego}%`);
   

    if(error){
        message.textContent = "Error";
        return;
    }

    if(data.length === 0){
        message.textContent= "No result found";
        return;
    }
    message.textContent = "Search successful";

    data.forEach(Vehicle => {
        const div = document.createElement("div");
        const owner = Vehicle.Person ? Vehicle.Person.Name : "Unknown owner";
        const license = Vehicle.Person ? Vehicle.Person.LicenseNumber : "Unknown";

        div.textContent = `${Vehicle.VehicleID} - ${Vehicle.Make} ${Vehicle.Model} 
            ${Vehicle.Colour} - Owner: ${owner} (${license})`;

        results.appendChild(div);
    });

}