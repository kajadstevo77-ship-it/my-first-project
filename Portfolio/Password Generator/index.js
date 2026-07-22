function generatePassword() {
    const PasswordLength = 0;
    const characterSet = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let password = '';


for (let i = 0; i < PasswordLength; i++) {
    const randomIndex = Math.floor(Math.random() * characterSet.length);
    password += characterSet.charAt(randomIndex);
};

document.getElementById('password').value = password;
};

function Reset() {
    document.getElementById('password').value = null;
};

function generateSpecialCharacter() {
    const PasswordLength = 8;
    const characterSet = '!@#$%^&*()_+~`|}{]:;?><,./-=0123456789';
    let password = '';

    for (let i = 0; i < PasswordLength; i++) {
        const randomIndex = Math.floor(Math.random() * characterSet.length);
        password += characterSet.charAt(randomIndex);
    };

    document.getElementById('password').value = password;

}

function Uppercase() {
    
}