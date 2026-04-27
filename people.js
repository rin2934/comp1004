
async function searchPeople(event){
    event.preventDefault();
    const name = document.getElementById("name").value;
    const license = document.getElementById("license").value;

    const message = document.getElementById("message");
    const results = document.getElementById("results");

    if(!results){
        console.error("Results div not found");
        return;
    }

    results.innerHTML = "";

    if((name === "" && license === "") || (name !== "" && license !== "" )){
        message.textContent = "Error";
        return;
    }

    let query;

    if (name !== ""){
        query = db
            .from("Person")
            .select("*")
            .ilike("Name",`%${name}%`);
    } else{
        query = db
            .from("Person")
            .select("*")
            .ilike("LicenseNumber",`%${license}%`);
    }

    const {data, error} = await query;

    if(error){
        message.textContent = "Error";
        return;
    }

    if(data.length === 0){
        message.textContent= "No result found";
        return;
    }
    message.textContent = "Search successful";

    data.forEach(person =>{
        const div = document.createElement("div");
        div.textContent = `${person.Name} - ${person.LicenseNumber}`;
        results.appendChild(div)
    });
}