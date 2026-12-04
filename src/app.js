function getMessage() {
    return "Hello! CI/CD pipeline is successfully automated.";
}

module.exports = getMessage;

if (require.main === module) {
    console.log(getMessage());
}