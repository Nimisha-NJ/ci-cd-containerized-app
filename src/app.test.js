
const getMessage = require('./app');

test('should return the correct message', () => {
    expect(getMessage()).toBe(
    'Hello! This is an incorrect message.'
);
});
