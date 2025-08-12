//pridict the o/p

const a={}
const b={key:"b"};
const c={key:"c"};

a[b]=456
a[c]=123

console.log(a)//a["object objecct":123]

//explanation
const a = {};
const c = { key: "c" };
a[c] = 456;

//Key points:
//a is an empty object: {}.

//c is an object: { key: "c" }.

//When you do a[c] = 456, JavaScript will convert the key (c) to a string, because object keys (for plain objects) must be either strings or symbols.

//What happens internally:
//c is an object, so it is converted to a string using its .toString() method.

//For normal objects, .toString() returns "[object Object]".

//So the line a[c] = 456 is the same as:

a["[object Object]"] = 456;
//Final result:
//a will be:
{
  "[object Object]": 456
}

//If you try console.log(a), you'll see:

{ '[object Object]': 456 }
//And a[c] or even a[{key:"anything"}] will return 456 because all non-Symbol objects as keys are converted to the same string "[object Object]".





