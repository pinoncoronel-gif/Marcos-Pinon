const Pool = require('./pool');

// Basic tests for Pool class

function assert(condition, message) {
  if (!condition) {
    throw new Error(`FAIL: ${message}`);
  }
  console.log(`PASS: ${message}`);
}

const pool = new Pool();

// Test initial state
assert(pool.size() === 0, 'Pool starts empty');
assert(pool.getAll().length === 0, 'getAll returns empty array initially');

// Test add
assert(pool.add('Alice') === true, 'add returns true for new member');
assert(pool.size() === 1, 'Pool size is 1 after adding one member');
assert(pool.has('Alice') === true, 'has returns true for added member');

// Test duplicate add
assert(pool.add('Alice') === false, 'add returns false for duplicate member');
assert(pool.size() === 1, 'Pool size unchanged after duplicate add');

// Test multiple members
pool.add('Bob');
pool.add('Carol');
assert(pool.size() === 3, 'Pool size is 3 after adding 3 members');

// Test getAll
const all = pool.getAll();
assert(all.includes('Alice') && all.includes('Bob') && all.includes('Carol'), 'getAll returns all members');

// Test remove
assert(pool.remove('Bob') === true, 'remove returns true for existing member');
assert(pool.size() === 2, 'Pool size is 2 after removing one member');
assert(pool.has('Bob') === false, 'has returns false for removed member');

// Test remove non-existent
assert(pool.remove('Dave') === false, 'remove returns false for non-existent member');

// Test clear
pool.clear();
assert(pool.size() === 0, 'Pool is empty after clear');

console.log('\nAll tests passed!');
