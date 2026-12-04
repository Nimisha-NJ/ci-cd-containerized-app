const getMessage = require('./app');

test('should return the correct message', () => {
    expect(getMessage()).toBe(
        'Hello! CI/CD pipeline is successfully automated.'
    );
});