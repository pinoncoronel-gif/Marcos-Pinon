/**
 * Pool - A community resource pool for Faith-Track-Community
 * Manages a collection of members or resources in the community pool.
 */

class Pool {
  constructor() {
    this._members = new Set();
  }

  /**
   * Add a member to the pool.
   * @param {string} member - The member to add.
   * @returns {boolean} True if added successfully, false if already exists.
   */
  add(member) {
    if (this._members.has(member)) {
      return false;
    }
    this._members.add(member);
    return true;
  }

  /**
   * Remove a member from the pool.
   * @param {string} member - The member to remove.
   * @returns {boolean} True if removed successfully, false if not found.
   */
  remove(member) {
    return this._members.delete(member);
  }

  /**
   * Check if a member is in the pool.
   * @param {string} member - The member to check.
   * @returns {boolean} True if the member is in the pool.
   */
  has(member) {
    return this._members.has(member);
  }

  /**
   * Get the list of all members in the pool.
   * @returns {string[]} Array of members.
   */
  getAll() {
    return [...this._members];
  }

  /**
   * Get the number of members in the pool.
   * @returns {number} The pool size.
   */
  size() {
    return this._members.size;
  }

  /**
   * Clear all members from the pool.
   */
  clear() {
    this._members.clear();
  }
}

module.exports = Pool;
