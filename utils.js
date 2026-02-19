/**
 * Multiplies any number of numeric arguments
 * @param  {...number} nums
 * @returns {number}
 */
export function multiply(...nums) {
  if (nums.length === 0) return 0;

  return nums.reduce((acc, val) => {
    if (typeof val !== "number") {
      throw new Error("All arguments must be numbers");
    }
    return acc * val;
  }, 1);
}
