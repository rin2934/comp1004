
async function addVehicle(){
    const rego = document.getElementById("rego").value;
    const make = document.getElementById("make").value;
    const model = document.getElementById("model").value;
    const colour = document.getElementById("colour").value;

    const message = document.getElementById("message-vehicle");

    if(!rego || !make || !model || !colour){
        message.textContent = "Error";
        return;
    }
    const{error} = await db
        .from("Vehicle")
        .insert([
            {VehicleID:rego, Make:make, Model:model, Colour:colour, OwnerID:ownerID}
        ]);

    if(error){
        message.textContent ="Error";
    }
    else{
        message.textContent ="Vehicle added successfully";
    }
}