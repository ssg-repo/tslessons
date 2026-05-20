function throwError(message) {
    console.error('System is throwing an error ' + message);
}
function sqrtValue(val) {
    if (val < 0) {
        throwError("cannot claculate sqrt of a -ve number");
    }
}
function sqrtValueWithTry(val) {
    try {
        if (val < 0) {
            throw new Error("cannot claculate sqrt of a -ve number");
        }
        else {
            console.log('square root of ' + val + ' is ' + Math.sqrt(val));
        }
    }
    catch (error) {
        console.error('Error is ' + error.message);
    }
}
sqrtValue(-1);
sqrtValueWithTry(2);
