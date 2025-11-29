
// const allowedUsers = [
//   { name: "ujjwal srivastava" },

//   { name: "kumar divyansh" },
//   { name: "kinjal srivastava" },
//   { name: "sunny raj" },

//   { name: "basundhara" },
//   { name: "niharika singh" },
//   { name: "swastika nigam" },

//   { name: "aanchal dwivedi" },
//   { name: "shreya tiwari" },
//   { name: "harshita singh" },
//   { name: "ashu chauhan" },

//   { name: "prince kumar singh" },
//   { name: "vivek singh" },

//   { name: "rohit maurya" },
//   { name: "adarsh chaurashiya" },
//   { name: "ayush bhandawaj" },
//   { name: "manish" },

//   { name: "neeraj prajapati" },
//   { name: "satyam mishra" },

//   { name: "abhay vishwakarma" },
//   { name: "ayushi" },

//   { name: "shubham yadav" },
//   { name: "jatin awasthi" },
//   { name: "karan arya" },

//   { name: "shreyansh yadav" },
//   { name: "vishwash tiwari" },
//   { name: "saurabh tiwari" },
//   { name: "ashish pal" },
//   { name: "meraj siddique" }
// ];

// Capitalize function
function capitalizeEachWord(str) {
  return str
      .split(' ')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join(' ');
}

function showMessage(message, type = 'error') {
    const existingMessage = document.querySelector('.message');
    if (existingMessage) existingMessage.remove();
    
    const messageElement = document.createElement('div');
    messageElement.className = `message ${type}`;
    messageElement.textContent = message;
    
    const formContainer = document.querySelector('.form-container');
    formContainer.parentNode.insertBefore(messageElement, formContainer.nextSibling);
    
    if (type === 'success') {
        setTimeout(() => messageElement.remove(), 5000);
    }
}

function validateInputs(name) {
    document.getElementById('nameInput').classList.remove('error');
    
    if (name === "") {
        showMessage("Please enter your name.");
        document.getElementById('nameInput').classList.add('error');
        return false;
    }
    return true;
}

function isUserAuthorized(name) {
    return allowedUsers.some(user => user.name === name.toLowerCase());
}

function generateCertificate() {
    const name = document.getElementById("nameInput").value.trim();

    if (!validateInputs(name)) return;

    if (!isUserAuthorized(name)) {
        showMessage("You are not authorized to generate the certificate. Please check your Name!");
        return;
    }

    const loadingMessage = document.getElementById('loadingMessage');
    const generateBtn = document.querySelector('.generate-btn');
    const canvas = document.getElementById('certificateCanvas');
    const downloadLink = document.getElementById('downloadLink');

    loadingMessage.style.display = 'block';
    generateBtn.disabled = true;
    generateBtn.textContent = 'Generating...';

    setTimeout(() => {
        const ctx = canvas.getContext("2d");
        const img = new Image();

        img.onload = function () {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

            ctx.font = "33px Cambria";
            ctx.fillStyle = "black";
            ctx.textAlign = "center";
            ctx.fillText(capitalizeEachWord(name), canvas.width / 2, 297);

            downloadLink.href = canvas.toDataURL("image/png");

            canvas.style.display = "block";
            downloadLink.style.display = "inline-block";

            loadingMessage.style.display = "none";
            generateBtn.disabled = false;
            generateBtn.textContent = "Generate Certificate";

            showMessage("Certificate generated successfully! You can now download it.", 'success');

            canvas.scrollIntoView({ behavior: 'smooth', block: 'center' });
        };

        img.onerror = function () {
            loadingMessage.style.display = "none";
            generateBtn.disabled = false;
            generateBtn.textContent = "Generate Certificate";
            showMessage("Error loading certificate template. Please try again.");
        };

        img.src = "assests/cert.jpg";

    }, 1000);
}

document.addEventListener('DOMContentLoaded', function() {
    const nameInput = document.getElementById('nameInput');

    nameInput.addEventListener('input', function() {
        this.classList.remove('error');
        const message = document.querySelector('.message');
        if (message) message.remove();
    });

    nameInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            generateCertificate();
        }
    });

    nameInput.focus();
});
