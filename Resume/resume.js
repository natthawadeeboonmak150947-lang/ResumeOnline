document.getElementById('contactForm').addEventListener('submit', function(event) {
    event.preventDefault();

    let fname = document.getElementById('fname').value.trim();
    let lname = document.getElementById('lname').value.trim();
    let phone = document.getElementById('phone').value.trim();
    let email = document.getElementById('email').value.trim();

    let errors = [];
  
    if (fname === "") errors.push("Please enter your name");
    if (lname === "") errors.push("Please enter your lastname");
    if (phone === "") errors.push("Please enter your phone");
    if (email === "") errors.push("Please enter your email");

    if (fname === "" || lname === "" || phone === "" || email === "") {
        alert("Please complete all required fields");
    } else {
        alert("Data sent successfully!\nWe will get back to you, " + fname + ", as soon as possible.");
        document.getElementById('contactForm').reset();
    }
});


