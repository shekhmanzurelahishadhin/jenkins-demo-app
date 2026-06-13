console.log('========================================');
console.log('Running Test Suite...');
console.log('========================================');

let passed = 0;
let failed = 0;

// Test 1: Math operations
function test1() {
    const result = 2 + 2;
    if (result === 4) {
        console.log('✓ Test 1 Passed: Basic math works');
        passed++;
    } else {
        console.log('✗ Test 1 Failed');
        failed++;
    }
}

// Test 2: String operations
function test2() {
    const greeting = 'Hello' + ' ' + 'World';
    if (greeting === 'Hello World') {
        console.log('✓ Test 2 Passed: String concatenation works');
        passed++;
    } else {
        console.log('✗ Test 2 Failed');
        failed++;
    }
}

// Test 3: Array operations
function test3() {
    const arr = [1, 2, 3];
    if (arr.length === 3 && arr[1] === 2) {
        console.log('✓ Test 3 Passed: Array operations work');
        passed++;
    } else {
        console.log('✗ Test 3 Failed');
        failed++;
    }
}

// Run all tests
test1();
test2();
test3();

console.log('========================================');
console.log(`Results: ${passed} passed, ${failed} failed`);
console.log('========================================');

if (failed > 0) {
    process.exit(1);
} else {
    console.log('All tests passed successfully!');
    process.exit(0);
}
