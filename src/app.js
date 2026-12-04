function getMessage() {
    return "Hello! CI/CD pipeline is working.";
}

module.exports = getMessage;

if (require.main === module) {
    console.log(getMessage());
}
