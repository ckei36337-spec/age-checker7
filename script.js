function checkAge() {

  let age = prompt("Please enter your age:");

  age = Number(age);

  
  if (!age || age <= 0) {
    document.getElementById("message").innerText =
      "Please enter a valid age!";
    return;
  }
  let message = "";

  if (age < 13) {
    message = "You are a child 👶";
  } else if (age >= 13 && age < 20) {
    message = "You are a teenager 😎";
  } else if (age >= 20 && age < 60) {
    message = "You are an adult 🧑";
  } else {
    message = "You are a senior 👴👵";
  }

  document.getElementById("message").innerText = message;

  console.log("User Age:", age, "Message:", message);
}