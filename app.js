const loginbtn = document.getElementById('login');
const createAccBtn = document.getElementById('create-account');

if (createAccBtn) {
    createAccBtn.addEventListener('click', function () {

        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const num = document.getElementById('num').value;
        const pass = document.getElementById('pass').value;

        if (!name || !email || !num || !pass) {
            alert("Please fill all fields");
            return;
        }

        const users = JSON.parse(localStorage.getItem('registeredUsers')) || [];

        const userExits = users.some(user => user.email === email);

        if (userExits) {
            alert("You already have an account");
            return;
        }

        const newUser = {
            name: name,
            email: email,
            number: num,
            password: pass,
        }

        users.push(newUser);

        localStorage.setItem('registeredUsers', JSON.stringify(users));

        alert("Account Created Successfully!");
        window.location.href = "index.html";
    })
}



if (loginbtn) {
    loginbtn.addEventListener('click', function () {
        const emailInput = document.getElementById('email').value;
        const passInput = document.getElementById('pass').value;

        const users = JSON.parse(localStorage.getItem('registeredUsers')) || [];

        const userFound = users.find(user => user.email === emailInput && user.password === passInput);

        if (userFound) {
            alert(`Welcome Back ${userFound.name}!`);
            window.location.href = "home.html";
        }
        else {
            alert("Account not found! Please create an account first.");
            window.location.href = "create page.html";
        }
    })
}



