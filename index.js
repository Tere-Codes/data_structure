// Problem 1

function sumOfDistinct(arr1, arr2) {
    let sum = 0;

    
// check elements in arr1
for (let i = 0; i < arr1.length; i++) {
    let found = false;

    for (let j = 0; j < arr2.length; j++){
        if (arr1[i] === arr2[j]) {
            found = true;
            break;
        }
    }

    if (!found) {
        sum += arr1[i];
    }
}

// check elements in arr2 
for (let i = 0; i < arr2.length; i++) {
    let found = false;

    for (let j = 0; j < arr1.length; j++) {
        if (arr2[i] === arr1[j]) {
            found = true;
            break;
        }
    }
}

if (!found) {
    sum += arr[i];
}

return sum;
}

let set1 = [3, 1, 7, 9];
let set2 = [2, 4, 1, 9, 3];

console.log (sumOfDistinct(set1, set2));





// PROBLEM 2

// Function to calculate dot product
function dot_product(v1, v2) {
    let ps = 0;

    for (let i = 0; i < v1.length; i++) {
        ps += v1[i] * v2[i];
    }

    return ps;
}

// Main algorithm to check n pairs of vectors
function checkVectors() {
    let vectors1 = [
        [1, 2, 3],
        [2, 3, 4]
    ];

    let  vectors2 = [
        [-2, 1, 0],
        [1, 0, -1]
    ];

    let n = vectors1.length;

    for (let i = 0; i < n; i++) {
        let result = dot_product(vectors1[i], vectors2[i]);

        console.log("Pair " + (i + 1) + ":");

        if (result === 0) {
            console.log("Orthogonal Vectors");
        } else {
            console.log ("Not Orthogonal vectors");
        }

        console.log("Dot product = " + result);
        console.log("--------------")
    }
}

checkVectors();
