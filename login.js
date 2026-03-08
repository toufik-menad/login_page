function getUserData() {

    const form = document.getElementById("signupForm");

    form.addEventListener("submit", function (event) {

        event.preventDefault();

        const formData = new FormData(form);

        const data = Object.fromEntries(formData.entries());

        const json = JSON.stringify(data);

        console.log(json);
    });
}