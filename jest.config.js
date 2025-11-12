export default {
    preset: 'ts-jest',
    testEnvironment: 'node',
    moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx'],
    transform: {
        '^.+\\.tsx?$': 'ts-jest',
    },
    testMatch: ['**/*.test.ts'],
    collectCoverageFrom: [
        '**/*.ts',
        '!**/*.test.ts',
        '!**/node_modules/**',
    ],
};
