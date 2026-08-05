const token = "90933477|-31949245541088896|90904245";

const dbName = "SCHOOL-DB";
const relationName = "STUDENT-TABLE";


// HTML Elements

let rollNo = document.getElementById("rollNo");
let fullName = document.getElementById("fullName");
let studentClass = document.getElementById("class");
let birthDate = document.getElementById("birthDate");
let address = document.getElementById("address");
let enrollmentDate = document.getElementById("enrollmentDate");

let saveBtn = document.getElementById("saveBtn");
let updateBtn = document.getElementById("updateBtn");
let resetBtn = document.getElementById("resetBtn");




// Page Load

window.onload = function () {

    fullName.disabled = true;
    studentClass.disabled = true;
    birthDate.disabled = true;
    address.disabled = true;
    enrollmentDate.disabled = true;


    saveBtn.disabled = true;
    updateBtn.disabled = true;


    rollNo.disabled = false;

    resetBtn.disabled = false;

    rollNo.focus();

};




// GET DATA FROM JPDB

rollNo.addEventListener("change", function () {


    let roll = rollNo.value.trim();


    if(roll === "")
    {
        return;
    }



    let jsonObj = {

        "Roll-No": roll

    };



    let request = createGET_BY_KEYRequest(

        token,
        dbName,
        relationName,
        JSON.stringify(jsonObj)

    );



    console.log("Request:", request);



    $.ajax({

        url: "http://api.login2explore.com:5577/api/irl",

        type: "POST",

        data: request,


        success:function(response){


            console.log("JPDB Response:", response);



            let responseObj = JSON.parse(response);



            if(responseObj.status == 200)
            {


                let data = JSON.parse(responseObj.data);


                let record = data.record;



                console.log("Record:", record);



                // Fill Form Data

                fullName.value = record["Full-Name"];

                studentClass.value = record["Class"];

                birthDate.value = record["Birth-Date"];

                address.value = record["Address"];

                enrollmentDate.value = record["Enrollment-Date"];



                console.log("Full Name:", fullName.value);
                console.log("Class:", studentClass.value);
                console.log("Address:", address.value);



                // Disable Primary Key

                rollNo.disabled = true;



                // Enable Other Fields

                fullName.disabled = false;

                studentClass.disabled = false;

                birthDate.disabled = false;

                address.disabled = false;

                enrollmentDate.disabled = false;



                // Buttons

                saveBtn.disabled = true;

                updateBtn.disabled = false;



            }


            else
            {


                // New Roll No


                fullName.value = "";

                studentClass.value = "";

                birthDate.value = "";

                address.value = "";

                enrollmentDate.value = "";



                fullName.disabled = false;

                studentClass.disabled = false;

                birthDate.disabled = false;

                address.disabled = false;

                enrollmentDate.disabled = false;



                saveBtn.disabled = false;

                updateBtn.disabled = true;



                fullName.focus();


            }



        },


        error:function(error){


            console.log("JPDB Error:", error);

            alert("JPDB Connection Error");


        }


    });



});






// RESET BUTTON

resetBtn.addEventListener("click", function(){


    rollNo.value = "";

    fullName.value = "";

    studentClass.value = "";

    birthDate.value = "";

    address.value = "";

    enrollmentDate.value = "";



    rollNo.disabled = false;



    fullName.disabled = true;

    studentClass.disabled = true;

    birthDate.disabled = true;

    address.disabled = true;

    enrollmentDate.disabled = true;



    saveBtn.disabled = true;

    updateBtn.disabled = true;



    rollNo.focus();



});


// SAVE DATA

saveBtn.addEventListener("click", function(){

    if(!validateForm())
    {
        return;
    }


    let jsonObj = {

        "Roll-No": rollNo.value,

        "Full-Name": fullName.value,

        "Class": studentClass.value,

        "Birth-Date": birthDate.value,

        "Address": address.value,

        "Enrollment-Date": enrollmentDate.value

    };



    let request = createPUTRequest(

        token,

        JSON.stringify(jsonObj),

        dbName,

        relationName

    );



    console.log("Save Request:", request);



    $.ajax({

        url: "http://api.login2explore.com:5577/api/iml",

        type: "POST",

        data: request,


        success:function(response){


            console.log("Save Response:", response);


            alert("Student Saved Successfully");


            resetBtn.click();


        },


        error:function(error){

            console.log("Save Error:", error);

            alert("Save Failed");

        }


    });


});


// UPDATE DATA

updateBtn.addEventListener("click", function(){

       if(!validateForm())
    {
        return;
    }

    let jsonObj = {

        "Full-Name": fullName.value,
        "Class": studentClass.value,
        "Birth-Date": birthDate.value,
        "Address": address.value,
        "Enrollment-Date": enrollmentDate.value

    };


    let request = createUPDATERecordRequest(

        token,

        JSON.stringify(jsonObj),

        dbName,

        relationName,

        1

    );


    console.log("Update Request:", request);



    $.ajax({

        url: "http://api.login2explore.com:5577/api/iml",

        type: "POST",

        data: request,


        success:function(response){

            console.log("Update Response:", response);

            alert("Student Updated Successfully");

            resetBtn.click();

        },


        error:function(xhr){

            console.log("Update Status:", xhr.status);

            console.log("Update Response:", xhr.responseText);

            alert("Update Failed");

        }


    });


});


