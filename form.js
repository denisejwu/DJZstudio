const nameField = document.getElementById("name");
const nameError = document.getElementById("name-error");
const emailField = document.getElementById("email");
const emailError = document.getElementById("email-error");
const commentsField = document.getElementById("comments");
const commentsError = document.getElementById("comments-error");

const infoArea = document.getElementById("info-area");
const charCount = document.getElementById("char-count");
const warningAt = 50;


function getErrorMessage(field, fieldName) {
    if(field.validity.valueMissing) {
        return fieldName + ": This field is required. Please fill it in.";
    }

    if(field.validity.typeMismatch) {
        return fieldName + ": Include an @ and a domain, like name@example.com.";
    }

    if(field.validity.tooShort) {
        return fieldName + ": Please enter at least " + field.minLength + " characters.";
    }

    return "";
}

function checkField(field, fieldName, errorElement) {
    field.setCustomValidity("");
    const message = getErrorMessage(field, fieldName);
    field.setCustomValidity(message);
    errorElement.textContent = message;
    return message;
}

function setupField(field, fieldName, errorElement) {
    field.addEventListener("change", function() {
        checkField(field, fieldName, errorElement);
    });
    field.addEventListener("invalid", function() {
        checkField(field, fieldName, errorElement);
    });
    field.addEventListener("input", function() {
        if(errorElement.textContent !==  "") {
            checkField(field, fieldName, errorElement);
        }
    });
}
setupField(emailField, "Email", emailError);
setupField(nameField, "Name", nameError);
setupField(commentsField, "Comments", commentsError);


infoArea.hidden = false;

function updateCharCount(){
    const limit = commentsField.maxLength;
    const remaining = limit - commentsField.value.length;
    let message = "";
    let style = "";

    if(remaining === 0){
        message = "Comments: You've reached the " + limit + "-character limit.";
        style = "at-limit";
    } else if(remaining === 1){
        message = "Comments: Only " + remaining + " character left. You're close to the limit.";
        style = "warning";
    } else if(remaining <= warningAt){
        message = "Comments: Only " + remaining + " characters left. You're close to the limit.";
        style = "warning";
    } else{
        message = "Comments: " + remaining + " characters remaining.";
        style = "";
    }

    charCount.textContent = message;
    charCount.className = style;
}

commentsField.addEventListener("input", function(){
    updateCharCount();
});

updateCharCount();

// ---------- Sending the message ----------
// Netlify Forms takes the message (see the form tag in form-with-js.njk). Sending it here, instead of
// letting the page reload, means the visitor stays on the page and sees "Message sent!" right away.
const form = document.querySelector("form[name='contact']");
const sendButton = form.querySelector("button[type='submit']");
const sendStatus = document.getElementById("send-status");
const sent = document.getElementById("sent");

form.addEventListener("submit", async function(event){
    // The browser only gets here once every field is valid, so this message is ready to go
    event.preventDefault();
    sendButton.disabled = true;
    sendButton.textContent = "Sending…";
    sendStatus.textContent = "";

    try{
        const response = await fetch("/", {
            method: "POST",
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
            body: new URLSearchParams(new FormData(form)).toString()
        });
        if(!response.ok){
            throw new Error("The form service answered " + response.status);
        }

        document.getElementById("sent-name").textContent = nameField.value.trim();
        document.getElementById("sent-email").textContent = emailField.value.trim();
        form.reset();
        updateCharCount();
        form.hidden = true;
        sent.hidden = false;
        sent.focus();   // screen readers read the confirmation, and keyboard users land on it
    }catch(error){
        // Keep everything they typed, so they can try again
        sendStatus.textContent = "Your message didn't send. Check your connection and try again, or email me at dwumendez@ucsd.edu.";
    }finally{
        sendButton.disabled = false;
        sendButton.textContent = "Send message";
    }
});

document.getElementById("send-another").addEventListener("click", function(){
    sent.hidden = true;
    form.hidden = false;
    nameField.focus();
});



