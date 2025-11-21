# Coding Assignment Feedback

## Checklist

- [x] Clear and consistent variable, function, and class names
- [x] Code passes automated tests (6/7 - 86%)
- [x] Functions and modules are modular and reusable
- [x] Code readability and comments are sufficient

## Overview Takeaways

Excellent work overall! The inheritance hierarchy is correctly implemented for Quadrilateral, Rectangle, and Square. The `super()` calls are used correctly, and the inheritance relationships are properly established. There's just one small typo in the Square class that's preventing the final test from passing: `getDiagnonal()` should be `getDiagonal()`. Once this is fixed, all tests should pass.

---

## Test Results Summary

**Test Score:** 6/7 (86%)  
**Status:** ✅ **PASSING** (Above 75% threshold)

**Passing Tests:** 6  
**Failing Tests:** 1

**Breakdown:**
- Quadrilateral: 1/1 passing ✅
- Rectangle: 3/3 passing ✅
- Square: 2/3 passing (1 test failing due to typo in method name)

---

## Detailed Feedback 
---

### Square Class

**Location:** Lines 26-33 in `src/from-scratch.js`

**Strengths:**
- ✅ Correctly extends Rectangle
- ✅ Properly uses `super()` to call parent constructor
- ✅ Correctly passes side twice to create square
- ⚠️ **Typo in method name**: `getDiagnonal()` should be `getDiagonal()`

**Specific Feedback:**
> **Lines 26-29**: Excellent! The Square class correctly extends Rectangle and uses `super(side, side)` to pass the side length twice (since a square has all equal sides).
>
> **Line 30**: There's a typo in the method name. The method is named `getDiagnonal()` but should be `getDiagonal()` (missing the 'a' in "Diagonal").
>
> **Line 31**: The calculation is correct! The diagonal of a square is `side * √2`, which you've correctly implemented as `Math.sqrt(2) * this.side1`.

**Action Items:**
1. **Fix the typo on line 30**: Change `getDiagnonal()` to `getDiagonal()`
   ```javascript
   getDiagonal() {
     return Math.sqrt(2) * this.side1;
   }
   ```

**Note**: The Square class correctly inherits `getPerimeter()` and `getArea()` from Rectangle, so those methods don't need to be redefined. The only method Square needs to add is `getDiagonal()`, which you've implemented correctly - just needs the name fixed!

---

### Person Class (Design Challenge)

**Areas for Improvement:**
> **Lines 69-74**: The `addFriend()` method has two issues:
> 1. **Logic Issue (Line 70-71)**: The condition `if (!(otherPerson instanceof Person))` seems inverted. If you want to add a friend, you probably want to check `if (otherPerson instanceof Person)` (without the `!`). Currently, it only adds the friend if `otherPerson` is NOT a Person instance, which seems backwards.
> 2. **Syntax Error (Line 73)**: The return statement has a syntax error. It looks like you're trying to use template literals but there's an issue with the string concatenation. The line appears to be:
>    ```javascript
>    return `${this.name}, age ${this.age}, mood: ${this.mood}, ${this.hobbies.join}(", ") || "none").`;
>    ```
>    This has several issues:
>    - `this.hobbies.join` should be `this.hobbies.join(", ")` (needs parentheses to call the method)
>    - The template literal is not properly closed
>    - Consider what you actually want to return here
>
> **Lines 77-82**: The static methods `list()` and `find()` are correctly implemented and work as expected.
---

## Action Items for Revision

### Priority 1: Fix Square Class (Required for 100% Test Passing)

1. **Fix method name typo** (line 30):
   - Change `getDiagnonal()` to `getDiagonal()`
   - This is the only issue preventing 100% test passing

### Priority 2: Fix Person Class (Optional - Design Challenge)

1. **Fix `addFriend()` method**:
   - Review the logic on line 70-71 (consider if the condition should be inverted)
   - Fix the syntax error in the return statement on line 73
   - Ensure the method returns a meaningful message

2. **Review `celebrateBirthday()` return message**:
   - Line 60 says "Energy up" but energy actually decreases
   - Consider updating the message to match the behavior


