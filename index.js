const connToken = "90934898|-31949257571121873|90959742";
const dbName = "SCHOOL-DB";
const relName = "STUDENT-TABLE";

function resetForm() {
    $("#roll").val("");
    $("#name").val("");
    $("#class").val("");
    $("#bdate").val("");
    $("#addr").val("");
    $("#edate").val("");

    $("#roll").prop("disabled", false);
    $("#name, #class, #bdate, #addr, #edate").prop("disabled", true);

    $("#saveBtn, #updateBtn, #resetBtn").prop("disabled", true);

    $("#roll").focus();
}

function checkRoll() {
    let roll = $("#roll").val();
    if (roll === "") return;

    let keyObj = { "Roll-No": parseInt(roll) };
    let getReq = createGET_BY_KEYRequest(connToken, dbName, relName, JSON.stringify(keyObj));

    jQuery.ajaxSetup({ async: false });
    let res = executeCommand(getReq, "/api/irl");

    if (res.status === 400) {
        enableInsert();
    } else if (res.status === 200) {
        let data = JSON.parse(res.data).record;
        fillForm(data);
        enableUpdate();
    }
}

function enableInsert() {
    $("#name, #class, #bdate, #addr, #edate").prop("disabled", false);
    $("#saveBtn, #resetBtn").prop("disabled", false);
    $("#name").focus();
}

function enableUpdate() {
    $("#roll").prop("disabled", true);
    $("#name, #class, #bdate, #addr, #edate").prop("disabled", false);
    $("#updateBtn, #resetBtn").prop("disabled", false);
    $("#name").focus();
}

function fillForm(data) {
    $("#name").val(data["Full-Name"]);
    $("#class").val(data["Class"]);
    $("#bdate").val(data["Birth-Date"]);
    $("#addr").val(data["Address"]);
    $("#edate").val(data["Enrollment-Date"]);
}

function validateData() {
    if ($("#name").val() === "" ||
        $("#class").val() === "" ||
        $("#bdate").val() === "" ||
        $("#addr").val() === "" ||
        $("#edate").val() === "") {
        alert("All fields are required!");
        return false;
    }
    return true;
}

function saveData() {
    if (!validateData()) return;

    let jsonObj = {
        "Roll-No": parseInt($("#roll").val()),
        "Full-Name": $("#name").val(),
        "Class": $("#class").val(),
        "Birth-Date": $("#bdate").val(),
        "Address": $("#addr").val(),
        "Enrollment-Date": $("#edate").val()
    };

    let putReq = createPUTRequest(connToken, JSON.stringify(jsonObj), dbName, relName);

    jQuery.ajaxSetup({ async: false });
    executeCommand(putReq, "/api/iml");

    alert("Record Saved!");
    resetForm();
}

function changeData() {
    $("#updateBtn").prop("disabled", true);

    if (!validateData()) return;

    let roll = $("#roll").val();
    let jsonObj = {
        "Full-Name": $("#name").val(),
        "Class": $("#class").val(),
        "Birth-Date": $("#bdate").val(),
        "Address": $("#addr").val(),
        "Enrollment-Date": $("#edate").val()
    };

    let updateReq = createUPDATERecordRequest(
        connToken,
        JSON.stringify(jsonObj),
        dbName,
        relName,
        roll
    );

    jQuery.ajaxSetup({ async: false });
    executeCommand(updateReq, "/api/iml");

    alert("Record Updated!");
    resetForm();
}


function nextField(event, nextFieldId) {
    if (event.key === "Enter") {
        event.preventDefault();
        document.getElementById(nextFieldId).focus();
    }
}
