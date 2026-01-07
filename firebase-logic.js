const firebaseConfig = {
  apiKey: "AIzaSyDtjCmtnb5fmq05XW68sqYGf655hso7VQ4",
  authDomain: "dm-realestate-f6f52.firebaseapp.com",
  projectId: "dm-realestate-f6f52",
  storageBucket: "dm-realestate-f6f52.firebasestorage.app",
  messagingSenderId: "566416785612",
  appId: "1:566416785612:web:8c5ce058d1829015254269"
};

// 1. Initialize Firebase
if (!firebase.apps.length) {
    firebase.initializeApp(firebaseConfig);
}
const auth = firebase.auth();
const db = firebase.firestore();

// 2. LOGIN LOGIC
const loginBtn = document.getElementById('loginBtn');
if (loginBtn) {
    loginBtn.onclick = () => {
        const email = document.getElementById('email').value;
        const pass = document.getElementById('password').value;
        const errDiv = document.getElementById('errorMsg');

        if (!email || !pass) {
            alert("Please enter both Email and Password.");
            return;
        }

        auth.signInWithEmailAndPassword(email, pass)
            .then(() => {
                const pageElem = document.getElementById("page");
                if(pageElem) pageElem.classList.add("fade-out");
                
                // FIXED: Ab ye home.html par jayega
                console.log("Login Success! Redirecting to home.html...");
                setTimeout(() => window.location.href = "home.html", 800);
            })
            .catch(err => {
                console.error("Login Error: ", err.message);
                if (errDiv) {
                    errDiv.innerText = "Invalid Credentials";
                    errDiv.style.opacity = 1;
                }
                const card = document.getElementById('loginCard');
                if(card) {
                    card.classList.add("shake");
                    setTimeout(() => card.classList.remove("shake"), 400);
                }
            });
    };
}

// 3. SIGNUP LOGIC
window.registerUser = function() {
    const email = document.getElementById('email').value;
    const pass = document.getElementById('password').value;

    if (!email || !pass) {
        alert("Please enter Email and Password to create an account.");
        return;
    }

    if (pass.length < 6) {
        alert("Password should be at least 6 characters long.");
        return;
    }

    auth.createUserWithEmailAndPassword(email, pass)
        .then(() => {
            alert("Account Created Successfully! Now you can Login.");
        })
        .catch(err => {
            alert("Error: " + err.message);
        });
};

// 4. WISHLIST LOGIC
window.toggleWishlist = function(propertyData) {
    const user = auth.currentUser;
    if (!user) {
        alert("Please login first!");
        return;
    }
    const wishRef = db.collection("users").doc(user.uid).collection("wishlist").doc(propertyData.id.toString());
    wishRef.get().then((doc) => {
        if (doc.exists) {
            wishRef.delete().then(() => alert("Removed from wishlist!"));
        } else {
            wishRef.set({
                ...propertyData,
                timestamp: firebase.firestore.FieldValue.serverTimestamp()
            }).then(() => alert("Saved to wishlist!"));
        }
    });
};