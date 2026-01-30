const STATUS_ERROR = -1;
const STATUS_SUCCESS = 0;

var display_elm;
function display(msg) {
    if (!display_elm) {
        display_elm = document.querySelector("#display");
        if (!display_elm)
            return;
    }
    display_elm.innerHTML = msg;
}

function initialize() {
    const url_parameter = window.location.search.substring(1);

    let decoded_parameter;
    try {
        decoded_parameter = atob(url_parameter);
    } catch (error) {
        return STATUS_ERROR;
    }

    fetch(decoded_parameter).then(res => res.json()).then(data => console.log(data));

    display(decoded_parameter);
    
    return STATUS_SUCCESS;
}

function main() {
    let init_status = initialize();
    if (init_status != STATUS_SUCCESS) {
        display("Error: " + init_status);
    }
}
window.onload = main;
