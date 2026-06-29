function getPlainText() {
  const name = document.getElementById("fullName").value.trim();
  const year = document.getElementById("yearLevel").value.trim();
  const course = document.getElementById("course").value.trim();
  const key = parseInt(document.getElementById("key").value);

  if (!name || !year || !course || isNaN(key)) {
    showError("All fields are required.");
    return null;
  }

  if (key < 1 || key > 25) {
    showError("Key must be between 1 and 25.");
    return null;
  }

  clearError();

  return {
    text: `${name.toUpperCase()} | ${year} | ${course.toUpperCase()}`,
    key: key
  };
}

function caesarCipher(text, key, encrypt) {
  let result = "";

  for (let char of text) {
    if (char >= "A" && char <= "Z") {
      let x = char.charCodeAt(0) - 65;
      let shifted = encrypt
        ? (x + key) % 26
        : (x - key + 26) % 26;
      result += String.fromCharCode(shifted + 65);
    } else {
      result += char;
    }
  }
  return result;
}

function encryptText() {
  const data = getPlainText();
  if (!data) return;

  document.getElementById("plainText").textContent = data.text;
  document.getElementById("resultText").textContent =
    caesarCipher(data.text, data.key, true);
}

function decryptText() {
  const data = getPlainText();
  if (!data) return;

  document.getElementById("plainText").textContent = data.text;
  document.getElementById("resultText").textContent =
    caesarCipher(data.text, data.key, false);
}

function showError(msg) {
  document.getElementById("errorMsg").textContent = msg;
}

function clearError() {
  document.getElementById("errorMsg").textContent = "";
}