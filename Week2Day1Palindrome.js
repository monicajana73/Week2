function isPalindrome(str) {
    let chars = str.split("");
    let rev = "";

    for (let i = chars.length - 1; i >= 0; i--) {
        rev += chars[i];
    }

    if (str === rev) {
        return true;
    } else {
        return false;
    }
}

console.log(isPalindrome("madam"));
console.log(isPalindrome("hello"));
console.log(isPalindrome("racecar"));