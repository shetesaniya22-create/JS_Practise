function secondLargestElement(arr){
    let largerNum=Math.max(...arr);
    // console.log(largerNum);
     let secondLarger=-Infinity;
    for(let i=0;i<arr.length;i++){
        
        if(arr[i]!==largerNum && arr[i]>secondLarger){
            secondLarger=arr[i];
        }
    }
    return secondLarger === -Infinity ? -1 :secondLarger;
    

}

let arr=[5,5,5];
console.log(secondLargestElement(arr));

//To check given array is sorted or not

function arrayIsSortedOrNot(){

    for(let i=0;i<arr.length-1;i++){
            if(arr[i]>arr[i+1]){
                return false;
            }
        
    }
     return true;

}
arr=[1, 2, 1, 4, 5];
console.log(arrayIsSortedOrNot(arr));

function arrayIsSortedOrNot(){

    for(let i=0;i<arr.length;i++){
            if(arr[i]<arr[i+1]){
                return false;
            }
        
    }
     return true;

}
arr=[1, 2, 1, 4, 5];
console.log(arrayIsSortedOrNot(arr));


//remove duplicate from a sorted array
function removeDuplicate(arr){
    let uniqueElement=new Set([...arr]);
    // return [...uniqueElement];
    return Array.from(uniqueElement)
}
arr=[1,1,2,2,4,5,5]
console.log(removeDuplicate(arr));


//Reomve duplicates wth space complexity 1

function removesDuplicates(arr){
    let i=0;

    for(let j=1;j<arr.length;j++){
        if(arr[i]!==arr[j]){
            i++;
            arr[i]=arr[j];
        }
    }
    arr.length=i+1;
    return arr;
}
arr=[1,1,2,2,4,5,5];
// let length=removesDuplicates(arr)
 console.log(removesDuplicates(arr));

//left rotate array by 1 place


//tc=O(n) sc=O(1)
function leftRotateByOne(arr){
    let temp=arr[0];
    for(let i=1;i<arr.length;i++){
        arr[i-1]=arr[i];
    }
    arr[arr.length-1]=temp;
    return arr;
}
arr=[1,2,3,4,5];
console.log(leftRotateByOne(arr));


//tc=O(n) and sc=O(n)
function leftRotateByOnes(arr){
    let temp=[];
    for(let i=1;i<arr.length;i++){
        temp[i-1]=arr[i]
    }
    temp[arr.length-1]=arr[0];
    return [...temp];
}
arr=[1,2,3,4,5];
console.log(leftRotateByOnes(arr));

//right rotate array by k
function rightRotateByK(arr,k){
    let temp=[];
    let n=arr.length;
    k=k%n;
    for(let i=n-k;i<n;i++){

        temp.push(arr[i]);
    }
    for(let i=0;i<n-k;i++){
       temp.push(arr[i])
    }
    return [...temp]
}
arr=[1,2,3,4,5,6,7];
console.log(rightRotateByK(arr,2));

function rightRotate(arr,k){
    let n=arr.length;
    k=k%n;
    return arr.slice(n-k).concat(arr.slice(0,n-k));

}
arr=[1,2,3,4,5,6,7];
console.log(rightRotate(arr,2))

//optimal approach with sc=O(1) and tc=O(n)
function reverse(arr,start,end){
    while(start<end){
        [arr[start], arr[end]]=[arr[end], arr[start]];
        start++;
        end--;
    }

}
function rightRotation(arr,k){
    let n=arr.length;
    k=k%n;

    //reverse whole array
    reverse(arr, 0, n-1)
    //reverse k elements
    reverse(arr,0,k-1)

    //reverse n-k elemnts
    reverse(arr,k,n-1)
    return arr;

}
arr=[1,2,3,4,5,6,7];
console.log(rightRotation(arr,7))


//Left rotate array by k positions
function leftRotation(arr,k){
    let n=arr.length;
    k=k%n;
    temp=[];
    for(let i=k;i<n;i++){
        temp.push(arr[i]);

    }
    for(let i=0;i<k;i++){
        temp.push(arr[i])
    }
    return [...temp];

}
arr=[1,2,3,4,5,6,7];
console.log(leftRotation(arr,2));

