//your JS code here. If required.
const username = document.getElementById("username");
    const password = document.getElementById("password");
    const checkbox = document.getElementById("checkbox");
    const submitBtn = document.getElementById("submit");
    const existingBtn = document.getElementById("existing");

    existingBtn.style.display = "none";

    if (localStorage.getItem("username")) {
        existingBtn.style.display = "block";
    }

    submitBtn.addEventListener("click", function (e) {
        e.preventDefault();
        alert("Logged in as " + username.value);

        if (checkbox.checked) {
            localStorage.setItem("username", username.value);
            localStorage.setItem("password", password.value);
            existingBtn.style.display = "block";
        } else {
            localStorage.removeItem("username");
            localStorage.removeItem("password");
            existingBtn.style.display = "none";
        }
    });

    existingBtn.addEventListener("click", function () {
        alert("Logged in as " + localStorage.getItem("username"));
    });
