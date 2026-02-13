import supabase from "./supabase.js";

const signInBtn = document.getElementById("signIn");
const signUpBtn = document.getElementById("signUp");
const container = document.querySelector(".container");

signUpBtn.addEventListener("click", () => {
    container.classList.add("right-panel-active");
});
signInBtn.addEventListener("click", () => {
    container.classList.remove("right-panel-active");
});

async function signup(event) {
    event.preventDefault();

    var name = document.getElementById("signupName").value;
    var email = document.getElementById("signupEmail").value;
    var password = document.getElementById("signupPassword").value;
    var cpassword = document.getElementById("confirmsignupPassword").value;

    var dataObj = {   
        name: name,
        email: email,
        password: password,
        cpassword: cpassword
    };

    if (!name) {
        Swal.fire("Name is required!");
    }
    else if (password !== cpassword) {
        Swal.fire("Use identical password");
    }
    else {
        const { data, error } = await supabase.auth.signUp({
            email: email,
            password: password
        });

        if (data) console.log(data);

        if (error) {
            Swal.fire(error.message);
        }
        else {
            Swal.fire(name + " Registered Successfully!");
        }
    }
}

async function signin(event) {
    event.preventDefault();

    var email = document.getElementById("loginEmail").value;
    var password = document.getElementById("loginPassword").value;

    const { data, error } = await supabase.auth.signInWithPassword({
        email: email,
        password: password,
    });

    if (data) console.log(data);

    if (error) {
        console.log(error);
        Swal.fire(error.message);
    }
    else {
        Swal.fire("Login Successful");
    }
}

function logout() {
    Swal.fire("Logged out!");
    window.location.href = "/";
}

supabase.auth.onAuthStateChange((event, session) => {
    console.log(event, session);

    if (event === 'INITIAL_SESSION') {
        Swal.fire("Welcome to my website, Please login or signup to continue");
    } 
    else if (event === 'SIGNED_IN') {
        Swal.fire("Login Successful");
    }
});

window.signup = signup;
window.signin = signin;
window.logout = logout;
