import { firebaseConfig } from "./config.js";
//lấy thư viện ở trên data base
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.1.0/firebase-app.js";
import { getDatabase, set, ref } from "https://www.gstatic.com/firebasejs/10.1.0/firebase-database.js";
import { getAuth, createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.1.0/firebase-auth.js";

const app = initializeApp(firebaseConfig)
const database = getDatabase(app)
const auth = getAuth()

//sign up


submit.addEventListener('click', e => {
    e.preventDefault()
    var email = document.getElementById
        ("email").value
    var password = document.getElementById
        ("password").value
    createUserWithEmailAndPassword(auth, email, password)

        .then((userCredential) => {
            
            // Signed in 
            const user = userCredential.user;

            set(ref(database, 'users/' + user.uid), {
                email: email,
                password: password
            });

            console.log(userCredential);

            alert('Sign Up Success');
            window.location.href = "";
            // ...
        })
        .catch((error) => {
            const errorMessage = error.message;
            alert(errorMessage);
            // ..
        });
})
document.getElementById("signin").addEventListener("click", function() {
    window.location.href = "";
});


